import React from 'react';
import { Box, Button, Paper, Slide } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Banner() {
  const navigate = useNavigate();
  return (
    <Slide direction="up" in={true} mountOnEnter unmountOnExit>
      <Paper elevation={6} className="glass" sx={{ position: 'fixed', left: 'calc(50% - 148px)', bottom: 24, margin: 'auto', width: 296, px: 4, py: 2, borderRadius: 4, zIndex: 1500, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Box display="flex" justifyContent="center" alignItems="center" gap={2}>
          <Button variant="contained" color="success" onClick={() => navigate('/create-post')} sx={{ transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'var(--primary-green-dark)', color: '#fff', transform: 'scale(1.05)' } }}>
            Create Post
          </Button>
          <Button variant="outlined" color="success" onClick={() => navigate('/create-community')} sx={{ transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'var(--primary-green-dark)', color: '#fff', transform: 'scale(1.05)' } }}>
            Create Community
          </Button>
        </Box>
      </Paper>
    </Slide>
  );
} 