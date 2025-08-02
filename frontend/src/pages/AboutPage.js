import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  Avatar,
  Chip,
  Divider,
} from '@mui/material';
import {
  People,
  Security,
  Speed,
  Support,
} from '@mui/icons-material';

const AboutPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          About Lost & Found Connect
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4, maxWidth: 800, mx: 'auto' }}>
          Connecting communities through lost and found items. We help people recover their belongings 
          and return found items to their rightful owners.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Chip label="Trusted by 10,000+ users" color="primary" />
          <Chip label="95% success rate" color="primary" />
          <Chip label="24/7 support" color="primary" />
        </Box>
      </Box>

      {/* Mission Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Our Mission
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              At Lost & Found Connect, we believe that every lost item has a story and every found item 
              has an owner waiting to be reunited with it. Our platform bridges the gap between loss and 
              recovery, making the process of finding lost items and returning found items as simple and 
              efficient as possible.
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              We understand the emotional and practical impact of losing personal belongings. Whether it's 
              a phone with precious memories, keys to your home, or a beloved pet, we're here to help 
              bring them back to you.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              bgcolor: 'primary.main', 
              color: 'white', 
              p: 4, 
              borderRadius: 3,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                "We create connections through lost and found items."
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 2 }}>
                Our platform serves as a digital bridge, connecting those who have lost something 
                with those who have found something, creating a community of helpers and seekers.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Values Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Our Values
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                <People />
              </Avatar>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Community
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Building strong, supportive communities where neighbors help neighbors.
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                <Security />
              </Avatar>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Trust
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Ensuring safe and secure interactions between users with verified profiles.
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                <Speed />
              </Avatar>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Efficiency
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Quick and easy matching algorithms to reunite items with their owners faster.
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                <Support />
              </Avatar>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Support
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Dedicated customer support to help users throughout their journey.
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 6 }} />

      {/* Team Section */}
      <Box>
        <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Our Story
        </Typography>
        <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
          Lost & Found Connect was born from a simple observation: people lose things, and people find things. 
          Traditional methods of reuniting lost items with their owners were often inefficient and relied on 
          chance encounters. We saw an opportunity to leverage technology to make this process more systematic, 
          efficient, and community-driven.
        </Typography>
        <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
          Today, we're proud to serve communities across the globe, helping thousands of people recover their 
          lost items and return found items to their rightful owners. Our platform continues to evolve with 
          new features and improved matching algorithms, always with the goal of making the lost and found 
          process as seamless as possible.
        </Typography>
      </Box>
    </Container>
  );
};

export default AboutPage; 