// This file is kept for future API integration
// Currently using localStorage for mock data

export const blogService = {
  // Future API endpoints
  endpoints: {
    getAll: '/api/blogs',
    getById: '/api/blogs/:id',
    create: '/api/blogs',
    update: '/api/blogs/:id',
    delete: '/api/blogs/:id',
    like: '/api/blogs/:id/like',
    getUserBlogs: '/api/users/:userId/blogs',
  },
  
  // Helper function to get auth headers
  getAuthHeaders: (token) => ({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }),
};