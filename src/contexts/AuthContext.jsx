import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { sendPasswordResetEmail, sendEmailVerification } from 'firebase/auth';

const AuthContext = createContext();

const randomProfilePhoto = () => {
  const gender = Math.random() > 0.5 ? 'men' : 'women';
  const id = Math.floor(Math.random() * 80) + 1;
  return `https://randomuser.me/api/portraits/${gender}/${id}.jpg`;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          name: fbUser.displayName || fbUser.email,
          email: fbUser.email,
          photoURL: fbUser.photoURL || null
        });
      } else {
        setUser(null);
      }
      setInitializing(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const fbUser = credential.user;
      setUser({
        uid: fbUser.uid,
        name: fbUser.displayName || fbUser.email,
        email: fbUser.email,
        photoURL: fbUser.photoURL || null
      });
      return true;
    } catch (err) {
      console.error('Firebase login error:', err);
      return false;
    }
  };

  const signup = async (name, email, password) => {
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const fbUser = credential.user;
      // set displayName and a random photo for demo
      try {
        await updateProfile(fbUser, { displayName: name, photoURL: randomProfilePhoto() });
      } catch (pErr) {
        console.warn('updateProfile failed:', pErr);
      }
      // send verification email for the new user
      try {
        await sendEmailVerification(fbUser);
      } catch (vErr) {
        console.warn('sendEmailVerification failed:', vErr);
      }
      setUser({
        uid: fbUser.uid,
        name: name,
        email: fbUser.email,
        photoURL: fbUser.photoURL || null,
        emailVerified: fbUser.emailVerified || false
      });
      return { uid: fbUser.uid, email: fbUser.email };
    } catch (err) {
      console.error('Firebase signup error:', err);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      console.error('Password reset error:', err);
      throw err;
    }
  };

  const resendVerification = async () => {
    try {
      const current = auth.currentUser;
      if (!current) throw new Error('No authenticated user');
      await sendEmailVerification(current);
      return true;
    } catch (err) {
      console.error('Resend verification error:', err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, initializing, resetPassword, resendVerification }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}