import React from 'react';
import { Card, CardMedia, CardContent, CardActions, Typography, Avatar, Box, Button } from '@mui/material';

export default function PostCard({ post }) {
  return (
    <Card
      className="glass-card"
      sx={{
        mb: 2,
        borderLeft: '7px solid #43ea7a',
        background: 'rgba(255,255,255,0.18)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
        borderRadius: 4,
        animation: 'fadeInScale 0.7s',
        transition: 'box-shadow 0.3s, border 0.3s',
        '&:hover': {
          boxShadow: '0 12px 32px 0 #1db95444',
          borderLeft: '10px solid #1db954',
          transform: 'scale(1.025)',
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={post.image}
        alt={post.headline}
        sx={{ borderRadius: '4px 4px 0 0', objectFit: 'cover' }}
      />
      <CardContent>
        <Typography variant="h6" sx={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#1db954', mb: 0.5 }}>
          {post.headline}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={1} sx={{ fontFamily: 'Outfit, Roboto, sans-serif' }}>
          {post.content}
        </Typography>
        <Box display="flex" alignItems="center" gap={1} mt={1}>
          <Avatar src={post.author.photoURL} sx={{ width: 28, height: 28, border: '2px solid #43ea7a' }} />
          <Typography variant="caption" sx={{ fontWeight: 600, color: '#1e3c72' }}>{post.author.name}</Typography>
          <Typography variant="caption" sx={{ ml: 2, color: '#007a3d', fontWeight: 500 }}>{post.date}</Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          size="small"
          color="success"
          sx={{
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #43ea7a 0%, #1db954 100%)',
            color: '#fff',
            boxShadow: '0 2px 8px #1db95444',
            transition: 'background 0.2s, transform 0.15s',
            '&:hover': {
              background: 'linear-gradient(90deg, #1db954 0%, #43ea7a 100%)',
              color: '#fff',
              transform: 'scale(1.08)',
            },
          }}
        >
          Like ({post.likes})
        </Button>
        <Button
          size="small"
          color="success"
          sx={{
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #43ea7a 0%, #1db954 100%)',
            color: '#fff',
            boxShadow: '0 2px 8px #1db95444',
            transition: 'background 0.2s, transform 0.15s',
            '&:hover': {
              background: 'linear-gradient(90deg, #1db954 0%, #43ea7a 100%)',
              color: '#fff',
              transform: 'scale(1.08)',
            },
          }}
        >
          Comment ({post.comments})
        </Button>
      </CardActions>
    </Card>
  );
} 