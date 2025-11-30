import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Card, CardContent, TextField, Button, Grid,
  FormControl, InputLabel, Select, MenuItem, FormControlLabel,
  Switch, Alert, Chip
} from '@mui/material';
import {
  PostAdd as PostAddIcon,
  PhotoCamera as PhotoCameraIcon,
  LocationOn as LocationOnIcon,
  AutoAwesome as AutoAwesomeIcon,
  Nature as NatureIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function CreatePost() {
  const [headline, setHeadline] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [category, setCategory] = useState('general');
  const [location, setLocation] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState('');
  const [ecoScore, setEcoScore] = useState(0);
  const navigate = useNavigate();

  const generatePreview = () => {
    if (content.length > 10) {
      setAiSuggestions('Great eco-friendly initiative!');
      setEcoScore(75);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!headline.trim() || !content.trim()) {
      setError('Headline and content are required');
      setLoading(false);
      return;
    }

    try {
      console.log('Creating post with data:', { headline, content, category });
      
      const postData = {
        headline: headline.trim(), 
        content: content.trim(), 
        image: image || '', 
        category, 
        location: location.trim(), 
        isPublic,
        author: { 
          name: 'Eco User', 
          photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' 
        },
        likes: [],
        comments: [],
        aiSuggestions: aiSuggestions || 'Great eco-friendly initiative!',
        ecoScore: ecoScore || 75,
        createdAt: serverTimestamp()
      };

      console.log('Attempting to save to Firestore...');
      const docRef = await addDoc(collection(db, 'posts'), postData);
      console.log('Post created with ID:', docRef.id);
      
      setHeadline('');
      setContent('');
      setImage('');
      setImageFile(null);
      setImagePreview('');
      setLocation('');
      setAiSuggestions('');
      setEcoScore(0);
      
      toast.success('Post created successfully!');
      setTimeout(() => navigate('/feed'), 1500);
    } catch (err) {
      console.error('Error creating post:', err);
      setError('Failed to create post: ' + err.message);
      toast.error('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
        <PostAddIcon color="success" fontSize="large" />
        <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
          Create Post
        </Typography>
      </Box>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={10} md={8} lg={6}>
          <Card sx={{ p: 2, borderRadius: 4 }}>
            <CardContent>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              
              <form onSubmit={handleSubmit}>
                <TextField 
                  label="Headline" 
                  fullWidth 
                  required 
                  value={headline} 
                  onChange={e => setHeadline(e.target.value)} 
                  sx={{ mb: 2 }} 
                />
                <TextField 
                  label="Content" 
                  fullWidth 
                  required 
                  multiline 
                  rows={4} 
                  value={content} 
                  onChange={e => {
                    setContent(e.target.value);
                    generatePreview();
                  }} 
                  sx={{ mb: 2 }} 
                  helperText="Describe your eco-friendly initiative or idea"
                />
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PhotoCameraIcon /> Upload Image (Optional)
                  </Typography>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setImageFile(file);
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setImagePreview(e.target.result);
                          setImage(e.target.result);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px dashed #4caf50',
                      borderRadius: '8px',
                      backgroundColor: '#f8f9fa',
                      cursor: 'pointer'
                    }}
                  />
                  {imagePreview && (
                    <Box sx={{ mt: 2, textAlign: 'center' }}>
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        style={{ 
                          maxWidth: '200px', 
                          maxHeight: '150px', 
                          borderRadius: '8px',
                          objectFit: 'cover'
                        }} 
                      />
                      <Typography variant="caption" display="block" sx={{ mt: 1, color: 'success.main' }}>
                        ✓ Image uploaded successfully
                      </Typography>
                    </Box>
                  )}
                </Box>
                
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Category</InputLabel>
                      <Select value={category} onChange={e => setCategory(e.target.value)}>
                        <MenuItem value="general">General</MenuItem>
                        <MenuItem value="recycling">Recycling</MenuItem>
                        <MenuItem value="energy">Energy</MenuItem>
                        <MenuItem value="transportation">Transportation</MenuItem>
                        <MenuItem value="gardening">Gardening</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      label="Location (optional)" 
                      fullWidth 
                      value={location} 
                      onChange={e => setLocation(e.target.value)}
                      InputProps={{
                        startAdornment: <LocationOnIcon sx={{ mr: 1, color: 'text.secondary' }} />
                      }}
                    />
                  </Grid>
                </Grid>
                
                <FormControlLabel
                  control={<Switch checked={isPublic} onChange={e => setIsPublic(e.target.checked)} />}
                  label="Make this post public"
                  sx={{ mb: 2 }}
                />
                
                {aiSuggestions && (
                  <Card sx={{ mb: 2, bgcolor: '#f0f8ff', border: '1px solid #4caf50' }}>
                    <CardContent>
                      <Box display="flex" alignItems="center" mb={1}>
                        <AutoAwesomeIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" color="primary">AI Suggestions</Typography>
                        <Chip 
                          icon={<NatureIcon />} 
                          label={`Eco Score: ${ecoScore}/100`} 
                          color={ecoScore > 70 ? 'success' : ecoScore > 40 ? 'warning' : 'error'}
                          sx={{ ml: 'auto' }}
                        />
                      </Box>
                      <Typography variant="body2">{aiSuggestions}</Typography>
                    </CardContent>
                  </Card>
                )}
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="success" 
                  fullWidth 
                  disabled={loading}
                  sx={{ 
                    fontWeight: 600, 
                    fontSize: 18, 
                    mt: 2
                  }}
                >
                  {loading ? 'Creating Post...' : 'Create Post'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

    </Box>
  );
}