import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const AdminPage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Admin dashboard coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminPage; 