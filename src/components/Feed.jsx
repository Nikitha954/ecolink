import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, Avatar, Chip, Button } from '@mui/material';
import { FavoriteOutlined, ChatBubbleOutline, Share } from '@mui/icons-material';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      console.log('Fetching posts from Firebase...');
      const querySnapshot = await getDocs(collection(db, 'posts'));
      const postsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log('Posts fetched:', postsData);
      setPosts(postsData);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography>Loading posts...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, margin: '0 auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ color: 'green' }}>
          EcoLink Feed
        </Typography>
        <Button variant="outlined" onClick={fetchPosts}>
          Refresh
        </Button>
      </Box>
      
      {posts.length === 0 ? (
        <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
          No posts yet. Create the first post!
        </Typography>
      ) : (
        posts.map((post) => (
          <Card key={post.id} sx={{ mb: 3, borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar src={post.author?.photoURL} sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h6">{post.author?.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                  </Typography>
                </Box>
                <Chip 
                  label={`${post.ecoScore}/100`} 
                  color={post.ecoScore > 70 ? 'success' : 'warning'}
                  sx={{ ml: 'auto' }}
                />
              </Box>
              
              <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>
                {post.headline}
              </Typography>
              
              <Typography variant="body1" sx={{ mb: 2 }}>
                {post.content}
              </Typography>
              
              {post.image && (
                <Box sx={{ mb: 2, textAlign: 'center' }}>
                  <img 
                    src={post.image} 
                    alt="Post" 
                    style={{ 
                      maxWidth: '100%', 
                      maxHeight: '400px', 
                      borderRadius: '8px',
                      objectFit: 'cover'
                    }} 
                  />
                </Box>
              )}
              
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip label={post.category} size="small" />
                {post.location && <Chip label={post.location} size="small" variant="outlined" />}
              </Box>
              
              {post.aiSuggestions && (
                <Box sx={{ p: 2, bgcolor: '#f0f8ff', borderRadius: 1, mb: 2 }}>
                  <Typography variant="body2" color="primary">
                    💡 AI Suggestion: {post.aiSuggestions}
                  </Typography>
                </Box>
              )}
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button startIcon={<FavoriteOutlined />} size="small">
                  {post.likes?.length || 0}
                </Button>
                <Button startIcon={<ChatBubbleOutline />} size="small">
                  {post.comments?.length || 0}
                </Button>
                <Button startIcon={<Share />} size="small">
                  Share
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}