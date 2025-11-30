import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Box, TextField, Button, Typography, Card, CardContent, Grid, Stack } from '@mui/material';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PageLayout from './PageLayout';

export default function CreateCommunity() {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [maxMembers, setMaxMembers] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!name || !tagline || !description || !maxMembers) {
      setError('All fields are required.');
      return;
    }
    if (isNaN(Number(maxMembers)) || Number(maxMembers) < 1) {
      setError('Max Members must be a positive number.');
      return;
    }
    setError('');
    // Save to localStorage
    const communities = JSON.parse(localStorage.getItem('communities') || '[]');
    const newCommunity = {
      id: Date.now(),
      name,
      tagline,
      description,
      admin: user.id,
      members: [user.id],
      leaderboard: [{ userId: user.id, points: user.credits }],
      messages: [],
      adminsOnly: false,
      maxMembers: Number(maxMembers),
    };
    localStorage.setItem('communities', JSON.stringify([newCommunity, ...communities]));
    toast.success('Community created successfully!');
    setTimeout(() => navigate('/community'), 1200);
  };

  return (
    <PageLayout>
      <Box mb={3}>
        <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
          <GroupAddIcon color="success" fontSize="large" />
          <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
            Create Community
          </Typography>
        </Box>
      </Box>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={8} md={6} lg={4}>
          <Card className="glass-card" sx={{ p: 2, borderRadius: 4, animation: 'fadeIn 0.7s' }}>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <TextField label="Name" fullWidth required value={name} onChange={e => setName(e.target.value)} sx={{ mb: 2 }} />
                <TextField label="Tagline" fullWidth required value={tagline} onChange={e => setTagline(e.target.value)} sx={{ mb: 2 }} />
                <TextField label="Description" fullWidth required multiline rows={3} value={description} onChange={e => setDescription(e.target.value)} sx={{ mb: 2 }} />
                <TextField label="Max Members" type="number" fullWidth required value={maxMembers} onChange={e => setMaxMembers(e.target.value)} sx={{ mb: 2 }} />
                {error && <Typography color="error" mb={2}>{error}</Typography>}
                <Button type="submit" variant="contained" color="success" fullWidth sx={{ fontWeight: 600, fontSize: 18, mt: 2, transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'var(--primary-green-dark)', color: '#fff', transform: 'scale(1.05)' } }}>Create Community</Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <ToastContainer position="top-center" autoClose={1200} hideProgressBar />
    </PageLayout>
  );
} 