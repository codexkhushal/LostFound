const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test/health', (req, res) => {
  res.json({
    status: 'UP',
    message: 'Lost & Found Connect API is running!',
    timestamp: new Date().toISOString()
  });
});

// Mock authentication endpoints
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'test' && password === 'password') {
    res.json({
      success: true,
      data: {
        token: 'mock-jwt-token',
        user: {
          id: 1,
          username: 'test',
          email: 'test@example.com',
          role: 'USER'
        }
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  res.json({
    success: true,
    data: {
      message: 'Registration successful! Please check your email for verification.'
    }
  });
});

// Mock items endpoints
app.get('/api/items', (req, res) => {
  res.json({
    success: true,
    data: {
      items: [
        {
          id: 1,
          title: 'Lost iPhone',
          description: 'Lost my iPhone at the mall yesterday',
          type: 'LOST',
          category: 'ELECTRONICS',
          status: 'ACTIVE',
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Found Keys',
          description: 'Found a set of keys near the park',
          type: 'FOUND',
          category: 'OTHER',
          status: 'ACTIVE',
          createdAt: new Date().toISOString()
        }
      ],
      total: 2
    }
  });
});

app.get('/api/items/:id', (req, res) => {
  const { id } = req.params;
  
  res.json({
    success: true,
    data: {
      id: parseInt(id),
      title: 'Lost iPhone',
      description: 'Lost my iPhone at the mall yesterday. It has a black case.',
      type: 'LOST',
      category: 'ELECTRONICS',
      status: 'ACTIVE',
      brand: 'Apple',
      color: 'Black',
      location: {
        latitude: 37.7749,
        longitude: -122.4194,
        address: 'San Francisco, CA'
      },
      createdAt: new Date().toISOString(),
      user: {
        id: 1,
        username: 'testuser',
        email: 'test@example.com'
      }
    }
  });
});

// Mock user endpoints
app.get('/api/users/profile', (req, res) => {
  res.json({
    success: true,
    data: {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'USER',
      rating: 4.5,
      totalRatings: 10,
      successfulRecoveries: 3
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Simple backend server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/test/health`);
}); 