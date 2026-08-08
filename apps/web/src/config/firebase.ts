import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Official HackMatrix 1.0 Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDez90o_MuKLAHBonbSPPI9WVkTarJ8au0",
  authDomain: "hackmatrix-4e616.firebaseapp.com",
  projectId: "hackmatrix-4e616",
  storageBucket: "hackmatrix-4e616.firebasestorage.app",
  messagingSenderId: "753111856035",
  appId: "1:753111856035:web:b9c34d945d182837b26016"
};

// Initialize Firebase App instance (singleton pattern)
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase Services
export const db = getFirestore(app);
export const auth = getAuth(app);

// Conditionally initialize Firebase Analytics for browser environments
export const analytics = typeof window !== 'undefined'
  ? isSupported().then((supported) => (supported ? getAnalytics(app) : null))
  : null;

if (import.meta.env.DEV) {
  console.log('🔥 [Firebase Connected]: Successfully initialized for project', firebaseConfig.projectId);
}
