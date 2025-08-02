import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const MessagesPage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Messages
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Messages page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default MessagesPage; 