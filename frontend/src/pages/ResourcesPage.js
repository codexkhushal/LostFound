import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import {
  ExpandMore,
  Book,
  Security,
  Help,
  VideoLibrary,
  CheckCircle,
} from '@mui/icons-material';

const ResourcesPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Resources & Help Center
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4, maxWidth: 800, mx: 'auto' }}>
          Everything you need to know about using Lost & Found Connect effectively and safely.
        </Typography>
      </Box>

      {/* Quick Actions */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Book sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  User Guide
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Complete guide to using our platform effectively.
                </Typography>
                <Button variant="outlined" fullWidth>
                  Read Guide
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Security sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Safety Tips
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Learn how to stay safe when meeting others.
                </Typography>
                <Button variant="outlined" fullWidth>
                  View Tips
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <VideoLibrary sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Video Tutorials
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Step-by-step video guides for all features.
                </Typography>
                <Button variant="outlined" fullWidth>
                  Watch Videos
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Help sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  FAQ
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Answers to frequently asked questions.
                </Typography>
                <Button variant="outlined" fullWidth>
                  Browse FAQ
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Safety Guidelines */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Safety Guidelines
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
                  Meeting Safely
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Meet in public places during daylight hours" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Bring a friend or family member if possible" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Trust your instincts - if something feels wrong, don't proceed" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Verify the item's ownership before handing it over" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
                  Online Safety
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Never share personal financial information" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Use our secure messaging system for communication" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Report suspicious behavior to our support team" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Keep your account information secure" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* FAQ Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Frequently Asked Questions
        </Typography>
        <Box sx={{ maxWidth: 800 }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                How do I report a lost item?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                To report a lost item, click on "Report Item" in the navigation menu. Fill out the form with 
                details about your lost item including description, location, and contact information. You can 
                also upload photos to help with identification.
              </Typography>
            </AccordionDetails>
          </Accordion>
          
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                What should I do if I find an item?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                If you find an item, use our "Report Item" feature and select "Found Item". Provide a detailed 
                description and photos if possible. Our matching algorithm will help connect you with the owner.
              </Typography>
            </AccordionDetails>
          </Accordion>
          
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Is it safe to meet with strangers?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                We recommend meeting in public places during daylight hours. Always trust your instincts and 
                bring a friend if possible. Our platform includes safety features and verification systems to 
                help protect users.
              </Typography>
            </AccordionDetails>
          </Accordion>
          
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                How does the matching algorithm work?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Our algorithm analyzes item descriptions, locations, and timing to find potential matches. 
                It considers factors like item type, location proximity, and when the item was lost or found 
                to suggest the most likely matches.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Box>

      <Divider sx={{ my: 6 }} />

      {/* Contact Support */}
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
          Need More Help?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Can't find what you're looking for? Our support team is here to help you with any questions 
          or concerns you might have.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" size="large">
            Contact Support
          </Button>
          <Button variant="outlined" size="large">
            Live Chat
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default ResourcesPage; 