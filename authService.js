// This file is kept for future API integration
// Currently using localStorage for mock data

export const authService = {
  // Future API endpoints
  endpoints: {
    login: '/api/auth/login',
    signup: '/api/auth/signup',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
  },
  
  // Helper function to get auth headers
  getAuthHeaders: (token) => ({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }),
};