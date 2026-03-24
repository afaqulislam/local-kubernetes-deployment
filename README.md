# Taskory - AI-Powered Task Management Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/) [![Python](https://img.shields.io/badge/Python-3.11+-blue?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/) [![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-74aa9c?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/) [![Helm](https://img.shields.io/badge/Helm-3.x-0F1689?style=for-the-badge&logo=helm&logoColor=white)](https://helm.sh/) [![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/) [![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**AI-Powered Task Management | Next.js 19 | FastAPI | PostgreSQL | Kubernetes**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Environment Configuration](#-environment-configuration)
- [Installation & Setup](#-installation--setup)
- [Runtime Behavior](#-runtime-behavior)
- [API Reference](#-api-reference)
- [Kubernetes Deployment](#-kubernetes-deployment)
- [Error Handling](#-error-handling)
- [Security](#-security)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [Support & Maintenance](#-support--maintenance)
- [License](#-license)

---

## 🎯 Overview

**Taskory** is an enterprise-grade, full-stack task management platform that leverages artificial intelligence to provide natural language-based task manipulation. The system enables users to create, update, complete, and manage tasks through conversational AI interactions, combining traditional CRUD operations with intelligent command processing.

### Key Capabilities

- 🤖 **AI-Powered Chat Interface** - Process natural language commands for task management via MCP (Model Context Protocol)
- 🔐 **JWT Authentication** - Secure HTTP-only cookie-based authentication with configurable expiry
- 📊 **Multi-User Isolation** - User-scoped data access with UUID-based resource identification
- 🗄️ **Async Database Operations** - PostgreSQL with asyncpg driver for high-performance async I/O
- ☸️ **Kubernetes Ready** - Helm charts for production deployment on Minikube or any K8s cluster
- 🎨 **Modern UI** - Next.js 16 with App Router, TypeScript, and Tailwind CSS 4

### Problem Solved

Traditional task management applications require manual form interactions and structured input. Taskory eliminates this friction by enabling users to interact conversationally: *"Complete my task to buy groceries"* or *"Create a task to call the dentist tomorrow"* — the AI parses intent and executes the appropriate operations.

---

## 🛠️ Tech Stack

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **FastAPI** | 0.104.1 | Async web framework |
| **Python** | 3.11+ | Runtime language |
| **SQLModel** | 0.0.16 | ORM (SQLAlchemy + Pydantic) |
| **PostgreSQL** | 15+ | Primary database |
| **asyncpg** | 0.29.0 | Async PostgreSQL driver |
| **Alembic** | 1.13.1 | Database migrations |
| **Python-Jose** | 3.3.0 | JWT token handling |
| **Passlib** | 1.7.4 | Password hashing (bcrypt) |
| **Pydantic** | 2.5.0 | Data validation |
| **OpenAI** | 1.3.5 | AI model integration |
| **Google Generative AI** | 0.4.0 | Alternative AI provider |
| **HTTPX** | 0.25.2 | Async HTTP client |

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.1.3 | React framework (App Router) |
| **React** | 19.2.3 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.1.18 | Utility-first CSS |
| **@fontsource/inter** | 5.2.8 | Typography |

### Infrastructure & DevOps

| Technology | Version | Purpose |
|------------|---------|---------|
| **Docker** | Latest | Containerization |
| **Helm** | 3.x | Kubernetes package manager |
| **Minikube** | Latest | Local K8s cluster |
| **NGINX Ingress** | Latest | Ingress controller |
| **Poetry** | Latest | Python dependency management |
| **npm** | Latest | Node.js package manager |

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Next.js Frontend (Port 3000)                │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │   Auth       │  │   Dashboard  │  │   AI Chat    │  │   │
│  │  │   Pages      │  │   Pages      │  │   Interface  │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS (JWT Cookies)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API Gateway Layer                        │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           NGINX Ingress (Kubernetes)                     │   │
│  │         /api → Backend | / → Frontend                    │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Internal Network
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Application Layer                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           FastAPI Backend (Port 8000)                    │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │   Auth API   │  │  Todos API   │  │  Chat API    │  │   │
│  │  │  /api/v1/auth│  │ /api/v1/todos│  │ /api/v1/chat │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │           MCP Tools (AI Agent Integration)        │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ SQLAlchemy Async
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         Data Layer                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              PostgreSQL Database                         │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │   │
│  │  │  users   │  │  todos   │  │messages  │  │conversa-│ │   │
│  │  │  table   │  │  table   │  │  table   │  │ tions   │ │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| **Frontend (Next.js)** | UI rendering, client-side state management, authentication context, API request orchestration |
| **Ingress (NGINX)** | Path-based routing, SSL termination, rate limiting, CORS preflight handling |
| **Backend (FastAPI)** | Business logic, authentication/authorization, data validation, AI agent orchestration |
| **MCP Tools** | AI-powered task operations (create, update, complete by natural language) |
| **Database (PostgreSQL)** | Persistent storage, ACID transactions, user data isolation |
| **AI Services** | Natural language understanding, intent classification, response generation |

### Authentication Flow

```
┌─────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│  User   │      │ Frontend │      │ Backend  │      │ Database │
└────┬────┘      └────┬─────┘      └────┬─────┘      └────┬─────┘
     │                │                  │                  │
     │ 1. Login       │                  │                  │
     │───────────────>│                  │                  │
     │                │ 2. POST /login   │                  │
     │                │─────────────────>│                  │
     │                │                  │ 3. Validate user │
     │                │                  │─────────────────>│
     │                │                  │<─────────────────│
     │                │ 4. Set JWT cookie│                  │
     │                │<─────────────────│                  │
     │ 5. Redirect    │                  │                  │
     │<───────────────│                  │                  │
     │                │                  │                  │
     │ 6. Request     │                  │                  │
     │───────────────>│                  │                  │
     │                │ 7. Forward + cookie                 │
     │                │─────────────────>│                  │
     │                │                  │ 8. Verify JWT    │
     │                │                  │ 9. User-scoped query
     │                │                  │─────────────────>│
     │                │                  │<─────────────────│
     │                │ 10. Response     │                  │
     │                │<─────────────────│                  │
     │ 11. Render     │                  │                  │
     │<───────────────│                  │                  │
```

---

## 📁 Project Structure

```
local-kubernetes-deployment/
├── backend/                          # FastAPI Backend
│   ├── src/
│   │   ├── api/                      # API route handlers
│   │   │   ├── auth.py               # Authentication endpoints
│   │   │   ├── todos.py              # Todo CRUD endpoints
│   │   │   └── chat_endpoints.py     # AI chat endpoints
│   │   ├── core/                     # Core application logic
│   │   │   ├── config.py             # Pydantic settings
│   │   │   ├── database.py           # DB connection & session
│   │   │   └── security.py           # JWT & password hashing
│   │   ├── models/                   # SQLAlchemy models
│   │   │   ├── user.py               # User model
│   │   │   ├── todo.py               # Todo model
│   │   │   ├── message.py            # Chat message model
│   │   │   └── conversation.py       # Conversation session model
│   │   ├── services/                 # Business logic layer
│   │   │   ├── user_service.py       # User operations
│   │   │   ├── todo_service.py       # Todo operations
│   │   │   └── conversation_service.py # Chat operations
│   │   ├── agents/                   # AI agent implementations
│   │   ├── mcp/                      # MCP tool definitions
│   │   ├── middleware/               # Custom middleware
│   │   └── main.py                   # Application entry point
│   ├── tests/                        # Backend test suite
│   ├── .env                          # Backend environment (gitignored)
│   ├── .env.example                  # Environment template
│   ├── pyproject.toml                # Poetry configuration
│   ├── requirements.txt              # Pip requirements
│   └── Dockerfile                    # Backend container image
│
├── frontend/                         # Next.js Frontend
│   ├── src/
│   │   ├── app/                      # App Router pages
│   │   │   ├── auth/                 # Login/Register pages
│   │   │   ├── chat/                 # AI chat interface
│   │   │   ├── dashboard/            # Task management UI
│   │   │   ├── contexts/             # React context providers
│   │   │   ├── docs/                 # API documentation
│   │   │   ├── layout.tsx            # Root layout
│   │   │   └── page.tsx              # Landing page
│   │   ├── components/               # Reusable UI components
│   │   ├── config/                   # Configuration files
│   │   ├── services/                 # API service layer
│   │   ├── lib/                      # Utility libraries
│   │   └── utils/                    # Helper functions
│   ├── public/                       # Static assets
│   ├── .env                          # Frontend environment (gitignored)
│   ├── .env.example                  # Environment template
│   ├── package.json                  # Node.js dependencies
│   ├── next.config.ts                # Next.js configuration
│   ├── tsconfig.json                 # TypeScript configuration
│   └── Dockerfile                    # Frontend container image
│
├── taskory-app/                      # Helm Chart
│   ├── Chart.yaml                    # Chart metadata
│   ├── values.yaml                   # Configuration values
│   ├── .helmignore                   # Helm ignore rules
│   └── templates/                    # Kubernetes manifests
│       ├── _helpers.tpl              # Template helpers
│       ├── backend-deployment.yaml   # Backend deployment
│       ├── frontend-deployment.yaml  # Frontend deployment
│       ├── service.yaml              # Kubernetes services
│       ├── ingress.yaml              # Ingress configuration
│       ├── NOTES.txt                 # Post-install notes
│       └── tests/
│           └── test-connection.yaml  # Helm test hooks
│
├── specs/                            # Project Specifications
│   ├── 1-ai-chatbot/                 # AI chatbot feature specs
│   │   ├── spec.md                   # Requirements specification
│   │   ├── plan.md                   # Architecture plan
│   │   ├── tasks.md                  # Implementation tasks
│   │   └── data-model.md             # Data model design
│   └── phase-ii/                     # Phase II specifications
│
├── .specify/                         # SDD Framework
│   ├── memory/                       # Project memory
│   ├── templates/                    # Documentation templates
│   └── scripts/                      # Automation scripts
│
├── history/                          # Development History
│   └── prompts/                      # Prompt history records
│
├── .claude/                          # Claude Code Configuration
│   ├── agents/                       # Custom agents
│   ├── commands/                     # Custom commands
│   └── skills/                       # Skill definitions
│
├── .gitignore                        # Git ignore rules
├── .dockerignore                     # Docker ignore rules
├── CLAUDE.md                         # Claude Code project guide
├── SECURITY_CHECKLIST.md             # Security verification
└── GITHUB_READY.md                   # GitHub push readiness
```

---

## ⚙️ Environment Configuration

### Backend Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | ✅ Yes | - | PostgreSQL connection string (asyncpg) |
| `BETTER_AUTH_SECRET` | ✅ Yes | - | JWT signing secret (min 32 chars) |
| `JWT_ALGORITHM` | ✅ Yes | `HS256` | JWT signature algorithm |
| `JWT_EXPIRY_DAYS` | ✅ Yes | `7` | Token expiration in days |
| `OPENROUTER_API_KEY` | ✅ Yes | - | OpenRouter API key for AI |
| `OPENROUTER_MODEL_NAME` | ✅ Yes | - | AI model identifier |
| `OPENROUTER_BASE_URL` | ✅ Yes | - | OpenRouter API base URL |
| `BACKEND_CORS_ORIGINS` | ✅ Yes | `["http://localhost:3000","http://localhost:8000"]` | Allowed CORS origins |

**Example `.env` (Backend):**
```bash
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/taskory
BETTER_AUTH_SECRET=your-32-char-secret-key-here
JWT_ALGORITHM=HS256
JWT_EXPIRY_DAYS=7
OPENROUTER_API_KEY=sk-or-v1-your-api-key
OPENROUTER_MODEL_NAME=x-ai/grok-code-fast-1
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
BACKEND_CORS_ORIGINS=["http://localhost:3000","http://localhost:8000"]
```

### Frontend Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_API_BASE_URL` | ✅ Yes | `http://localhost:8000` | Backend API URL (client-side) |
| `API_BASE_URL` | ✅ Yes | `http://localhost:8000` | Backend API URL (server-side) |

**Example `.env` (Frontend):**
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
API_BASE_URL=http://localhost:8000
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Python** 3.11 or higher
- **Node.js** 18 or higher
- **PostgreSQL** 15 or higher (local or cloud-hosted)
- **OpenRouter API Key** (for AI functionality)
- **Docker** (optional, for containerized deployment)
- **Helm** 3.x (optional, for Kubernetes deployment)

---

### Backend Setup

#### 1. Clone and Navigate
```bash
cd backend/
```

#### 2. Install Dependencies

**Using Poetry (Recommended):**
```bash
poetry install
```

**Using pip:**
```bash
pip install -r requirements.txt
```

#### 3. Configure Environment
```bash
cp .env.example .env
# Edit .env with your credentials
```

#### 4. Initialize Database
Database tables are created automatically on first startup. For manual migration:
```bash
alembic upgrade head
```

#### 5. Start Development Server
```bash
uvicorn src.main:app --reload --port 8000
```

**Production:**
```bash
uvicorn src.main:app --host 0.0.0.0 --port 8000 --workers 4
```

---

### Frontend Setup

#### 1. Clone and Navigate
```bash
cd frontend/
```

#### 2. Install Dependencies
```bash
npm install
# or
bun install
```

#### 3. Configure Environment
```bash
cp .env.example .env
# Edit .env with your backend URL
```

#### 4. Start Development Server
```bash
npm run dev
```

**Production Build:**
```bash
npm run build
npm start
```

---

### Docker Deployment

#### Build Images
```bash
# Backend
docker build -t taskory-backend:latest ./backend

# Frontend
docker build -t taskory-frontend:latest ./frontend
```

#### Run Containers
```bash
docker run -d -p 8000:8000 --env-file backend/.env taskory-backend:latest
docker run -d -p 3000:3000 --env-file frontend/.env taskory-frontend:latest
```

---

### Kubernetes Deployment (Minikube)

#### 1. Start Minikube
```bash
minikube start
```

#### 2. Enable Ingress
```bash
minikube addons enable ingress
```

#### 3. Build Docker Images in Minikube
```bash
eval $(minikube docker-env)
docker build -t taskory-backend:latest ./backend
docker build -t taskory-frontend:latest ./frontend
```

#### 4. Install Helm Chart
```bash
helm install taskory ./taskory-app --namespace default
```

#### 5. Access Application

**Default Configuration (Localhost)**

The Helm chart is pre-configured to use `localhost` for all environments. No hosts file modification needed!

**Option A: Via Ingress (Recommended)**

After ingress is enabled, access the application at:
```
http://localhost
```

The ingress routes:
- `/` → Frontend (port 3000)
- `/api` → Backend API (port 8000)

**Option B: Port Forwarding (Alternative)**

```bash
# Frontend
kubectl port-forward svc/taskory-app-frontend 3000:3000 -n default

# Backend
kubectl port-forward svc/taskory-app-backend 8000:8000 -n default
```

Then access:
```
Frontend: http://localhost:3000
Backend API: http://localhost:8000
```

**Option C: Custom Domain (Optional)**

If you want to use a custom domain like `taskory.local`, add to your hosts file:
`/etc/hosts` (Linux/Mac) or `C:\Windows\System32\drivers\etc\hosts` (Windows):
```
<minikube-ip> taskory.local
```

Then update `taskory-app/values.yaml` ingress host configuration and reinstall:
```bash
helm upgrade taskory ./taskory-app --namespace default
```

Then access:
```
http://taskory.local
```

---

## ⚡ Runtime Behavior

### Application Startup Sequence

1. **Backend Initialization**
   - Load environment variables via Pydantic Settings
   - Establish async PostgreSQL connection pool
   - Create database tables if not exists (SQLModel auto-init)
   - Register API routers (`/api/v1/auth`, `/api/v1/todos`, `/api/v1/chat`)
   - Configure CORS middleware with allowed origins
   - Start Uvicorn ASGI server on port 8000

2. **Frontend Initialization**
   - Load environment variables
   - Build Next.js application (production) or start dev server
   - Initialize React context providers (AuthContext, ThemeContext)
   - Configure API service layer with base URL
   - Start server on port 3000

3. **Database Schema Auto-Creation**
   - `users` table: User accounts with hashed passwords
   - `todos` table: Task items with user foreign keys
   - `conversations` table: AI chat session tracking
   - `messages` table: Individual chat messages

### Data Flow

```
User Action → Frontend Component → API Service → Backend Route → Service Layer → Database
                ↑                      ↑              ↑              ↑
            Context              HTTP Client     Middleware    SQLAlchemy Async
            Management           (fetch)        (Auth, CORS)    ORM
```

### Authentication Mechanism

- **Token Format**: JWT (JSON Web Token)
- **Storage**: HTTP-only, Secure, SameSite=Lax cookies
- **Expiry**: 7 days (configurable via `JWT_EXPIRY_DAYS`)
- **Algorithm**: HS256
- **Claims**: `sub` (email), `user_id` (UUID)
- **Transmission**: Automatic with `credentials: 'include'` on fetch calls

### State Management

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React Context API | Authentication state, theme preference |
| **Backend** | Stateless JWT | Session verification per request |
| **Database** | PostgreSQL | Persistent user and task data |
| **AI Sessions** | Database-backed | Conversation history and context |

---

## 📡 API Reference

### Base URL
```
Development: http://localhost:8000/api/v1
Production:  https://your-domain.com/api/v1
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/auth/register` | Create new user account | ❌ No |
| `POST` | `/auth/login` | Authenticate and receive JWT cookie | ❌ No |
| `POST` | `/auth/logout` | Clear authentication cookie | ✅ Yes |
| `GET` | `/auth/me` | Get current user profile | ✅ Yes |

**Example: Login Request**
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

**Response:**
```json
{
  "message": "Login successful",
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Todo Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/todos` | Create new todo | ✅ Yes |
| `GET` | `/todos` | List all user todos (paginated) | ✅ Yes |
| `GET` | `/todos/{todo_id}` | Get specific todo | ✅ Yes |
| `PUT` | `/todos/{todo_id}` | Full update todo | ✅ Yes |
| `PATCH` | `/todos/{todo_id}` | Partial update todo | ✅ Yes |
| `DELETE` | `/todos/{todo_id}` | Delete todo | ✅ Yes |
| `POST` | `/todos/{todo_id}/toggle` | Toggle completion status | ✅ Yes |

**Query Parameters (GET /todos):**
- `skip` (int, default: 0) - Number of items to skip
- `limit` (int, default: 100) - Maximum items to return

**Example: Create Todo**
```bash
curl -X POST http://localhost:8000/api/v1/todos \
  -H "Content-Type: application/json" \
  -H "Cookie: access_token=YOUR_JWT_TOKEN" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

---

### AI Chat Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/chat` | Process natural language command | ✅ Yes |

**Example: AI Command**
```bash
curl -X POST http://localhost:8000/api/v1/chat \
  -H "Content-Type: application/json" \
  -H "Cookie: access_token=YOUR_JWT_TOKEN" \
  -d '{"message": "Create a task to call dentist tomorrow at 3pm"}'
```

**Response:**
```json
{
  "response": "I've created a task: 'Call dentist' for tomorrow at 3pm.",
  "action_taken": "create_todo",
  "todo_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

### Health Check Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/` | Root health check | ❌ No |
| `GET` | `/health` | Detailed health status | ❌ No |

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0"
}
```

---

### API Documentation

Interactive API documentation is available at:

- **Swagger UI**: `http://localhost:8000/api/v1/docs`
- **ReDoc**: `http://localhost:8000/api/v1/redoc`

**Note:** API docs can be disabled in production by setting `API_DOCS_ENABLED=false`

---

## ☸️ Kubernetes Deployment

### Helm Chart Configuration

**Chart Metadata:**
- **Name**: taskory-app
- **Version**: 0.1.0
- **App Version**: 1.0.0
- **Type**: Application

### Configuration Values

| Parameter | Default | Description |
|-----------|---------|-------------|
| `backend.enabled` | `true` | Enable backend deployment |
| `backend.replicaCount` | `1` | Number of backend pods |
| `backend.image.repository` | `taskory-backend` | Backend image name |
| `backend.image.tag` | `latest` | Backend image tag |
| `backend.service.port` | `8000` | Backend service port |
| `frontend.enabled` | `true` | Enable frontend deployment |
| `frontend.replicaCount` | `1` | Number of frontend pods |
| `frontend.image.repository` | `taskory-frontend` | Frontend image name |
| `frontend.service.port` | `3000` | Frontend service port |
| `ingress.enabled` | `true` | Enable ingress controller |
| `ingress.className` | `nginx` | Ingress class |
| `ingress.hosts[0].host` | `localhost` | Ingress hostname |

### Resource Limits

**Backend:**
```yaml
resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 100m
    memory: 256Mi
```

**Frontend:**
```yaml
resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 100m
    memory: 256Mi
```

### Health Checks

**Backend Probes:**
- **Liveness**: `GET /health` (port 8000)
- **Readiness**: `GET /health` (port 8000)
- **Initial Delay**: 30s (liveness), 5s (readiness)

**Frontend Probes:**
- **Liveness**: `GET /` (port 3000)
- **Readiness**: `GET /` (port 3000)
- **Initial Delay**: 30s (liveness), 5s (readiness)

### Deployment Commands

```bash
# Install
helm install taskory ./taskory-app --namespace default

# Upgrade
helm upgrade taskory ./taskory-app --namespace default

# Uninstall
helm uninstall taskory --namespace default

# Check Status
helm status taskory

# View Values
helm get values taskory
```

### Testing Deployment

```bash
# Run Helm Tests
helm test taskory

# Check Pods
kubectl get pods -l app.kubernetes.io/instance=taskory

# Check Services
kubectl get services -l app.kubernetes.io/instance=taskory

# Check Ingress
kubectl get ingress taskory-app

# View Logs
kubectl logs -l app.kubernetes.io/component=backend -f
kubectl logs -l app.kubernetes.io/component=frontend -f
```

---

## ⚠️ Error Handling

### Common Errors & Solutions

#### Authentication Errors

| Status Code | Error | Cause | Solution |
|-------------|-------|-------|----------|
| `401 Unauthorized` | Invalid credentials | Wrong email/password | Verify credentials |
| `401 Unauthorized` | Token expired | JWT expired (7 days) | Re-login |
| `401 Unauthorized` | Missing token | No cookie sent | Check browser dev tools |
| `403 Forbidden` | Invalid token signature | Tampered JWT | Re-login |

#### Database Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `Connection refused` | PostgreSQL not running | Start database service |
| `Authentication failed` | Wrong DB credentials | Check `DATABASE_URL` |
| `Relation does not exist` | Tables not created | Restart backend (auto-init) |
| `Unique constraint violation` | Duplicate email | Use different email |

#### AI Service Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `API key invalid` | Wrong OpenRouter key | Verify `OPENROUTER_API_KEY` |
| `Rate limit exceeded` | API quota exhausted | Wait or upgrade plan |
| `Model not found` | Invalid model name | Check `OPENROUTER_MODEL_NAME` |
| `Timeout` | Network issue | Retry or check connectivity |

#### CORS Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `CORS policy blocked` | Origin not allowed | Add to `BACKEND_CORS_ORIGINS` |
| `Credentials not sent` | Missing credentials: 'include' | Add to fetch options |

### Recovery Procedures

1. **Service Restart**
   ```bash
   # Backend
   pkill -f uvicorn
   uvicorn src.main:app --reload --port 8000

   # Frontend
   Ctrl+C
   npm run dev
   ```

2. **Database Reset** (Development Only)
   ```bash
   # Drop and recreate database
   psql -U postgres -c "DROP DATABASE IF EXISTS taskory;"
   psql -U postgres -c "CREATE DATABASE taskory;"
   # Restart backend
   ```

3. **Clear Browser State**
   ```bash
   # Clear cookies and localStorage
   # Open DevTools → Application → Storage → Clear site data
   ```

4. **Kubernetes Troubleshooting**
   ```bash
   # Describe failing pod
   kubectl describe pod <pod-name>

   # View logs
   kubectl logs <pod-name>

   # Restart deployment
   kubectl rollout restart deployment/taskory-app-backend
   ```

---

## 🔒 Security

### Authentication Security

| Feature | Implementation |
|---------|----------------|
| **Password Hashing** | bcrypt (12 rounds via Passlib) |
| **JWT Signing** | HS256 with 32+ char secret |
| **Token Storage** | HTTP-only, Secure cookies |
| **CSRF Protection** | SameSite=Lax cookie attribute |
| **Token Expiry** | 7 days (configurable) |
| **User Isolation** | UUID-based foreign key constraints |

### Data Protection

| Layer | Measure |
|-------|---------|
| **Transport** | HTTPS/TLS (production) |
| **Database** | SSL/TLS connection (sslmode=require) |
| **API** | Input validation via Pydantic |
| **Cookies** | Secure flag (HTTPS only in prod) |
| **CORS** | Explicit origin whitelist |

### Security Headers

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security: max-age=31536000` (production)

### Explicit Limitations

| Limitation | Impact | Workaround |
|------------|--------|------------|
| Cookie-based sessions | No persistent sessions across devices | Use token in body as fallback |
| Single AI provider | Dependent on OpenRouter availability | Configure fallback models |
| PostgreSQL only | No SQLite/MySQL support | Use PostgreSQL in all environments |
| No rate limiting | Potential API abuse | Add middleware or use ingress limits |
| No refresh tokens | Must re-login after expiry | Implement refresh token flow |

---

## 🧪 Testing

### Backend Testing

**Run All Tests:**
```bash
pytest
```

**Run with Coverage:**
```bash
pytest --cov=src --cov-report=html
```

**Run Specific Test File:**
```bash
pytest tests/test_auth.py -v
```

**Run Async Tests:**
```bash
pytest --asyncio-mode=auto
```

**Test Configuration:**
```ini
# pytest.ini
[tool.pytest.ini_options]
testpaths = ["tests"]
asyncio_mode = "auto"
```

### Frontend Testing

**Run Tests:**
```bash
npm test
```

**Run with Coverage:**
```bash
npm test -- --coverage
```

**Run in Watch Mode:**
```bash
npm test -- --watch
```

### Example Test Commands

```bash
# Backend: Verbose output
pytest -v --tb=short

# Backend: Specific test function
pytest tests/test_todos.py::test_create_todo

# Frontend: CI mode
npm test -- --watchAll=false

# Full stack: Sequential
pytest && npm test
```

---

## 🤝 Contributing

### Development Workflow

1. **Fork the Repository**
   ```bash
   git clone https://github.com/afaqulislam/local-kubernetes-deployment.git
   cd local-kubernetes-deployment
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes & Write Tests**
   - Follow existing code style
   - Add unit tests for new functionality
   - Update documentation as needed

4. **Run Tests & Linting**
   ```bash
   # Backend
   pytest --cov=src
   black src/
   isort src/
   mypy src/

   # Frontend
   npm run lint
   npm test
   ```

5. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

6. **Push & Create Pull Request**
   ```bash
   git push origin feature/your-feature-name
   # Open PR on GitHub
   ```

### Code Standards

- **Type Safety**: TypeScript for frontend, type hints for Python
- **Formatting**: Black (Python), Prettier (TypeScript)
- **Imports**: isort (Python), ESLint (TypeScript)
- **Testing**: pytest (Python), Jest (React)
- **Documentation**: Docstrings (Python), JSDoc (TypeScript)

### Commit Message Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

---

## 📞 Support & Maintenance

### Getting Help

- **Documentation**: Review `/specs/` directory for detailed specifications
- **Issues**: File GitHub issues for bugs and feature requests
- **Discussions**: Use GitHub Discussions for questions
- **Security**: Report vulnerabilities via GitHub Security Advisories

### Maintenance Status

| Aspect | Status |
|--------|--------|
| **Active Development** | ✅ Ongoing |
| **Security Updates** | ✅ Prompt patches |
| **Bug Fixes** | ✅ Regular releases |
| **Feature Requests** | ✅ Community-driven |
| **Documentation** | ✅ Continuously updated |

### Version Support

| Version | Support Status | End of Support |
|---------|----------------|----------------|
| **1.0.x** (Current) | ✅ Full support | - |
| **0.x.x** (Legacy) | ⚠️ Security only | - |

### Known Issues

See [GitHub Issues](https://github.com/afaqulislam/local-kubernetes-deployment/issues) for current known issues and roadmap.

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**Summary:**
- ✅ Free to use, modify, and distribute
- ✅ Commercial use allowed
- ✅ Private modifications allowed
- ⚠️ Must include original copyright and license notice
- ⚠️ No warranty provided

---

## 📬 Contact & Social

**Maintainer:** Afaq Ul Islam  
**Role:** Full-Stack & AI Engineer | COO at Neofyx

### Connect

| Platform | Link |
|----------|------|
| **GitHub** | [@afaqulislam](https://github.com/afaqulislam) |
| **LinkedIn** | [@afaqulislam](https://linkedin.com/in/afaqulislam) |
| **Twitter/X** | [@afaqulislam708](https://twitter.com/afaqulislam708) |

### Project Links

- **Repository**: [github.com/afaqulislam/local-kubernetes-deployment](https://github.com/afaqulislam/local-kubernetes-deployment)
- **Issues**: [github.com/afaqulislam/local-kubernetes-deployment/issues](https://github.com/afaqulislam/local-kubernetes-deployment/issues)
- **Discussions**: [github.com/afaqulislam/local-kubernetes-deploymenty/discussions](https://github.com/afaqulislam/local-kubernetes-deployment/discussions)

---

<div align="center">

**Taskory** — Transform Your Productivity with AI

*Built with ❤️ using Next.js, FastAPI, PostgreSQL, and Kubernetes*

[![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/) [![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org/)  [![Kubernetes](https://img.shields.io/badge/Kubernetes-Ready-326CE5?style=flat-square&logo=kubernetes)](https://kubernetes.io/)

</div>
