import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
  Fade,
  Slide,
  Grow,
  Zoom,
  useTheme,
  IconButton,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Search,
  Add,
  LocationOn,
  Message,
  Security,
  Speed,
  ArrowForward,
  Star,
  TrendingUp,
  People,
  Watch,
  Headphones,
  Camera,
  Wallet,
  Key,
  Phone,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const theme = useTheme();
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const heroTexts = [
    "Find what you've lost.",
    "Return what you've found.",
    "Connect with your community."
  ];

  const features = [
    {
      icon: <Search sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Smart Search',
      description: 'Advanced AI-powered search with image recognition and location tracking.',
      color: '#FF6B6B',
    },
    {
      icon: <LocationOn sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Real-time Location',
      description: 'GPS tracking and interactive maps for precise item location.',
      color: '#4ECDC4',
    },
    {
      icon: <Message sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Secure Messaging',
      description: 'Built-in chat system with end-to-end encryption.',
      color: '#45B7D1',
    },
    {
      icon: <Security sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Verified Users',
      description: 'Identity verification system for trusted connections.',
      color: '#96CEB4',
    },
    {
      icon: <Speed sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Instant Matching',
      description: 'AI algorithms that match lost and found items instantly.',
      color: '#FFEAA7',
    },
    {
      icon: <Add sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Easy Reporting',
      description: 'One-click reporting with photo upload and detailed descriptions.',
      color: '#DDA0DD',
    },
  ];

  const stats = [
    { label: 'Items Recovered', value: '2,847', icon: <TrendingUp /> },
    { label: 'Active Users', value: '15,234', icon: <People /> },
    { label: 'Success Rate', value: '89%', icon: <Star /> },
    { label: 'Cities Covered', value: '156', icon: <LocationOn /> },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Student",
      avatar: "S",
      text: "Found my lost phone within 2 hours! The community is amazing.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Business Owner",
      avatar: "M",
      text: "This platform helped me return a lost wallet. Great experience!",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Teacher",
      avatar: "E",
      text: "Lost my keys at the park, got them back the same day. Incredible!",
      rating: 5,
    },
  ];

  const commonItems = [
    { icon: <Phone />, name: 'Phones', count: '1,234' },
    { icon: <Wallet />, name: 'Wallets', count: '856' },
    { icon: <Key />, name: 'Keys', count: '743' },
    { icon: <Watch />, name: 'Watches', count: '567' },
    { icon: <Headphones />, name: 'Headphones', count: '432' },
    { icon: <Camera />, name: 'Cameras', count: '321' },
  ];

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated Background Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.3) 0%, transparent 50%)',
            animation: 'float 6s ease-in-out infinite',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in={isVisible} timeout={1000}>
                <Box>
                  <Typography 
                    variant="h1" 
                    component="h1" 
                    gutterBottom
                    sx={{ 
                      fontSize: { xs: '2.5rem', md: '4rem' },
                      fontWeight: 700,
                      lineHeight: 1.2,
                      mb: 2,
                    }}
                  >
                    {heroTexts[activeSection]}
                  </Typography>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      mb: 4, 
                      opacity: 0.9,
                      fontSize: { xs: '1.1rem', md: '1.5rem' },
                      lineHeight: 1.4,
                    }}
                  >
                    The most trusted platform for connecting people who have lost items with those who have found them.
                  </Typography>
                  
                  <Stack 
                    direction={{ xs: 'column', sm: 'row' }} 
                    spacing={2} 
                    sx={{ mb: 4 }}
                  >
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => navigate('/items')}
                      sx={{ 
                        bgcolor: 'white', 
                        color: 'primary.main', 
                        px: 4,
                        py: 1.5,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        '&:hover': { 
                          bgcolor: 'grey.100',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Browse Items
                      <ArrowForward sx={{ ml: 1 }} />
                    </Button>
                    {!isAuthenticated() && (
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={() => navigate('/signup')}
                        sx={{ 
                          color: 'white', 
                          borderColor: 'white', 
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          '&:hover': { 
                            borderColor: 'white', 
                            bgcolor: 'rgba(255,255,255,0.1)',
                            transform: 'translateY(-2px)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        Get Started
                      </Button>
                    )}
                  </Stack>

                  {/* Stats Preview */}
                  <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, mt: 4 }}>
                    {stats.slice(0, 2).map((stat, index) => (
                      <Box key={index} sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          {stat.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Fade>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Slide direction="left" in={isVisible} timeout={1500}>
                <Box
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {/* Mockup Device */}
                  <Box
                    sx={{
                      width: { xs: 280, md: 400 },
                      height: { xs: 560, md: 800 },
                      bgcolor: 'rgba(255,255,255,0.1)',
                      borderRadius: 4,
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 3,
                      animation: 'float 3s ease-in-out infinite',
                    }}
                  >
                    <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
                      Lost & Found Connect
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
                      {[1, 2, 3].map((item) => (
                        <Box
                          key={item}
                          sx={{
                            bgcolor: 'rgba(255,255,255,0.1)',
                            borderRadius: 2,
                            p: 2,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                          }}
                        >
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              bgcolor: 'rgba(255,255,255,0.2)',
                              borderRadius: 1,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Search sx={{ color: 'white' }} />
                          </Box>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              Item {item}
                            </Typography>
                            <Typography variant="caption" sx={{ opacity: 0.7 }}>
                              Found nearby
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Grow in={isVisible} timeout={1000 + index * 200}>
                <Card 
                  sx={{ 
                    textAlign: 'center', 
                    py: 3,
                    px: 2,
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ mb: 2, color: 'primary.main' }}>
                      {stat.icon}
                    </Box>
                    <Typography variant="h3" component="div" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h2" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Why Choose Lost & Found Connect?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              We provide the most comprehensive and user-friendly platform for lost and found items with cutting-edge technology.
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Grow in={isVisible} timeout={1000 + index * 200}>
                  <Card 
                    sx={{ 
                      height: '100%', 
                      textAlign: 'center', 
                      p: 4,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                      },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ mb: 3 }}>
                        {feature.icon}
                      </Box>
                      <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Common Items Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
            Most Common Lost Items
          </Typography>
          <Typography variant="h6" color="text.secondary">
            These are the items people lose most frequently
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {commonItems.map((item, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <Zoom in={isVisible} timeout={1000 + index * 100}>
                <Card 
                  sx={{ 
                    textAlign: 'center', 
                    p: 3,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    },
                  }}
                  onClick={() => navigate('/items')}
                >
                  <CardContent>
                    <Box sx={{ mb: 2, color: 'primary.main' }}>
                      {item.icon}
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.count} items
                    </Typography>
                  </CardContent>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              What Our Users Say
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Real stories from our community
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Slide direction="up" in={isVisible} timeout={1000 + index * 300}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      bgcolor: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      p: 3,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                        <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
                          {testimonial.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {testimonial.name}
                          </Typography>
                          <Typography variant="body2" sx={{ opacity: 0.8 }}>
                            {testimonial.role}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
                        "{testimonial.text}"
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} sx={{ fontSize: 20, color: '#FFD700' }} />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              Join thousands of users who have successfully recovered their lost items and helped others.
            </Typography>
            
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2} 
              justifyContent="center"
              sx={{ mb: 4 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/create-item')}
                disabled={!isAuthenticated()}
                sx={{ 
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Report Lost Item
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/create-item')}
                disabled={!isAuthenticated()}
                sx={{ 
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Report Found Item
              </Button>
            </Stack>
            
            {!isAuthenticated() && (
              <Typography variant="body1" color="text.secondary">
                Please{' '}
                <Button 
                  onClick={() => navigate('/login')}
                  sx={{ textDecoration: 'underline', p: 0, minWidth: 'auto' }}
                >
                  login
                </Button>{' '}
                or{' '}
                <Button 
                  onClick={() => navigate('/signup')}
                  sx={{ textDecoration: 'underline', p: 0, minWidth: 'auto' }}
                >
                  sign up
                </Button>{' '}
                to report items.
              </Typography>
            )}
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.900', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                Lost & Found Connect
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.8, mb: 2 }}>
                Connecting communities through lost and found items with cutting-edge technology.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <IconButton sx={{ color: 'white' }}>
                  <Message />
                </IconButton>
                <IconButton sx={{ color: 'white' }}>
                  <LocationOn />
                </IconButton>
                <IconButton sx={{ color: 'white' }}>
                  <Security />
                </IconButton>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Quick Links
              </Typography>
              <Stack spacing={1}>
                <Button color="inherit" onClick={() => navigate('/items')} sx={{ justifyContent: 'flex-start' }}>
                  Browse Items
                </Button>
                <Button color="inherit" onClick={() => navigate('/login')} sx={{ justifyContent: 'flex-start' }}>
                  Login
                </Button>
                <Button color="inherit" onClick={() => navigate('/signup')} sx={{ justifyContent: 'flex-start' }}>
                  Sign Up
                </Button>
                <Button color="inherit" onClick={() => navigate('/about')} sx={{ justifyContent: 'flex-start' }}>
                  About Us
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Contact & Support
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                Email: support@lostfound.com
                <br />
                Phone: +1 (555) 123-4567
                <br />
                Available 24/7
              </Typography>
              <Button 
                variant="outlined" 
                color="inherit"
                onClick={() => navigate('/contact')}
                sx={{ 
                  borderColor: 'rgba(255,255,255,0.3)',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  }
                }}
              >
                Get Support
              </Button>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.2)' }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              © 2024 Lost & Found Connect. All rights reserved.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button color="inherit" size="small">Privacy Policy</Button>
              <Button color="inherit" size="small">Terms of Service</Button>
              <Button color="inherit" size="small">Cookie Policy</Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </Box>
  );
};

export default HomePage; 