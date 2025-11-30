import React, { useState } from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function VerifyEmail() {
  const { user, resendVerification } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleResend = async () => {
    setLoading(true);
    try {
      await resendVerification();
      toast.success('Verification email resent.');
    } catch (err) {
      console.error(err);
      toast.error(err?.message || 'Failed to resend verification');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="60vh" display="flex" alignItems="center" justifyContent="center">
      <Paper sx={{ p: 5, minWidth: 420 }} elevation={6}>
        <Typography variant="h5" mb={2}>Verify Your Email</Typography>
        <Typography mb={2}>A verification email was sent to <strong>{user?.email}</strong>. Please check your inbox and click the verification link to confirm your email address.</Typography>
        <Typography mb={2} color="text.secondary">After verifying, reload the page or click the button below to continue.</Typography>
        <Button variant="contained" color="success" onClick={() => window.location.reload()} sx={{ mr: 2 }}>I've Verified — Reload</Button>
        <Button variant="outlined" onClick={handleResend} disabled={loading}>{loading ? 'Resending...' : 'Resend Email'}</Button>
        <Box mt={3}>
          <Button onClick={() => navigate('/')} size="small">Back to Login</Button>
        </Box>
      </Paper>
    </Box>
  );
}
