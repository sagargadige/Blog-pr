export const API_BASE_URL = 'http://localhost:5000/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  MY_BLOGS: '/my-blogs',
  ADD_BLOG: '/add-blog',
};

export const STORAGE_KEYS = {
  USER: 'user',
  TOKEN: 'token',
  BLOGS: 'blogs',
  USERS: 'users',
  REMEMBERED_EMAIL: 'rememberedEmail',
};

export const BLOG_DEFAULTS = {
  IMAGE_URL: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  EXAMPLE_IMAGES: [
    'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1172&q=80',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
  ],
};

export const VALIDATION_RULES = {
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 20,
    PATTERN: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    MIN_LENGTH: 6,
    MAX_LENGTH: 50,
  },
  BLOG_TITLE: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 100,
  },
  BLOG_DESCRIPTION: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 5000,
  },
};

export const MESSAGES = {
  SUCCESS: {
    LOGIN: 'Login successful!',
    SIGNUP: 'Account created successfully!',
    BLOG_ADD: 'Blog published successfully!',
    BLOG_UPDATE: 'Blog updated successfully!',
    BLOG_DELETE: 'Blog deleted successfully!',
    LOGOUT: 'Logged out successfully!',
  },
  ERROR: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_EXISTS: 'User with this email already exists',
    NOT_FOUND: 'Resource not found',
    UNAUTHORIZED: 'You are not authorized to perform this action',
    NETWORK_ERROR: 'Network error. Please try again.',
    VALIDATION_ERROR: 'Please fix the errors in the form',
  },
};