/**
 * Centralized API Client with Cookie + Token Authentication
 * 
 * CRITICAL: All requests MUST include credentials for cookie-based auth
 * This ensures cookies are sent with every request to the backend
 * 
 * IMPORTANT: Browser makes direct API calls to backend (no server-side proxy)
 * This ensures cookies are properly sent with same-origin requests
 */

// Global configuration - MUST be set before any API calls
// FIXED: Use absolute localhost URL for all environments
export const apiClientConfig = {
  baseURL: 'http://localhost:8000',  // Hardcoded for cookie compatibility
  timeout: 30000,
};

/**
 * Make a fetch request with credentials ALWAYS included
 * This is CRITICAL for cookie-based authentication
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith('http') 
    ? endpoint 
    : `${apiClientConfig.baseURL}${endpoint}`;

  // CRITICAL: Always include credentials for cookie auth
  const config: RequestInit = {
    ...options,
    credentials: 'include', // MUST NOT be overridden
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  // Add timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), apiClientConfig.timeout);
  
  try {
    const response = await fetch(url, {
      ...config,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);

    // Handle 401 Unauthorized
    if (response.status === 401) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.detail || 'Unauthorized',
        401,
        'UNAUTHORIZED'
      );
    }

    // Handle other errors
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.detail || errorData.message || `HTTP ${response.status}`,
        response.status,
        'API_ERROR'
      );
    }

    // Parse response
    const data = await response.json();
    return data as T;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408, 'TIMEOUT');
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiError(
        'Network error: Unable to connect to the server',
        0,
        'NETWORK_ERROR'
      );
    }
    
    throw error;
  }
}

/**
 * Custom API Error class
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// ============== AUTH API ==============

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user_id: string;
  access_token: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
}

export const authApi = {
  /**
   * Login - Returns token in response AND sets cookie
   * Cookie will be automatically sent on subsequent requests
   */
  login: async (email: string, password: string): Promise<LoginResponse> => {
    return apiRequest<LoginResponse>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  /**
   * Register a new user
   */
  register: async (data: RegisterRequest): Promise<User> => {
    return apiRequest<User>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  /**
   * Get current user - Uses cookie authentication
   * Cookie is automatically included via credentials: 'include'
   */
  getCurrentUser: async (): Promise<User | null> => {
    try {
      return await apiRequest<User>('/api/v1/auth/me');
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        return null;
      }
      throw error;
    }
  },

  /**
   * Logout - Clears cookie on backend
   */
  logout: async (): Promise<void> => {
    try {
      await apiRequest('/api/v1/auth/logout', {
        method: 'POST',
      });
    } catch (error) {
      // Log but don't throw - we want to clear local state anyway
      console.warn('Logout API call failed:', error);
    }
  },
};

// ============== TODO API ==============

export interface Todo {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
}

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    return apiRequest<Todo[]>('/api/v1/todos');
  },

  getById: async (id: string): Promise<Todo> => {
    return apiRequest<Todo>(`/api/v1/todos/${id}`);
  },

  create: async (data: Partial<Todo>): Promise<Todo> => {
    return apiRequest<Todo>('/api/v1/todos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: Partial<Todo>): Promise<Todo> => {
    return apiRequest<Todo>(`/api/v1/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<void> => {
    await apiRequest(`/api/v1/todos/${id}`, {
      method: 'DELETE',
    });
  },
};

// ============== CHAT API ==============

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  response: string;
}

export const chatApi = {
  send: async (message: string): Promise<ChatResponse> => {
    return apiRequest<ChatResponse>('/api/v1/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },
};
