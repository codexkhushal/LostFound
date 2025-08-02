import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Divider,
  Avatar,
  IconButton,
  Alert,
  Paper,
} from '@mui/material';
import {
  LocationOn,
  AccessTime,
  Person,
  Visibility,
  Phone,
  Email,
  Share,
  Favorite,
  ArrowBack,
  Message,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';

const ItemDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  const mockItems = {
    1: {
      id: 1,
      title: 'iPhone 13 Pro - Lost',
      description: 'Black iPhone 13 Pro with clear case. Lost near Central Park on Monday. The phone has a cracked screen protector and a blue silicone case. Last seen near the Bethesda Fountain area. Contains important photos and contacts.',
      category: 'Electronics',
      status: 'lost',
      location: 'Central Park, NY',
      date: '2024-01-15',
      image: 'https://via.placeholder.com/400x300/1976d2/ffffff?text=iPhone',
      user: 'John D.',
      views: 45,
      contact: {
        name: 'John Doe',
        phone: '+1 (555) 123-4567',
        email: 'john.doe@email.com'
      },
      details: {
        brand: 'Apple',
        model: 'iPhone 13 Pro',
        color: 'Black',
        condition: 'Good',
        serialNumber: 'N/A',
        reward: '$50 reward for return'
      }
    },
    2: {
      id: 2,
      title: 'Golden Retriever - Found',
      description: 'Friendly golden retriever found near Brooklyn Bridge. Wearing blue collar with no tags. Very well-behaved and appears to be well-cared for. Responds to basic commands.',
      category: 'Pets',
      status: 'found',
      location: 'Brooklyn Bridge, NY',
      date: '2024-01-14',
      image: 'https://via.placeholder.com/400x300/4caf50/ffffff?text=Dog',
      user: 'Sarah M.',
      views: 23,
      contact: {
        name: 'Sarah Miller',
        phone: '+1 (555) 987-6543',
        email: 'sarah.miller@email.com'
      },
      details: {
        breed: 'Golden Retriever',
        age: 'Adult',
        color: 'Golden',
        condition: 'Healthy',
        collar: 'Blue collar',
        microchip: 'Unknown'
      }
    },
    3: {
      id: 3,
      title: 'Car Keys - Lost',
      description: 'Toyota car keys with black keychain. Lost in Times Square area. Keys have a small red keychain attached. Car is a 2020 Toyota Camry.',
      category: 'Keys',
      status: 'lost',
      location: 'Times Square, NY',
      date: '2024-01-13',
      image: 'https://via.placeholder.com/400x300/ff9800/ffffff?text=Keys',
      user: 'Mike R.',
      views: 67,
      contact: {
        name: 'Mike Rodriguez',
        phone: '+1 (555) 456-7890',
        email: 'mike.rodriguez@email.com'
      },
      details: {
        brand: 'Toyota',
        model: 'Camry 2020',
        color: 'Black',
        condition: 'Good',
        keychain: 'Red keychain',
        reward: '$30 reward for return'
      }
    },
    4: {
      id: 4,
      title: 'Wallet - Found',
      description: 'Brown leather wallet found at Grand Central Station. Contains ID, credit cards, and some cash. Wallet appears to be in good condition.',
      category: 'Personal Items',
      status: 'found',
      location: 'Grand Central, NY',
      date: '2024-01-12',
      image: 'https://via.placeholder.com/400x300/795548/ffffff?text=Wallet',
      user: 'Lisa K.',
      views: 34,
      contact: {
        name: 'Lisa Kim',
        phone: '+1 (555) 789-0123',
        email: 'lisa.kim@email.com'
      },
      details: {
        brand: 'Unknown',
        material: 'Leather',
        color: 'Brown',
        condition: 'Good',
        contents: 'ID, Credit Cards, Cash'
      }
    }
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const foundItem = mockItems[id];
      if (foundItem) {
        setItem(foundItem);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleContact = () => {
    // Handle contact functionality
    alert('Contact functionality would be implemented here');
  };

  const handleShare = () => {
    // Handle share functionality
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  if (!item) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error">Item not found</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {/* Back Button */}
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/items')}
          sx={{ textTransform: 'none', mb: 2 }}
        >
          Back to Browse Items
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Left Column - Image and Basic Info */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardMedia
              component="img"
              height="400"
              image={item.image}
              alt={item.title}
              sx={{ 
                objectFit: 'cover',
                backgroundColor: '#f5f5f5'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x300/f5f5f5/999999?text=No+Image';
              }}
            />
          </Card>

          {/* Description */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
                {item.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Chip 
                  label={item.status === 'lost' ? 'Lost' : 'Found'} 
                  color={item.status === 'lost' ? 'error' : 'success'}
                  size="medium"
                />
                <Chip 
                  label={item.category} 
                  variant="outlined"
                  size="medium"
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
                  <Visibility sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {item.views} views
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                {item.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              {/* Details */}
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                Item Details
              </Typography>
              <Grid container spacing={2}>
                {Object.entries(item.details).map(([key, value]) => (
                  <Grid item xs={12} sm={6} key={key}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Contact and Actions */}
        <Grid item xs={12} md={4}>
          {/* Contact Information */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Contact Information
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ mr: 2, bgcolor: '#1976d2' }}>
                  <Person />
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {item.contact.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Posted {new Date(item.date).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Phone sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {item.contact.phone}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {item.contact.email}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                startIcon={<Message />}
                onClick={handleContact}
                sx={{ mb: 2 }}
              >
                Contact {item.status === 'lost' ? 'Owner' : 'Finder'}
              </Button>
            </CardContent>
          </Card>

          {/* Location and Date */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Location & Date
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                  {item.location}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AccessTime sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                  {new Date(item.date).toLocaleDateString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Actions
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  onClick={handleShare}
                  sx={{ flex: 1 }}
                >
                  Share
                </Button>
                <IconButton
                  color="primary"
                  sx={{ border: '1px solid #e0e0e0' }}
                >
                  <Favorite />
                </IconButton>
              </Box>
              
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/items')}
              >
                Browse More Items
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ItemDetailPage; 