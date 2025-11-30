
import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import leafLogo from '../assets/ecolink-logo.svg';
import { useAuth } from '../contexts/AuthContext';

export default function SignUp() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setError('Invalid email address.');
      return;
    }
    setLoading(true);
    try {
      await signup(form.name, form.email, form.password);
      toast.success('Sign up successful! Verification email sent — please check your inbox.');
      setTimeout(() => navigate('/verify'), 1200);
    } catch (err) {
      console.error('Signup error:', err);
      setError(err?.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" width="100vw" display="flex" alignItems="center" justifyContent="center" sx={{ background: 'linear-gradient(135deg, #e0ffe9 0%, #a8ffce 60%, #d0f5c7 100%)' }}>
      <Paper elevation={6} sx={{ p: 6, borderRadius: 4, textAlign: 'center', background: '#fff', minWidth: 350 }}>
        <Stack direction="row" alignItems="center" justifyContent="center" mb={2}>
          <img src={leafLogo} alt="Ecolink Logo" style={{ width: 44, height: 44, marginRight: 12 }} />
          <Typography variant="h4">Sign Up</Typography>
        </Stack>
        <form onSubmit={handleSubmit}>
          <TextField label="Name" name="name" fullWidth required value={form.name} onChange={handleChange} sx={{ mb: 2 }} />
          <TextField label="Email" name="email" type="email" fullWidth required value={form.email} onChange={handleChange} sx={{ mb: 2 }} />
          <TextField label="Password" name="password" type="password" fullWidth required value={form.password} onChange={handleChange} sx={{ mb: 2 }} />
          {error && <Typography color="error" mb={2}>{error}</Typography>}
          <Button type="submit" variant="contained" color="success" fullWidth sx={{ fontWeight: 600, fontSize: 18, mt: 1 }} disabled={loading}>
            {loading ? 'Signing Up...' : 'Sign Up'}
          </Button>
        </form>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>Already have an account? Sign In</Button>
      </Paper>
    </Box>
  );
}
