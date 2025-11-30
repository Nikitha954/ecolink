// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDK6In5SzByCxE20HnwBUwCk0hlSgqaWmY",
  authDomain: "ecolink-a692c.firebaseapp.com",
  projectId: "ecolink-a692c",
  storageBucket: "ecolink-a692c.appspot.com",
  messagingSenderId: "25624147931",
  appId: "1:25624147931:web:77c36121adaa45ff1ed9fe",
  measurementId: "G-WHFX5SZ8VD"
};

// Initialize Firebase
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// If running locally with emulator flag, connect SDKs to emulators
const useEmulator = import.meta.env.VITE_USE_FIREBASE_EMULATOR === '1' || import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true' || (typeof window !== 'undefined' && window.location.hostname === 'localhost');

if (useEmulator) {
  // Check if emulators are actually running before connecting
  const checkEmulator = async (port) => {
    try {
      const response = await fetch(`http://localhost:${port}`);
      return response.ok || response.status === 400; // 400 is expected from emulator
    } catch {
      return false;
    }
  };
  
  // Only connect if emulators are running
  checkEmulator(9099).then(authRunning => {
    if (authRunning) {
      try {
        connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
        console.log('Connected to Auth emulator');
      } catch (err) {
        console.warn('Auth emulator connection failed:', err);
      }
    }
  });
  
  checkEmulator(8082).then(firestoreRunning => {
    if (firestoreRunning) {
      try {
        connectFirestoreEmulator(db, 'localhost', 8082);
        console.log('Connected to Firestore emulator');
      } catch (err) {
        console.warn('Firestore emulator connection failed:', err);
      }
    }
  });
  
  checkEmulator(9199).then(storageRunning => {
    if (storageRunning) {
      try {
        connectStorageEmulator(storage, 'localhost', 9199);
        console.log('Connected to Storage emulator');
      } catch (err) {
        console.warn('Storage emulator connection failed:', err);
      }
    }
  });
}

// Debug Firebase initialization
console.log('Firebase initialized:', {
  app: !!app,
  auth: !!auth,
  db: !!db,
  storage: !!storage
});