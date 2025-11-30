import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Box, Paper, TextField } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import leafLogo from '../assets/ecolink-logo.svg';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }
    
    setLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        toast.success('Login successful!');
        navigate('/feed');
      } else {
        toast.error('Invalid credentials');
      }
    } catch (error) {
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" width="100vw" position="relative" display="flex" flexDirection="column" alignItems="center" justifyContent="center" sx={{ animation: 'fadeIn 1.2s' }}>
      {/* Eco gradient background with SVG leaves overlay */}
      <Box position="absolute" top={0} left={0} width="100vw" height="100vh" zIndex={0}
        sx={{
          background: 'linear-gradient(135deg, #e0ffe9 0%, #a8ffce 60%, #d0f5c7 100%)',
          overflow: 'hidden',
        }}>
        {/* Animated floating SVG leaves - more, with accurate shapes */}
        <svg className="floating-leaf" style={{ position: 'absolute', top: 60, left: 80, width: 60, height: 32, zIndex: 1 }} viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 2C40 10 58 18 30 30C2 18 20 10 30 2Z" fill="#43ea7a" />
        </svg>
        <svg className="floating-leaf2" style={{ position: 'absolute', top: 400, left: 1200, width: 80, height: 36, zIndex: 1 }} viewBox="0 0 80 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 4C60 16 78 22 40 32C2 22 20 16 40 4Z" fill="#1db954" />
        </svg>
        <svg className="floating-leaf3" style={{ position: 'absolute', top: 200, left: 700, width: 48, height: 24, zIndex: 1 }} viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 2C34 8 46 14 24 22C2 14 14 8 24 2Z" fill="#a8ffce" />
        </svg>
        <svg className="floating-leaf4" style={{ position: 'absolute', top: 120, left: 400, width: 44, height: 22, zIndex: 1 }} viewBox="0 0 44 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 2C30 7 42 12 22 20C2 12 14 7 22 2Z" fill="#43ea7a" />
        </svg>
        <svg className="floating-leaf5" style={{ position: 'absolute', top: 600, left: 200, width: 56, height: 28, zIndex: 1 }} viewBox="0 0 56 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M28 2C38 10 54 16 28 26C2 16 18 10 28 2Z" fill="#1db954" />
        </svg>
        <svg className="floating-leaf6" style={{ position: 'absolute', top: 300, left: 1000, width: 36, height: 18, zIndex: 1 }} viewBox="0 0 36 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 2C24 6 34 10 18 16C2 10 12 6 18 2Z" fill="#a8ffce" />
        </svg>
        {/* Subtle SVG leaves pattern */}
        <svg width="100%" height="100%" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.13 }}>
          <ellipse cx="200" cy="200" rx="180" ry="80" fill="#43ea7a" />
          <ellipse cx="1200" cy="700" rx="220" ry="100" fill="#1db954" />
          <ellipse cx="900" cy="300" rx="120" ry="60" fill="#a8ffce" />
          <ellipse cx="400" cy="700" rx="140" ry="60" fill="#43ea7a" />
        </svg>
      </Box>
      <Box position="relative" zIndex={1} width="100vw" display="flex" flexDirection="column" alignItems="center" justifyContent="center">
        <Paper elevation={6} sx={{ p: 6, borderRadius: 4, textAlign: 'center', background: '#fff', mt: 4 }} className="glass">
          <Box display="flex" alignItems="center" justifyContent="center" mb={2}
            sx={{ p: 1.2, borderRadius: 2, transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s', '&:hover': { background: '#a8ffce', boxShadow: '0 4px 24px #1db95488', transform: 'scale(1.04) rotate(-2deg)' } }}>
            <img src={leafLogo} alt="Ecolink Logo" style={{ width: 54, height: 54, marginRight: 16 }} />
            <Typography variant="h2" className="titan-one-regular">
              Ecolink
            </Typography>
          </Box>
          <Typography variant="h6" color="text.secondary" mb={4}>
            Connecting communities for a greener tomorrow
          </Typography>
          <Box component="form" onSubmit={handleLogin} sx={{ width: '100%', maxWidth: 400 }}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />
            <Button 
              type="submit" 
              variant="contained" 
              color="success" 
              size="large" 
              fullWidth
              disabled={loading}
              sx={{ mt: 3, mb: 2, fontWeight: 'bold' }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Box>
          <Button variant="text" color="success" size="large" onClick={() => navigate('/signup')} sx={{ mt: 2 }}>
            Create a new account
          </Button>
          <Button variant="text" color="primary" size="small" onClick={() => navigate('/reset-password')} sx={{ mt: 1 }}>
            Forgot password?
          </Button>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
            Create an account or sign in with your existing credentials.
          </Typography>
        </Paper>

      </Box>
    </Box>
  );
} 