import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Chip, Menu, MenuItem, IconButton } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import NotificationCenter from './NotificationCenter';
import { LogOut as LogOutIcon, School as SchoolIcon, Menu as MenuIcon } from '@mui/icons-material';
import { useState } from 'react';

const Header = ({ user, handleLogout }) => {
  const navigate = useNavigate();
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElMenu, setAnchorElMenu] = useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenMobileMenu = (event) => {
    setAnchorElMenu(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCloseMobileMenu = () => {
    setAnchorElMenu(null);
  };

  const onLogout = () => {
    handleLogout();
    handleCloseUserMenu();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" sx={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: '0 4px 20px rgba(102, 126, 234, 0.2)',
    }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
        {/* Logo and Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
          <SchoolIcon sx={{ fontSize: 32, color: 'white' }} />
          <Typography 
            variant="h6" 
            component={Link} 
            to="/dashboard" 
            sx={{ 
              textDecoration: 'none', 
              color: 'white',
              fontWeight: 700,
              fontSize: '1.3rem',
              letterSpacing: '0.5px',
              '&:hover': { opacity: 0.9 }
            }}
          >
            Placement Analytics
          </Typography>
        </Box>

        {/* Navigation Links - Desktop */}
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1, alignItems: 'center' }}>
          {user ? (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/dashboard"
                sx={{ fontWeight: 600, '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
              >
                Dashboard
              </Button>
              <Button 
                color="inherit" 
                component={Link} 
                to="/companies"
                sx={{ fontWeight: 600, '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
              >
                Companies
              </Button>
              {user.role !== 'student' && (
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/add-student"
                  sx={{ fontWeight: 600, '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
                >
                  Add Student
                </Button>
              )}
              
              {/* Separator */}
              <Box sx={{ width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.3)', mx: 1 }} />

              {/* Notification Center */}
              <NotificationCenter />

              {/* User Profile Menu */}
              <Button
                onClick={handleOpenUserMenu}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: 3,
                  px: 1.5,
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' }
                }}
              >
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32,
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 700
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'white', lineHeight: 1 }}>
                    {user.name}
                  </Typography>
                  <Chip 
                    label={user.role}
                    size="small"
                    sx={{ 
                      height: '1.5rem',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: '0.65rem'
                    }}
                  />
                </Box>
              </Button>

              {/* User Menu */}
              <Menu
                sx={{ mt: '45px' }}
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                <MenuItem disabled>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {user.email}
                  </Typography>
                </MenuItem>
                <MenuItem onClick={onLogout} sx={{ color: 'error.main' }}>
                  <LogOutIcon sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                sx={{ fontWeight: 600, '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
              >
                Login
              </Button>
              <Button 
                variant="contained"
                component={Link} 
                to="/register"
                sx={{
                  backgroundColor: 'white',
                  color: '#667eea',
                  fontWeight: 700,
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.9)' }
                }}
              >
                Register
              </Button>
            </>
          )}
        </Box>

        {/* Mobile Menu */}
        <Box sx={{ display: { xs: 'flex', sm: 'none' }, gap: 1, alignItems: 'center' }}>
          {user && <NotificationCenter />}
          <IconButton
            color="inherit"
            onClick={handleOpenMobileMenu}
            sx={{ ml: 1 }}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElMenu}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            keepMounted
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            open={Boolean(anchorElMenu)}
            onClose={handleCloseMobileMenu}
          >
            {user ? (
              <>
                <MenuItem component={Link} to="/dashboard" onClick={handleCloseMobileMenu}>
                  Dashboard
                </MenuItem>
                <MenuItem component={Link} to="/companies" onClick={handleCloseMobileMenu}>
                  Companies
                </MenuItem>
                {user.role !== 'student' && (
                  <MenuItem component={Link} to="/add-student" onClick={handleCloseMobileMenu}>
                    Add Student
                  </MenuItem>
                )}
                <MenuItem onClick={onLogout} sx={{ color: 'error.main' }}>
                  <LogOutIcon sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </>
            ) : (
              <>
                <MenuItem component={Link} to="/login" onClick={handleCloseMobileMenu}>
                  Login
                </MenuItem>
                <MenuItem component={Link} to="/register" onClick={handleCloseMobileMenu}>
                  Register
                </MenuItem>
              </>
            )}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
