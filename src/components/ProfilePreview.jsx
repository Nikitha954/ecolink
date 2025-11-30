import React from 'react';
import { Box, Typography, Avatar, Button, Grid, Card, CardMedia, CardContent, CardActions, Divider } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { mockPosts } from '../data/mockPosts';

export default function ProfilePreview({ onClose }) {
  const { user, logout } = useAuth();
  if (!user) return null;
  const userPosts = mockPosts.filter(post => user.posts.includes(post.id));

  return (
    <Box position="fixed" top={0} left={0} width="100vw" height="100vh" bgcolor="rgba(0,0,0,0.3)" zIndex={2000} display="flex" justifyContent="center" alignItems="center" sx={{ animation: 'fadeIn 0.7s' }}>
      <Box bgcolor="#fff" p={4} borderRadius={4} minWidth={400} maxWidth={900} boxShadow={6} className="glass">
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5">Profile Preview</Typography>
          <Button variant="outlined" color="error" onClick={logout} sx={{ transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'rgba(255,0,0,0.12)', transform: 'scale(1.05)' } }}>Logout</Button>
        </Box>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar src={user.photoURL} alt={user.name} sx={{ width: 64, height: 64, mr: 2 }} />
          <Box>
            <Typography variant="h6">{user.name}</Typography>
            <Typography color="text.secondary">Credits: {user.credits}</Typography>
            <Typography color="text.secondary">Posts: {user.posts.length}</Typography>
            <Typography color="text.secondary">Communities Joined: {user.communitiesJoined.length}</Typography>
            <Typography color="text.secondary">Communities Created: {user.communitiesCreated.length}</Typography>
          </Box>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" mb={2}>Your Posts</Typography>
        <Grid container spacing={2}>
          {userPosts.map(post => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card className="glass-card">
                <CardMedia component="img" height="140" image={post.image} alt={post.headline} />
                <CardContent>
                  <Typography variant="h6">{post.headline}</Typography>
                  <Typography variant="body2" color="text.secondary">{post.content}</Typography>
                </CardContent>
                <CardActions>
                  <Typography variant="caption">Likes: {post.likes}</Typography>
                  <Typography variant="caption" sx={{ ml: 2 }}>Comments: {post.comments}</Typography>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Button onClick={onClose} variant="contained" color="success" sx={{ mt: 3, transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'var(--primary-green-dark)', color: '#fff', transform: 'scale(1.05)' } }}>Close</Button>
      </Box>
    </Box>
  );
} 