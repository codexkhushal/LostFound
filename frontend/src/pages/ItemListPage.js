import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Pagination,
  Alert,
  InputAdornment,
} from '@mui/material';
import {
  Search,
  FilterList,
  LocationOn,
  AccessTime,
  Person,
  Visibility,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ItemListPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);

  // Mock data for demonstration
  const mockItems = [
    {
      id: 1,
      title: 'iPhone 13 Pro - Lost',
      description: 'Black iPhone 13 Pro with clear case. Lost near Central Park on Monday.',
      category: 'Electronics',
      status: 'lost',
      location: 'Central Park, NY',
      date: '2024-01-15',
      image: 'https://via.placeholder.com/300x200/1976d2/ffffff?text=iPhone',
      user: 'John D.',
      views: 45,
    },
    {
      id: 2,
      title: 'Golden Retriever - Found',
      description: 'Friendly golden retriever found near Brooklyn Bridge. Wearing blue collar.',
      category: 'Pets',
      status: 'found',
      location: 'Brooklyn Bridge, NY',
      date: '2024-01-14',
      image: 'https://via.placeholder.com/300x200/4caf50/ffffff?text=Dog',
      user: 'Sarah M.',
      views: 23,
    },
    {
      id: 3,
      title: 'Car Keys - Lost',
      description: 'Toyota car keys with black keychain. Lost in Times Square area.',
      category: 'Keys',
      status: 'lost',
      location: 'Times Square, NY',
      date: '2024-01-13',
      image: 'https://via.placeholder.com/300x200/ff9800/ffffff?text=Keys',
      user: 'Mike R.',
      views: 67,
    },
    {
      id: 4,
      title: 'Wallet - Found',
      description: 'Brown leather wallet found at Grand Central Station. Contains ID and cards.',
      category: 'Personal Items',
      status: 'found',
      location: 'Grand Central, NY',
      date: '2024-01-12',
      image: 'https://via.placeholder.com/300x200/795548/ffffff?text=Wallet',
      user: 'Lisa K.',
      views: 34,
    },
  ];

  const categories = [
    'all',
    'Electronics',
    'Pets',
    'Keys',
    'Personal Items',
    'Jewelry',
    'Documents',
    'Other'
  ];

  const statuses = [
    'all',
    'lost',
    'found'
  ];

  const filteredItems = mockItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || item.category === category;
    const matchesStatus = status === 'all' || item.status === status;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleViewDetails = (itemId) => {
    navigate(`/items/${itemId}`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {/* Header */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Browse Items
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
          Search and browse lost and found items in your area
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 6 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
              >
                {statuses.map((stat) => (
                  <MenuItem key={stat} value={stat}>
                    {stat === 'all' ? 'All Items' : stat === 'lost' ? 'Lost Items' : 'Found Items'}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      {/* Results */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" color="text.secondary">
            {filteredItems.length} items found
          </Typography>
          <Chip 
            icon={<FilterList />} 
            label="Active Filters" 
            color="primary" 
            variant="outlined"
          />
        </Box>

        {filteredItems.length === 0 ? (
          <Alert severity="info" sx={{ mb: 4 }}>
            No items found matching your search criteria. Try adjusting your filters.
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {filteredItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 2, '&:hover': { boxShadow: 4 } }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.title}
                    sx={{ 
                      objectFit: 'cover',
                      backgroundColor: '#f5f5f5',
                      borderBottom: '1px solid #e0e0e0'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200/f5f5f5/999999?text=No+Image';
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h6" component="h3" sx={{ fontWeight: 600, flex: 1, fontSize: '1rem' }}>
                        {item.title}
                      </Typography>
                      <Chip 
                        label={item.status === 'lost' ? 'Lost' : 'Found'} 
                        color={item.status === 'lost' ? 'error' : 'success'}
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" paragraph sx={{ flex: 1, mb: 2 }}>
                      {item.description}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {item.location}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {new Date(item.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {item.user}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Visibility sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {item.views}
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Button 
                      variant="contained" 
                      fullWidth 
                      onClick={() => handleViewDetails(item.id)}
                      sx={{ 
                        mt: 'auto',
                        textTransform: 'none',
                        fontWeight: 500,
                        py: 1
                      }}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Pagination */}
      {filteredItems.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination 
            count={Math.ceil(filteredItems.length / 9)} 
            page={page} 
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
};

export default ItemListPage; 