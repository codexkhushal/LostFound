import React, { useState } from 'react';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  AccountCircle,
  Menu as MenuIcon,
  Dashboard,
  Person,
  AdminPanelSettings,
  Logout,
  KeyboardArrowDown,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isActive = (path) => location.pathname === path;

  const navigationItems = [
    { label: 'Browse Items', path: '/items' },
    { label: 'About Us', path: '/about' },
    { label: 'Resources', path: '/resources' },
    ...(isAuthenticated() ? [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Report Item', path: '/create-item' },
    ] : []),
  ];

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: '1px solid #f0f0f0' }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#333' }}>
          Lost & Found Connect
        </Typography>
      </Box>
      <List sx={{ py: 2 }}>
        {navigationItems.map((item) => (
          <ListItem
            key={item.path}
            button
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{
              py: 2,
              px: 3,
              '&:hover': {
                backgroundColor: '#f8f9fa',
              },
            }}
          >
            <ListItemText 
              primary={item.label}
              sx={{ 
                color: isActive(item.path) ? '#1976d2' : '#333',
                fontWeight: isActive(item.path) ? 600 : 400,
              }}
            />
          </ListItem>
        ))}
      </List>
      <Divider />
      {isAuthenticated() ? (
        <List>
          <ListItem button onClick={() => { navigate('/profile'); setMobileOpen(false); }}>
            <ListItemIcon><Person /></ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItem>
          {user?.role === 'ADMIN' && (
            <ListItem button onClick={() => { navigate('/admin'); setMobileOpen(false); }}>
              <ListItemIcon><AdminPanelSettings /></ListItemIcon>
              <ListItemText primary="Admin" />
            </ListItem>
          )}
          <ListItem button onClick={handleLogout}>
            <ListItemIcon><Logout /></ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      ) : (
        <List>
          <ListItem button onClick={() => { navigate('/login'); setMobileOpen(false); }}>
            <ListItemIcon><AccountCircle /></ListItemIcon>
            <ListItemText primary="Login" />
          </ListItem>
          <ListItem button onClick={() => { navigate('/signup'); setMobileOpen(false); }}>
            <ListItemIcon><Person /></ListItemIcon>
            <ListItemText primary="Sign Up" />
          </ListItem>
        </List>
      )}
    </Box>
  );

  return (
    <>
      <AppBar 
        position="static" 
        elevation={0}
        sx={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e0e0e0',
          color: '#333',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, minHeight: '64px' }}>
            {/* Left Side - Navigation */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
              {/* Mobile Menu Button */}
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1, display: { md: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              
              {/* Desktop Navigation - Single Line */}
              {!isMobile && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  {navigationItems.map((item) => (
                    <Button
                      key={item.path}
                      color="inherit"
                      onClick={() => navigate(item.path)}
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.875rem',
                        fontWeight: isActive(item.path) ? 600 : 500,
                        color: isActive(item.path) ? '#1976d2' : '#555',
                        px: 1.5,
                        py: 0.75,
                        borderRadius: '6px',
                        letterSpacing: '0.025em',
                        minWidth: 'auto',
                        whiteSpace: 'nowrap',
                        '&:hover': { 
                          backgroundColor: '#f5f5f5',
                          color: '#1976d2',
                        }
                      }}
                    >
                      {item.label}
                    </Button>
                  ))}
                </Box>
              )}
            </Box>

            {/* Center - Logo/Brand */}
            <Box sx={{ display: 'flex', justifyContent: 'center', flex: 1 }}>
              <Typography
                variant="h5"
                component="div"
                sx={{ 
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '1.75rem',
                  color: '#1976d2',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    opacity: 0.8,
                    transform: 'scale(1.05)',
                    transition: 'all 0.2s ease-in-out',
                  }
                }}
                onClick={() => navigate('/')}
              >
                LF
              </Typography>
            </Box>

            {/* Right Side - Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1, justifyContent: 'flex-end' }}>
              {isAuthenticated() ? (
                <>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => navigate('/create-item')}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      borderColor: '#e0e0e0',
                      color: '#555',
                      px: 2,
                      py: 0.75,
                      borderRadius: '6px',
                      letterSpacing: '0.025em',
                      '&:hover': {
                        borderColor: '#1976d2',
                        backgroundColor: '#f5f5f5',
                        color: '#1976d2',
                      }
                    }}
                  >
                    Report Item
                    <KeyboardArrowDown sx={{ ml: 0.5, fontSize: '1rem' }} />
                  </Button>
                  
                  <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleMenu}
                    sx={{ 
                      color: '#555',
                      '&:hover': {
                        backgroundColor: '#f5f5f5',
                      }
                    }}
                  >
                    {user?.profileImageUrl ? (
                      <Avatar 
                        src={user.profileImageUrl} 
                        sx={{ width: 32, height: 32 }}
                      />
                    ) : (
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0f0f0' }}>
                        <AccountCircle />
                      </Avatar>
                    )}
                  </IconButton>
                  <Menu
                    id="menu-appbar"
                    anchorEl={anchorEl}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    PaperProps={{
                      sx: {
                        mt: 1,
                        minWidth: 200,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                        borderRadius: 2,
                      }
                    }}
                  >
                    <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                      <Dashboard sx={{ mr: 2 }} />
                      Dashboard
                    </MenuItem>
                    <MenuItem onClick={() => { navigate('/profile'); handleClose(); }}>
                      <Person sx={{ mr: 2 }} />
                      Profile
                    </MenuItem>
                    {user?.role === 'ADMIN' && (
                      <MenuItem onClick={() => { navigate('/admin'); handleClose(); }}>
                        <AdminPanelSettings sx={{ mr: 2 }} />
                        Admin Panel
                      </MenuItem>
                    )}
                    <Divider />
                    <MenuItem onClick={handleLogout}>
                      <Logout sx={{ mr: 2 }} />
                      Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <Button
                    color="inherit"
                    onClick={() => navigate('/login')}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: '#555',
                      px: 1.5,
                      py: 0.75,
                      borderRadius: '6px',
                      letterSpacing: '0.025em',
                      '&:hover': { 
                        backgroundColor: '#f5f5f5',
                        color: '#1976d2',
                      }
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/signup')}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      borderColor: '#e0e0e0',
                      color: '#555',
                      px: 2,
                      py: 0.75,
                      borderRadius: '6px',
                      letterSpacing: '0.025em',
                      '&:hover': {
                        borderColor: '#1976d2',
                        backgroundColor: '#f5f5f5',
                        color: '#1976d2',
                      }
                    }}
                  >
                    Sign Up
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/contact')}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      bgcolor: '#1976d2',
                      color: 'white',
                      px: 2.5,
                      py: 0.75,
                      borderRadius: '6px',
                      letterSpacing: '0.025em',
                      '&:hover': { 
                        bgcolor: '#1565c0',
                      },
                    }}
                  >
                    Get in touch
                  </Button>
                </>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 250,
            backgroundColor: 'white',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header; 