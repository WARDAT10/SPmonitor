import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Menu,
  MenuItem,
  Typography,
  Box,
  Avatar,
  Chip,
  IconButton,
  Badge,
  InputBase,
  alpha,
  Alert
} from '@mui/material';
import {
  AccountCircle as ProfileIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Emergency as EmergencyIcon,
  MedicalServices as MedicalIcon,
  Settings as SettingsIcon,
  ArrowDropDown as ArrowDropDownIcon,
  Support as SupportIcon
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [user, setUser] = useState(null);
  const [emergencyCount, setEmergencyCount] = useState(3);
  const [notifications, setNotifications] = useState([]);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const drawerWidth = 240;

  const { logout } = useAuth();

  // Color scheme
  const colors = {
    background: '#FFFFFF',
    textPrimary: '#2C3E50',
    textSecondary: '#546E7A',
    border: 'rgba(0, 0, 0, 0.06)',
    hoverBg: 'rgba(0, 136, 204, 0.05)',
    emergency: '#FF3B30',
    secondary: '#0088CC'
  };

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      if (['DOCTOR', 'HOSPITAL_ADMIN'].includes(parsedUser.role?.toUpperCase())) {
        setShowEmergencyAlert(emergencyCount > 0);
      }
    }

    // Mock notifications
    setNotifications([
      { id: 1, title: 'New Emergency Alert', message: 'Fatma Makame needs immediate attention', time: '10 mins ago', read: false, type: 'emergency' },
    ]);
  }, []);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  const handleNotificationClose = () => setNotificationAnchor(null);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/', { replace: true });
    handleMenuClose();
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const names = name.split(' ');
    let initials = names[0]?.charAt(0).toUpperCase() || '';
    if (names.length > 1) initials += names[names.length - 1]?.charAt(0).toUpperCase() || '';
    return initials;
  };

  const getRoleColor = (role) => {
    switch (role?.toUpperCase()) {
      case 'DOCTOR': return '#00B894';
      case 'CAREGIVER': return '#0984E3';
      case 'HOSPITAL_ADMIN': return '#6C5CE7';
      case 'AMBULANCE_DRIVER': return '#FD79A8';
      default: return colors.secondary;
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Emergency Alert Banner */}
      {showEmergencyAlert && emergencyCount > 0 && (
        <Alert 
          severity="error"
          icon={<EmergencyIcon />}
          sx={{
            position: 'fixed',
            top: 0,
            left: drawerWidth,
            right: 0,
            zIndex: 1400,
            borderRadius: 0,
            backgroundColor: colors.emergency,
            color: 'white',
            '& .MuiAlert-icon': { color: 'white' },
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%': { opacity: 1 },
              '50%': { opacity: 0.8 },
              '100%': { opacity: 1 }
            }
          }}
          action={
            <IconButton
              size="small"
              onClick={() => {
                setShowEmergencyAlert(false);
                navigate('/emergencies/active');
              }}
              sx={{ color: 'white' }}
            >
              View
            </IconButton>
          }
        >
          🚨 {emergencyCount} ACTIVE EMERGENCY{emergencyCount > 1 ? 'S' : ''} NEED ATTENTION
        </Alert>
      )}

      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          bgcolor: colors.background,
          color: colors.textPrimary,
          boxShadow: '0px 2px 8px rgba(12, 30, 62, 0.1)',
          borderBottom: `1px solid ${colors.border}`,
          zIndex: (theme) => theme.zIndex.drawer + 1,
          top: showEmergencyAlert && emergencyCount > 0 ? '48px' : 0,
          transition: 'top 0.3s ease'
        }}
      >
        <Toolbar sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          minHeight: '70px', 
          px: 3 
        }}>
          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: alpha(colors.hoverBg, 0.5),
              borderRadius: 3,
              px: 2,
              py: 0.5,
              minWidth: 300
            }}
          >
            <SearchIcon sx={{ color: colors.textSecondary, mr: 1 }} />
            <InputBase
              placeholder="Search patients, hospitals, emergencies..."
              sx={{ 
                flex: 1,
                fontSize: '0.9rem',
                '& input::placeholder': { color: colors.textSecondary }
              }}
            />
          </Box>

          {/* Right side - User Info and Notifications */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Notifications */}
            <IconButton
              onClick={handleNotificationOpen}
              sx={{
                position: 'relative',
                color: colors.textPrimary,
                '&:hover': { backgroundColor: colors.hoverBg }
              }}
            >
              <Badge badgeContent={unreadNotifications} color="error" max={9}>
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* User Profile */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                gap: 1,
                p: '4px 8px',
                borderRadius: 1,
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: colors.hoverBg
                }
              }}
              onClick={handleMenuOpen}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: getRoleColor(user?.role),
                  color: 'white',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  border: `2px solid white`,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                {getInitials(user?.username || 'User')}
              </Avatar>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="caption" sx={{ 
                  fontWeight: 600, 
                  color: colors.textPrimary,
                  lineHeight: 1.2
                }}>
                  {user?.username?.split(' ')[0] || 'User'}
                </Typography>
                <Chip
                  label={user?.role ? user.role.replace('_', ' ') : 'User'}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: '0.6rem',
                    fontWeight: 500,
                    bgcolor: getRoleColor(user?.role),
                    color: 'white',
                    '& .MuiChip-label': { px: 0.5 }
                  }}
                />
              </Box>

              <ArrowDropDownIcon
                sx={{
                  color: colors.textSecondary,
                  fontSize: 20,
                  transition: 'transform 0.2s',
                  transform: anchorEl ? 'rotate(180deg)' : 'rotate(0)'
                }}
              />
            </Box>
          </Box>

          {/* Notifications Menu */}
          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={handleNotificationClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                mt: 1.5,
                width: 380,
                maxHeight: 400,
                boxShadow: '0px 8px 32px rgba(12, 30, 62, 0.2)',
                borderRadius: 2,
                overflow: 'hidden',
                '& .MuiMenuItem-root': {
                  py: 1.5,
                  px: 2,
                  borderBottom: `1px solid ${colors.border}`,
                  '&:hover': { backgroundColor: colors.hoverBg }
                }
              }
            }}
          >
            <Box sx={{ p: 2, borderBottom: `1px solid ${colors.border}` }}>
              <Typography variant="h6" fontWeight="bold">
                Notifications
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {unreadNotifications} unread
              </Typography>
            </Box>
            
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <MenuItem 
                  key={notification.id}
                  onClick={() => {
                    handleNotificationClose();
                    if (notification.type === 'emergency') {
                      navigate('/emergencies/active');
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                    <Box sx={{ 
                      mr: 2,
                      color: notification.type === 'emergency' ? colors.emergency : colors.secondary
                    }}>
                      <EmergencyIcon />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" fontWeight={notification.read ? 400 : 600}>
                        {notification.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {notification.message}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                        {notification.time}
                      </Typography>
                    </Box>
                    {!notification.read && (
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: colors.emergency,
                        ml: 1 
                      }} />
                    )}
                  </Box>
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>
                <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                  No notifications
                </Typography>
              </MenuItem>
            )}
            
            <Box sx={{ p: 1.5, borderTop: `1px solid ${colors.border}`, textAlign: 'center' }}>
              <Typography 
                variant="caption" 
                color={colors.secondary}
                sx={{ cursor: 'pointer', fontWeight: 500 }}
                onClick={() => {
                  handleNotificationClose();
                  navigate('/notifications');
                }}
              >
                View All Notifications
              </Typography>
            </Box>
          </Menu>

          {/* User Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 180,
                boxShadow: '0px 8px 32px rgba(12, 30, 62, 0.2)',
                borderRadius: 2,
                overflow: 'hidden',
                '& .MuiMenuItem-root': {
                  fontSize: '0.9rem',
                  py: 1.5,
                  px: 2,
                  '&:hover': { backgroundColor: colors.hoverBg },
                  '& svg': { 
                    mr: 1.5, 
                    color: colors.textSecondary, 
                    fontSize: '1.2rem' 
                  }
                }
              }
            }}
          >
            <MenuItem onClick={() => { navigate('/profile'); handleMenuClose(); }}>
              <ProfileIcon /> My Profile
            </MenuItem>
            
            {user?.role?.toUpperCase() === 'HOSPITAL_ADMIN' && (
              <MenuItem onClick={() => { navigate('/settings'); handleMenuClose(); }}>
                <SettingsIcon /> System Settings
              </MenuItem>
            )}
            
            <MenuItem onClick={() => { navigate('/support'); handleMenuClose(); }}>
              <SupportIcon /> Support
            </MenuItem>
            
            <Box sx={{ borderTop: `1px solid ${colors.border}`, my: 1 }} />
            
            <MenuItem 
              onClick={handleLogout} 
              sx={{ 
                color: colors.emergency,
                '&:hover': { backgroundColor: `${colors.emergency}10` }
              }}
            >
              <LogoutIcon /> Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Add padding to account for fixed header */}
      <Toolbar sx={{ 
        minHeight: showEmergencyAlert && emergencyCount > 0 ? '118px' : '70px' 
      }} />
    </>
  );
};

export default Header;