/**
 * API Utilities - Backward Compatibility Layer
 * 
 * This file re-exports from the centralized API client (@/src/lib/api-client)
 * to maintain backward compatibility with existing code.
 * 
 * CRITICAL: All API requests use credentials: 'include' for cookie authentication
 */

import { useRouter } from 'next/navigation';
import { apiConfig } from '@/src/config/apiConfig';
// Import from centralized client
import { 
  authApi as centralizedAuthApi, 
  todoApi as centralizedTodoApi, 
  ApiError,
  apiRequest 
} from '@/src/lib/api-client';

// Re-export centralized implementations
export const authApi = centralizedAuthApi;
export const todoApi = centralizedTodoApi;
export { ApiError };

// Legacy apiCall function for backward compatibility
// New code should use apiRequest from @/src/lib/api-client
export const apiCall = async (
  url: string,
  options: RequestInit = {},
  handleUnauthorized: () => void
): Promise<Response> => {
  // Get token from localStorage (fallback for cookie auth)
  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    credentials: 'include', // CRITICAL: Must include cookies for authentication
    ...options,
  };

  try {
    const response = await fetch(url, config);

    if (response.status === 401) {
      handleUnauthorized();
      let errorDetail = 'Session expired. Please log in again.';
      try {
        const errorResponse = await response.clone().json();
        errorDetail = errorResponse.detail || errorDetail;
      } catch (e) {
        // If response is not JSON, use default message
      }
      throw new Error(errorDetail);
    }

    return response;
  } catch (error: any) {
    if (process.env.NODE_ENV !== 'production') {
      console.error(`API call failed to ${url}:`, error);
    }

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server. Please check if the backend is running and accessible.');
    }
    throw error;
  }
};

// Helper to clear auth state on logout
export const clearAuthState = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
  }
};
