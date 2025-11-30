import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Home from './components/Home';
import CreatePost from './components/CreatePost';
import Community from './components/Community';
import CreateCommunity from './components/CreateCommunity';
import Tasks from './components/Tasks';
import { useAuth } from './contexts/AuthContext';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to='/' />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/home' element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path='/create-post' element={<PrivateRoute><CreatePost /></PrivateRoute>} />
      <Route path='/community' element={<PrivateRoute><Community /></PrivateRoute>} />
      <Route path='/create-community' element={<PrivateRoute><CreateCommunity /></PrivateRoute>} />
      <Route path='/tasks' element={<PrivateRoute><Tasks /></PrivateRoute>} />
    </Routes>
  );
} 