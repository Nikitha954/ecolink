import React, { useState } from 'react';
import Header from './Header';
import { Box } from '@mui/material';
import ProfilePreview from './ProfilePreview';

export default function PageLayout({ children }) {
  const [showProfile, setShowProfile] = useState(false);
  return (
    <>
      <Header onProfileClick={() => setShowProfile(true)} />
      <Box
        component="main"
        sx={{
          width: '100vw',
          minHeight: '100vh',
          pt: { xs: '80px', sm: '90px' },
          pb: 4,
          px: 2,
          boxSizing: 'border-box',
          overflowX: 'hidden'
        }}
      >
        {children}
      </Box>
      {showProfile && <ProfilePreview onClose={() => setShowProfile(false)} />}
    </>
  );
}