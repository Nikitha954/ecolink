import React from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar, Button, Stack } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import leafLogo from '../assets/ecolink-logo.svg';

const menus = [
  { label: 'Home', path: '/home' },
  { label: 'Create Post', path: '/create-post' },
  { label: 'Community', path: '/community' },
  { label: 'Create Community', path: '/create-community' },
  { label: 'Tasks', path: '/tasks' },
];

export default function Header({ onProfileClick }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppBar position="fixed" color="inherit" elevation={0} className="glass" sx={{
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1201,
      mb: 0,
      py: 1.5,
      px: { xs: 1, sm: 4 },
      background: 'linear-gradient(90deg, #e0ffe9cc 0%, #a8ffcecc 100%)',
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
      borderBottom: '2.5px solid #a8ffce',
      borderRadius: '0 0 24px 24px',
      backdropFilter: 'blur(16px) saturate(120%)',
      WebkitBackdropFilter: 'blur(16px) saturate(120%)',
      animation: 'glassBorder 3s infinite alternate',
      transition: 'box-shadow 0.3s, border 0.3s',
    }}>
      <Toolbar sx={{ justifyContent: 'center', gap: 2, px: 0, minHeight: 72 }}>
        <Box display="flex" alignItems="center" sx={{ flexGrow: 0, cursor: 'pointer', mr: 3, p: 1.2, borderRadius: 2, transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s', '&:hover': { background: '#e0ffe9cc', boxShadow: '0 2px 16px #43ea7a44', transform: 'scale(1.04) rotate(-2deg)' } }} onClick={() => navigate('/home')}>
          <img src={leafLogo} alt="Ecolink Logo" style={{ width: 38, height: 38, marginRight: 10 }} />
          <Typography variant="h4" className="titan-one-regular">
            Ecolink
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} sx={{ flexGrow: 1, justifyContent: 'center' }}>
          {menus.map(menu => {
            const isActive = location.pathname === menu.path;
            return (
              <Button
                key={menu.path}
                sx={{
                  fontWeight: 600,
                  fontSize: 18,
                  px: 2.5,
                  borderRadius: 2,
                  letterSpacing: 1,
                  background: isActive ? 'var(--primary-green-dark, #1db954)' : 'transparent',
                  color: isActive ? '#fff' : '#1db954',
                  boxShadow: isActive ? '0 2px 12px #1db95444' : 'none',
                  transition: 'background 0.2s, color 0.2s, transform 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  '&:hover': {
                    background: isActive ? 'var(--primary-green-dark, #1db954)' : 'rgba(29, 185, 84, 0.56)',
                    color: isActive ? '#fff' : '#1db954',
                    transform: 'scale(1.06)',
                  },
                }}
                onClick={() => navigate(menu.path)}
              >
                {menu.label}
              </Button>
            );
          })}
        </Stack>
        {user && (
          <Box display="flex" alignItems="center" sx={{ cursor: 'pointer', ml: 2, p: 1, borderRadius: 2, transition: 'background 0.2s, transform 0.2s', '&:hover': { background: '#e0ffe9cc', transform: 'scale(1.04)' } }} onClick={onProfileClick}>
            <Avatar src={user.photoURL} alt={user.name} sx={{ mr: 1, width: 38, height: 38, boxShadow: '0 2px 8px #43ea7a44', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.12)' } }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#1db954' }}>{user.name}</Typography>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
} 