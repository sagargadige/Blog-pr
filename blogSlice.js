import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

// Load initial blogs from localStorage
const getInitialBlogs = () => {
  try {
    const blogs = localStorage.getItem('blogs');
    return blogs ? JSON.parse(blogs) : [];
  } catch (error) {
    return [];
  }
};

const initialState = {
  blogs: getInitialBlogs(),
  isLoading: false,
  isError: false,
  message: '',
  currentBlog: null,
};

// Mock API delay
const simulateApiCall = (data, delay = 800) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay);
  });
};

// Async thunks
export const fetchBlogs = createAsyncThunk(
  'blogs/fetchBlogs',
  async (_, thunkAPI) => {
    try {
      await simulateApiCall();
      const blogs = getInitialBlogs();
      return blogs;
    } catch (error) {
      return thunkAPI.rejectWithValue('Failed to fetch blogs');
    }
  }
);

export const fetchBlogById = createAsyncThunk(
  'blogs/fetchBlogById',
  async (id, thunkAPI) => {
    try {
      await simulateApiCall();
      const blogs = getInitialBlogs();
      const blog = blogs.find(b => b.id === id);
      
      if (!blog) {
        throw new Error('Blog not found');
      }
      
      return blog;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addBlog = createAsyncThunk(
  'blogs/addBlog',
  async ({ title, description, imageUrl }, thunkAPI) => {
    try {
      const { auth } = thunkAPI.getState();
      
      if (!auth.user) {
        throw new Error('User not authenticated');
      }
      
      const newBlog = {
        id: Date.now(),
        title,
        description,
        imageUrl: imageUrl || `https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=${Math.floor(Math.random() * 300) + 800}&q=80`,
        authorId: auth.user.id,
        authorName: auth.user.username,
        authorEmail: auth.user.email,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        likes: 0,
        comments: [],
      };
      
      await simulateApiCall(newBlog);
      
      // Save to localStorage
      const blogs = getInitialBlogs();
      blogs.unshift(newBlog);
      localStorage.setItem('blogs', JSON.stringify(blogs));
      
      return newBlog;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateBlog = createAsyncThunk(
  'blogs/updateBlog',
  async ({ id, title, description, imageUrl }, thunkAPI) => {
    try {
      const { auth } = thunkAPI.getState();
      const blogs = getInitialBlogs();
      const blogIndex = blogs.findIndex(blog => blog.id === id);
      
      if (blogIndex === -1) {
        throw new Error('Blog not found');
      }
      
      // Check ownership
      if (blogs[blogIndex].authorId !== auth.user.id) {
        throw new Error('You can only edit your own blogs');
      }
      
      const updatedBlog = {
        ...blogs[blogIndex],
        title,
        description,
        imageUrl: imageUrl || blogs[blogIndex].imageUrl,
        updatedAt: new Date().toISOString(),
      };
      
      await simulateApiCall(updatedBlog);
      
      // Update in localStorage
      blogs[blogIndex] = updatedBlog;
      localStorage.setItem('blogs', JSON.stringify(blogs));
      
      return updatedBlog;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteBlog = createAsyncThunk(
  'blogs/deleteBlog',
  async (id, thunkAPI) => {
    try {
      const { auth } = thunkAPI.getState();
      const blogs = getInitialBlogs();
      const blog = blogs.find(b => b.id === id);
      
      if (!blog) {
        throw new Error('Blog not found');
      }
      
      // Check ownership
      if (blog.authorId !== auth.user.id) {
        throw new Error('You can only delete your own blogs');
      }
      
      await simulateApiCall(id);
      
      // Remove from localStorage
      const filteredBlogs = blogs.filter(blog => blog.id !== id);
      localStorage.setItem('blogs', JSON.stringify(filteredBlogs));
      
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const likeBlog = createAsyncThunk(
  'blogs/likeBlog',
  async (id, thunkAPI) => {
    try {
      const blogs = getInitialBlogs();
      const blogIndex = blogs.findIndex(blog => blog.id === id);
      
      if (blogIndex === -1) {
        throw new Error('Blog not found');
      }
      
      const updatedBlog = {
        ...blogs[blogIndex],
        likes: (blogs[blogIndex].likes || 0) + 1,
      };
      
      await simulateApiCall(updatedBlog);
      
      // Update in localStorage
      blogs[blogIndex] = updatedBlog;
      localStorage.setItem('blogs', JSON.stringify(blogs));
      
      return updatedBlog;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const blogSlice = createSlice({
  name: 'blogs',
  initialState,
  reducers: {
    clearBlogError: (state) => {
      state.isError = false;
      state.message = '';
    },
    setCurrentBlog: (state, action) => {
      state.currentBlog = action.payload;
    },
    clearCurrentBlog: (state) => {
      state.currentBlog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(fetchBlogById.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBlog = action.payload;
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(addBlog.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(addBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs.unshift(action.payload);
        toast.success('Blog published successfully!');
      })
      .addCase(addBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload || 'Failed to publish blog');
      })
      .addCase(updateBlog.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.blogs.findIndex(blog => blog.id === action.payload.id);
        if (index !== -1) {
          state.blogs[index] = action.payload;
        }
        if (state.currentBlog?.id === action.payload.id) {
          state.currentBlog = action.payload;
        }
        toast.success('Blog updated successfully!');
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload || 'Failed to update blog');
      })
      .addCase(deleteBlog.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs = state.blogs.filter(blog => blog.id !== action.payload);
        if (state.currentBlog?.id === action.payload) {
          state.currentBlog = null;
        }
        toast.success('Blog deleted successfully!');
      })
      .addCase(deleteBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload || 'Failed to delete blog');
      })
      .addCase(likeBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(likeBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.blogs.findIndex(blog => blog.id === action.payload.id);
        if (index !== -1) {
          state.blogs[index] = action.payload;
        }
        if (state.currentBlog?.id === action.payload.id) {
          state.currentBlog = action.payload;
        }
      })
      .addCase(likeBlog.rejected, (state, action) => {
        state.isLoading = false;
        toast.error(action.payload || 'Failed to like blog');
      });
  },
});

export const { clearBlogError, setCurrentBlog, clearCurrentBlog } = blogSlice.actions;
export default blogSlice.reducer;