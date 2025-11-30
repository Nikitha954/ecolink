import React, { useState } from 'react';
import { Button, Box, Typography, Alert } from '@mui/material';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export default function FirebaseTest() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const testFirebase = async () => {
    setLoading(true);
    setStatus('Testing Firebase connection...');

    try {
      // Test write
      const testDoc = await addDoc(collection(db, 'test'), {
        message: 'Firebase test',
        timestamp: new Date()
      });
      
      setStatus(`✅ Write test successful! Doc ID: ${testDoc.id}`);
      
      // Test read
      const querySnapshot = await getDocs(collection(db, 'test'));
      setStatus(prev => prev + `\n✅ Read test successful! Found ${querySnapshot.size} documents`);
      
    } catch (error) {
      console.error('Firebase test error:', error);
      setStatus(`❌ Firebase test failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Firebase Connection Test</Typography>
      <Button 
        variant="contained" 
        onClick={testFirebase} 
        disabled={loading}
        sx={{ mb: 2 }}
      >
        {loading ? 'Testing...' : 'Test Firebase'}
      </Button>
      {status && (
        <Alert severity={status.includes('❌') ? 'error' : 'success'}>
          <pre>{status}</pre>
        </Alert>
      )}
    </Box>
  );
}