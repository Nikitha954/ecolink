import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ErrorBoundary from './ErrorBoundary';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ResetPassword from './components/ResetPassword';
import VerifyEmail from './components/VerifyEmail';
import Feed from './components/Feed';
import CreatePost from './components/CreatePost';
import FirebaseTest from './components/FirebaseTest';
import CliqBot from './components/CliqBot';
import 'react-toastify/dist/ReactToastify.css';

function Navigation() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  if (!user) return null;
  
  return (
    <AppBar position="static" sx={{ bgcolor: 'green' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: 'Titan One, cursive' }}>
          ECOLINK
        </Typography>
        <Button color="inherit" startIcon={<HomeIcon />} onClick={() => navigate('/feed')}>
          Feed
        </Button>
        <Button color="inherit" startIcon={<AddIcon />} onClick={() => navigate('/create')}>
          Create Post
        </Button>
        <Button color="inherit" onClick={() => navigate('/test')}>
          Test
        </Button>
        <Button color="inherit" onClick={() => navigate('/cliq')}>
          Cliq Bot
        </Button>
        <Button color="inherit" startIcon={<LogoutIcon />} onClick={() => { logout(); navigate('/'); }}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
}

function AppContent() {
  const { user } = useAuth();
  
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <Navigation />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/feed" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/feed" /> : <SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify" element={<PrivateRoute><VerifyEmail /></PrivateRoute>} />
        <Route path="/feed" element={<PrivateRoute><Feed /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><CreatePost /></PrivateRoute>} />
        <Route path="/test" element={<PrivateRoute><FirebaseTest /></PrivateRoute>} />
        <Route path="/cliq" element={<PrivateRoute><CliqBot /></PrivateRoute>} />
      </Routes>
      <ToastContainer 
        position="top-center" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Box>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </Router>
    </AuthProvider>
  );
}