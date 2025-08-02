import React, { createContext, useContext, useState } from 'react';
import { Snackbar, Alert } from '@mui/material';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(null);

  const showNotification = (message, type = 'info', title = null) => {
    const id = Date.now().toString();
    const notification = {
      id,
      message,
      type,
      title,
      timestamp: new Date(),
    };

    setNotifications(prev => [...prev, notification]);
    setCurrentNotification(notification);
    setOpen(true);

    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const success = (message, title = null) => {
    showNotification(message, 'success', title);
  };

  const error = (message, title = null) => {
    showNotification(message, 'error', title);
  };

  const warning = (message, title = null) => {
    showNotification(message, 'warning', title);
  };

  const info = (message, title = null) => {
    showNotification(message, 'info', title);
  };

  const value = {
    notifications,
    showNotification,
    removeNotification,
    clearAllNotifications,
    success,
    error,
    warning,
    info,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {currentNotification && (
          <Alert
            onClose={handleClose}
            severity={currentNotification.type}
            sx={{ width: '100%' }}
          >
            {currentNotification.title && (
              <div>
                <strong>{currentNotification.title}</strong>
                <br />
                {currentNotification.message}
              </div>
            )}
            {!currentNotification.title && currentNotification.message}
          </Alert>
        )}
      </Snackbar>
    </NotificationContext.Provider>
  );
}; 