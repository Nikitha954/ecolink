import React, { useState } from 'react';
import Feed from './Feed';
import Banner from './Banner';
import ProfilePreview from './ProfilePreview';
import PageLayout from './PageLayout';
import { Box, Typography, Stack } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function Home() {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <PageLayout onProfileClick={() => setShowProfile(true)}>
      <Box mb={3}>
        <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
          <AutoAwesomeIcon color="success" fontSize="large" />
          <Typography variant="h3" color="green" sx={{ mb: 0, fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
            Feed
          </Typography>
        </Box>
      </Box>
      <Feed />
      <Banner />
      {showProfile && <ProfilePreview onClose={() => setShowProfile(false)} />}
    </PageLayout>
  );
} 