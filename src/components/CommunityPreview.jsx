import React, { useState } from 'react';
import { Box, Typography, Avatar, Button, Divider, TextField, List, ListItem, ListItemAvatar, ListItemText, Paper } from '@mui/material';
import { mockUsers } from '../data/mockUsers';

function getUserById(id) {
  return mockUsers.find(u => u.id === id);
}

export default function CommunityPreview({ community, userId, onClose }) {
  const [message, setMessage] = useState('');
  const isAdmin = community.admin === userId;
  const leaderboard = [...community.leaderboard].sort((a, b) => b.points - a.points);
  const userRank = leaderboard.findIndex(l => l.userId === userId) + 1;
  const userInTop5 = userRank > 0 && userRank <= 5;
  const userPoints = leaderboard.find(l => l.userId === userId)?.points || 0;

  return (
    <Box bgcolor="#fff" p={4} borderRadius={4} minWidth={400} maxWidth={700} boxShadow={6} className="glass" sx={{ animation: 'fadeIn 0.7s' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">{community.name}</Typography>
        <Button onClick={onClose} color="error" variant="outlined" sx={{ transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'rgba(255,0,0,0.12)', transform: 'scale(1.05)' } }}>Close</Button>
      </Box>
      <Typography variant="subtitle1" color="text.secondary">{community.tagline}</Typography>
      <Typography variant="body2" mb={2}>{community.description}</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle2">Leaderboard</Typography>
      <List>
        {leaderboard.slice(0, 5).map((entry, idx) => (
          <ListItem key={entry.userId} selected={entry.userId === userId} className="glass-card">
            <ListItemAvatar>
              <Avatar src={getUserById(entry.userId).photoURL} />
            </ListItemAvatar>
            <ListItemText primary={getUserById(entry.userId).name} secondary={`Points: ${entry.points}`} />
            <Typography variant="caption">#{idx + 1}</Typography>
          </ListItem>
        ))}
        {!userInTop5 && (
          <ListItem selected className="glass-card">
            <ListItemAvatar>
              <Avatar src={getUserById(userId).photoURL} />
            </ListItemAvatar>
            <ListItemText primary={getUserById(userId).name} secondary={`Points: ${userPoints}`} />
            <Typography variant="caption">#{userRank}</Typography>
          </ListItem>
        )}
      </List>
      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle2">Conversations</Typography>
      <Paper variant="outlined" sx={{ maxHeight: 200, overflowY: 'auto', mb: 2, p: 1 }} className="glass-card">
        <List>
          {community.messages.map((msg, idx) => (
            <ListItem key={idx} alignItems="flex-start">
              <ListItemAvatar>
                <Avatar src={getUserById(msg.userId).photoURL} />
              </ListItemAvatar>
              <ListItemText primary={getUserById(msg.userId).name} secondary={msg.text} />
              <Typography variant="caption" color="text.secondary">{msg.date}</Typography>
            </ListItem>
          ))}
        </List>
      </Paper>
      <Box display="flex" gap={2} alignItems="center">
        <TextField label="Type a message" fullWidth value={message} onChange={e => setMessage(e.target.value)} disabled={community.adminsOnly && !isAdmin} />
        <Button variant="contained" color="success" disabled={community.adminsOnly && !isAdmin} sx={{ transition: 'background 0.2s, transform 0.15s', '&:hover': { background: 'var(--primary-green-dark)', color: '#fff', transform: 'scale(1.05)' } }}>Send</Button>
      </Box>
      {isAdmin && (
        <Typography variant="caption" color="success.main" mt={1} display="block">Admin: Only admins can send messages</Typography>
      )}
    </Box>
  );
} 