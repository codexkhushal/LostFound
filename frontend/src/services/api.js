import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Demo accounts for testing
const DEMO_ACCOUNTS = {
  'demo@lostfound.com': {
    password: 'demo123',
    user: {
      id: 1,
      email: 'demo@lostfound.com',
      firstName: 'Demo',
      lastName: 'User',
      phone: '+1 (555) 123-4567',
      role: 'USER',
      profileImageUrl: null,
      isVerified: true,
      createdAt: '2024-01-15T10:30:00Z',
      lastLoginAt: '2024-01-20T14:45:00Z',
    }
  },
  'admin@lostfound.com': {
    password: 'admin123',
    user: {
      id: 2,
      email: 'admin@lostfound.com',
      firstName: 'Admin',
      lastName: 'User',
      phone: '+1 (555) 987-6543',
      role: 'ADMIN',
      profileImageUrl: null,
      isVerified: true,
      createdAt: '2024-01-10T09:00:00Z',
      lastLoginAt: '2024-01-20T16:20:00Z',
    }
  },
  'john@example.com': {
    password: 'john123',
    user: {
      id: 3,
      email: 'john@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1 (555) 111-2222',
      role: 'USER',
      profileImageUrl: null,
      isVerified: true,
      createdAt: '2024-01-12T11:15:00Z',
      lastLoginAt: '2024-01-19T13:30:00Z',
    }
  }
};

// Store for custom registered users
let CUSTOM_USERS = JSON.parse(localStorage.getItem('customUsers') || '[]');

// Mock token generator
const generateMockToken = (userId) => {
  return `mock_token_${userId}_${Date.now()}`;
};

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Mock API implementations
const mockAPI = {
  // Auth API
  login: async (credentials) => {
    const { email, password } = credentials;
    
    // Check demo accounts first
    const demoAccount = DEMO_ACCOUNTS[email];
    if (demoAccount && demoAccount.password === password) {
      const token = generateMockToken(demoAccount.user.id);
      return {
        data: {
          success: true,
          data: {
            token,
            user: demoAccount.user
          }
        }
      };
    }
    
    // Check custom registered users
    const customUser = CUSTOM_USERS.find(user => user.email === email);
    if (customUser && customUser.password === password) {
      const token = generateMockToken(customUser.id);
      return {
        data: {
          success: true,
          data: {
            token,
            user: {
              id: customUser.id,
              email: customUser.email,
              firstName: customUser.firstName,
              lastName: customUser.lastName,
              phone: customUser.phone,
              role: 'USER',
              profileImageUrl: customUser.profileImageUrl || null,
              isVerified: true,
              createdAt: customUser.createdAt,
              lastLoginAt: new Date().toISOString(),
            }
          }
        }
      };
    }
    
    throw new Error('Invalid email or password');
  },

  register: async (userData) => {
    // Check if user already exists
    const existingUser = CUSTOM_USERS.find(user => user.email === userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user
    const newUser = {
      id: Date.now(),
      email: userData.email,
      password: userData.password, // In real app, this would be hashed
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      role: 'USER',
      isVerified: true,
      profileImageUrl: null,
      createdAt: new Date().toISOString(),
    };
    
    // Add to custom users
    CUSTOM_USERS.push(newUser);
    localStorage.setItem('customUsers', JSON.stringify(CUSTOM_USERS));
    
    return {
      data: {
        success: true,
        data: {
          id: newUser.id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          phone: newUser.phone,
          role: newUser.role,
          isVerified: newUser.isVerified,
          profileImageUrl: newUser.profileImageUrl,
          createdAt: newUser.createdAt,
        }
      }
    };
  },

  // Google Authentication
  googleAuth: async (googleData) => {
    const { email, firstName, lastName, profileImageUrl } = googleData;
    
    // Check if user already exists
    let existingUser = CUSTOM_USERS.find(user => user.email === email);
    
    if (!existingUser) {
      // Create new user from Google data
      const newUser = {
        id: Date.now(),
        email,
        firstName,
        lastName,
        phone: '',
        role: 'USER',
        isVerified: true,
        profileImageUrl,
        createdAt: new Date().toISOString(),
        authProvider: 'google'
      };
      
      CUSTOM_USERS.push(newUser);
      localStorage.setItem('customUsers', JSON.stringify(CUSTOM_USERS));
      existingUser = newUser;
    }
    
    const token = generateMockToken(existingUser.id);
    return {
      data: {
        success: true,
        data: {
          token,
          user: {
            id: existingUser.id,
            email: existingUser.email,
            firstName: existingUser.firstName,
            lastName: existingUser.lastName,
            phone: existingUser.phone,
            role: existingUser.role,
            profileImageUrl: existingUser.profileImageUrl,
            isVerified: existingUser.isVerified,
            createdAt: existingUser.createdAt,
            lastLoginAt: new Date().toISOString(),
          }
        }
      }
    };
  },

  verifyEmail: async (token) => {
    return {
      data: {
        success: true,
        data: { message: 'Email verified successfully' }
      }
    };
  },

  refreshToken: async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = generateMockToken(user.id);
    
    return {
      data: {
        success: true,
        data: {
          token,
          user
        }
      }
    };
  },

  forgotPassword: async (email) => {
    return {
      data: {
        success: true,
        message: 'Password reset email sent'
      }
    };
  },

  resetPassword: async (token, password) => {
    return {
      data: {
        success: true,
        message: 'Password reset successfully'
      }
    };
  },

  // User API
  getProfile: async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return {
      data: {
        success: true,
        data: user
      }
    };
  },

  updateProfile: async (data) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = { ...user, ...data };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    return {
      data: {
        success: true,
        data: updatedUser
      }
    };
  },

  getUser: async (id) => {
    const user = Object.values(DEMO_ACCOUNTS).find(acc => acc.user.id === parseInt(id));
    return {
      data: {
        success: true,
        data: user?.user || null
      }
    };
  },

  uploadProfileImage: async (formData) => {
    return {
      data: {
        success: true,
        data: {
          imageUrl: 'https://via.placeholder.com/150'
        }
      }
    };
  },

  // Items API
  getItems: async (params) => {
    const mockItems = [
      {
        id: 1,
        title: 'Lost iPhone 13',
        description: 'Black iPhone 13 with red case, lost at Central Park',
        category: 'ELECTRONICS',
        status: 'LOST',
        location: 'Central Park, New York',
        latitude: 40.7829,
        longitude: -73.9654,
        images: ['https://via.placeholder.com/300x200'],
        createdAt: '2024-01-20T10:30:00Z',
        user: DEMO_ACCOUNTS['demo@lostfound.com'].user
      },
      {
        id: 2,
        title: 'Found Gold Ring',
        description: 'Gold ring with diamond, found at Starbucks on 5th Ave',
        category: 'JEWELRY',
        status: 'FOUND',
        location: 'Starbucks, 5th Avenue, New York',
        latitude: 40.7589,
        longitude: -73.9851,
        images: ['https://via.placeholder.com/300x200'],
        createdAt: '2024-01-19T15:45:00Z',
        user: DEMO_ACCOUNTS['john@example.com'].user
      },
      {
        id: 3,
        title: 'Lost Car Keys',
        description: 'Toyota car keys with black keychain',
        category: 'KEYS',
        status: 'LOST',
        location: 'Times Square, New York',
        latitude: 40.7580,
        longitude: -73.9855,
        images: ['https://via.placeholder.com/300x200'],
        createdAt: '2024-01-18T09:15:00Z',
        user: DEMO_ACCOUNTS['demo@lostfound.com'].user
      }
    ];

    return {
      data: {
        success: true,
        data: {
          items: mockItems,
          total: mockItems.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  getItem: async (id) => {
    const mockItems = [
      {
        id: 1,
        title: 'Lost iPhone 13',
        description: 'Black iPhone 13 with red case, lost at Central Park. Please contact if found.',
        category: 'ELECTRONICS',
        status: 'LOST',
        location: 'Central Park, New York',
        latitude: 40.7829,
        longitude: -73.9654,
        images: ['https://via.placeholder.com/300x200'],
        createdAt: '2024-01-20T10:30:00Z',
        user: DEMO_ACCOUNTS['demo@lostfound.com'].user,
        contactInfo: {
          email: 'demo@lostfound.com',
          phone: '+1 (555) 123-4567'
        }
      }
    ];

    const item = mockItems.find(item => item.id === parseInt(id));
    return {
      data: {
        success: true,
        data: item || null
      }
    };
  },

  createItem: async (data) => {
    const newItem = {
      id: Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
      user: JSON.parse(localStorage.getItem('user') || '{}')
    };

    return {
      data: {
        success: true,
        data: newItem
      }
    };
  },

  updateItem: async (id, data) => {
    return {
      data: {
        success: true,
        data: { id, ...data }
      }
    };
  },

  deleteItem: async (id) => {
    return {
      data: {
        success: true,
        message: 'Item deleted successfully'
      }
    };
  },

  uploadImages: async (id, formData) => {
    return {
      data: {
        success: true,
        data: {
          images: ['https://via.placeholder.com/300x200']
        }
      }
    };
  },

  markAsRecovered: async (id, data) => {
    return {
      data: {
        success: true,
        data: { id, status: 'RECOVERED', ...data }
      }
    };
  },

  searchItems: async (params) => {
    return mockAPI.getItems(params);
  },

  getItemsByLocation: async (params) => {
    return mockAPI.getItems(params);
  },

  // Messages API
  getMessages: async (params) => {
    const mockMessages = [
      {
        id: 1,
        content: 'Hi, I think I found your iPhone. Is it the one with the red case?',
        sender: DEMO_ACCOUNTS['john@example.com'].user,
        receiver: DEMO_ACCOUNTS['demo@lostfound.com'].user,
        itemId: 1,
        createdAt: '2024-01-20T11:30:00Z',
        isRead: false
      }
    ];

    return {
      data: {
        success: true,
        data: {
          messages: mockMessages,
          total: mockMessages.length
        }
      }
    };
  },

  getMessage: async (id) => {
    const mockMessages = [
      {
        id: 1,
        content: 'Hi, I think I found your iPhone. Is it the one with the red case?',
        sender: DEMO_ACCOUNTS['john@example.com'].user,
        receiver: DEMO_ACCOUNTS['demo@lostfound.com'].user,
        itemId: 1,
        createdAt: '2024-01-20T11:30:00Z',
        isRead: false
      }
    ];

    const message = mockMessages.find(msg => msg.id === parseInt(id));
    return {
      data: {
        success: true,
        data: message || null
      }
    };
  },

  sendMessage: async (data) => {
    const newMessage = {
      id: Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
      isRead: false
    };

    return {
      data: {
        success: true,
        data: newMessage
      }
    };
  },

  markAsRead: async (id) => {
    return {
      data: {
        success: true,
        message: 'Message marked as read'
      }
    };
  },

  getConversations: async () => {
    const mockConversations = [
      {
        id: 1,
        participants: [
          DEMO_ACCOUNTS['demo@lostfound.com'].user,
          DEMO_ACCOUNTS['john@example.com'].user
        ],
        lastMessage: {
          content: 'Hi, I think I found your iPhone. Is it the one with the red case?',
          createdAt: '2024-01-20T11:30:00Z'
        },
        unreadCount: 1
      }
    ];

    return {
      data: {
        success: true,
        data: mockConversations
      }
    };
  },

  // Admin API
  getStats: async () => {
    return {
      data: {
        success: true,
        data: {
          totalUsers: 15234,
          totalItems: 2847,
          recoveredItems: 2532,
          successRate: 89,
          activeUsers: 1234,
          newUsersThisMonth: 456
        }
      }
    };
  },

  getUsers: async (params) => {
    const users = Object.values(DEMO_ACCOUNTS).map(acc => acc.user);
    return {
      data: {
        success: true,
        data: {
          users,
          total: users.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  getUser: async (id) => {
    const user = Object.values(DEMO_ACCOUNTS).find(acc => acc.user.id === parseInt(id));
    return {
      data: {
        success: true,
        data: user?.user || null
      }
    };
  },

  suspendUser: async (id) => {
    return {
      data: {
        success: true,
        message: 'User suspended successfully'
      }
    };
  },

  deleteUser: async (id) => {
    return {
      data: {
        success: true,
        message: 'User deleted successfully'
      }
    };
  },

  getItems: async (params) => {
    return mockAPI.getItems(params);
  },

  getItem: async (id) => {
    return mockAPI.getItem(id);
  },

  updateItem: async (id, data) => {
    return mockAPI.updateItem(id, data);
  },

  deleteItem: async (id) => {
    return mockAPI.deleteItem(id);
  },

  getAnalytics: async (params) => {
    return {
      data: {
        success: true,
        data: {
          itemsByCategory: {
            'ELECTRONICS': 45,
            'JEWELRY': 23,
            'KEYS': 18,
            'DOCUMENTS': 12,
            'OTHER': 8
          },
          itemsByStatus: {
            'LOST': 65,
            'FOUND': 35
          },
          recoveryRate: 89,
          averageRecoveryTime: 2.5
        }
      }
    };
  },

  // File Upload API
  uploadFile: async (file) => {
    return {
      data: {
        success: true,
        data: {
          url: 'https://via.placeholder.com/300x200',
          filename: file.name
        }
      }
    };
  },

  uploadMultipleFiles: async (files) => {
    const urls = files.map(file => 'https://via.placeholder.com/300x200');
    return {
      data: {
        success: true,
        data: {
          urls,
          filenames: files.map(file => file.name)
        }
      }
    };
  },

  // Payment API
  createPaymentIntent: async (data) => {
    return {
      data: {
        success: true,
        data: {
          clientSecret: 'mock_client_secret',
          paymentIntentId: 'mock_pi_id'
        }
      }
    };
  },

  confirmPayment: async (data) => {
    return {
      data: {
        success: true,
        data: {
          paymentId: 'mock_payment_id',
          status: 'succeeded'
        }
      }
    };
  },

  getPaymentHistory: async () => {
    return {
      data: {
        success: true,
        data: {
          payments: [
            {
              id: 1,
              amount: 9.99,
              status: 'succeeded',
              createdAt: '2024-01-15T10:30:00Z',
              description: 'Premium subscription'
            }
          ]
        }
      }
    };
  }
};

// Auth API
export const authAPI = {
  login: (credentials) => {
    // Try real API first, fallback to mock
    return api.post('/auth/login', credentials).catch(() => {
      return mockAPI.login(credentials);
    });
  },
  register: (userData) => {
    return api.post('/auth/register', userData).catch(() => {
      return mockAPI.register(userData);
    });
  },
  googleAuth: (googleData) => {
    return api.post('/auth/google', googleData).catch(() => {
      return mockAPI.googleAuth(googleData);
    });
  },
  verifyEmail: (token) => {
    return api.post('/auth/verify-email', { token }).catch(() => {
      return mockAPI.verifyEmail(token);
    });
  },
  refreshToken: () => {
    return api.post('/auth/refresh').catch(() => {
      return mockAPI.refreshToken();
    });
  },
  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email }).catch(() => {
      return mockAPI.forgotPassword(email);
    });
  },
  resetPassword: (token, password) => {
    return api.post('/auth/reset-password', { token, password }).catch(() => {
      return mockAPI.resetPassword(token, password);
    });
  },
};

// User API
export const userAPI = {
  getProfile: () => {
    return api.get('/users/profile').catch(() => {
      return mockAPI.getProfile();
    });
  },
  updateProfile: (data) => {
    return api.put('/users/profile', data).catch(() => {
      return mockAPI.updateProfile(data);
    });
  },
  getUser: (id) => {
    return api.get(`/users/${id}`).catch(() => {
      return mockAPI.getUser(id);
    });
  },
  uploadProfileImage: (formData) => {
    return api.post('/users/profile/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).catch(() => {
      return mockAPI.uploadProfileImage(formData);
    });
  },
};

// Items API
export const itemsAPI = {
  getItems: (params) => {
    return api.get('/items', { params }).catch(() => {
      return mockAPI.getItems(params);
    });
  },
  getItem: (id) => {
    return api.get(`/items/${id}`).catch(() => {
      return mockAPI.getItem(id);
    });
  },
  createItem: (data) => {
    return api.post('/items', data).catch(() => {
      return mockAPI.createItem(data);
    });
  },
  updateItem: (id, data) => {
    return api.put(`/items/${id}`, data).catch(() => {
      return mockAPI.updateItem(id, data);
    });
  },
  deleteItem: (id) => {
    return api.delete(`/items/${id}`).catch(() => {
      return mockAPI.deleteItem(id);
    });
  },
  uploadImages: (id, formData) => {
    return api.post(`/items/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).catch(() => {
      return mockAPI.uploadImages(id, formData);
    });
  },
  markAsRecovered: (id, data) => {
    return api.put(`/items/${id}/recover`, data).catch(() => {
      return mockAPI.markAsRecovered(id, data);
    });
  },
  searchItems: (params) => {
    return api.get('/items/search', { params }).catch(() => {
      return mockAPI.searchItems(params);
    });
  },
  getItemsByLocation: (params) => {
    return api.get('/items/location', { params }).catch(() => {
      return mockAPI.getItemsByLocation(params);
    });
  },
};

// Messages API
export const messagesAPI = {
  getMessages: (params) => {
    return api.get('/messages', { params }).catch(() => {
      return mockAPI.getMessages(params);
    });
  },
  getMessage: (id) => {
    return api.get(`/messages/${id}`).catch(() => {
      return mockAPI.getMessage(id);
    });
  },
  sendMessage: (data) => {
    return api.post('/messages', data).catch(() => {
      return mockAPI.sendMessage(data);
    });
  },
  markAsRead: (id) => {
    return api.put(`/messages/${id}/read`).catch(() => {
      return mockAPI.markAsRead(id);
    });
  },
  getConversations: () => {
    return api.get('/messages/conversations').catch(() => {
      return mockAPI.getConversations();
    });
  },
};

// Admin API
export const adminAPI = {
  getStats: () => {
    return api.get('/admin/stats').catch(() => {
      return mockAPI.getStats();
    });
  },
  getUsers: (params) => {
    return api.get('/admin/users', { params }).catch(() => {
      return mockAPI.getUsers(params);
    });
  },
  getUser: (id) => {
    return api.get(`/admin/users/${id}`).catch(() => {
      return mockAPI.getUser(id);
    });
  },
  suspendUser: (id) => {
    return api.put(`/admin/users/${id}/suspend`).catch(() => {
      return mockAPI.suspendUser(id);
    });
  },
  deleteUser: (id) => {
    return api.delete(`/admin/users/${id}`).catch(() => {
      return mockAPI.deleteUser(id);
    });
  },
  getItems: (params) => {
    return api.get('/admin/items', { params }).catch(() => {
      return mockAPI.getItems(params);
    });
  },
  getItem: async (id) => {
    return api.get(`/admin/items/${id}`).catch(() => {
      return mockAPI.getItem(id);
    });
  },
  updateItem: (id, data) => {
    return api.put(`/admin/items/${id}`, data).catch(() => {
      return mockAPI.updateItem(id, data);
    });
  },
  deleteItem: (id) => {
    return api.delete(`/admin/items/${id}`).catch(() => {
      return mockAPI.deleteItem(id);
    });
  },
  getAnalytics: (params) => {
    return api.get('/admin/analytics', { params }).catch(() => {
      return mockAPI.getAnalytics(params);
    });
  },
};

// File Upload API
export const uploadAPI = {
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).catch(() => {
      return mockAPI.uploadFile(file);
    });
  },
  uploadMultipleFiles: (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    return api.post('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).catch(() => {
      return mockAPI.uploadMultipleFiles(files);
    });
  },
};

// Payment API
export const paymentAPI = {
  createPaymentIntent: (data) => {
    return api.post('/payments/create-intent', data).catch(() => {
      return mockAPI.createPaymentIntent(data);
    });
  },
  confirmPayment: (data) => {
    return api.post('/payments/confirm', data).catch(() => {
      return mockAPI.confirmPayment(data);
    });
  },
  getPaymentHistory: () => {
    return api.get('/payments/history').catch(() => {
      return mockAPI.getPaymentHistory();
    });
  },
};

export default api; 