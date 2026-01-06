import { initializeApp, getApp, getApps } from 'firebase/app';
// @ts-ignore: Types might not resolve correctly in all environments
import { initializeAuth, getReactNativePersistence, getAuth, Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};

export const DEMO_MODE = !firebaseConfig.apiKey || firebaseConfig.apiKey === 'your_api_key';

if (DEMO_MODE) {
  console.warn("⚠️ Running in DEMO MODE (No Firebase Config Found)");
}

let app;
let auth: Auth;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    
    if (typeof getReactNativePersistence === 'function') {
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
      });
    } else {
      console.warn("⚠️ getReactNativePersistence not found, falling back to standard getAuth");
      auth = getAuth(app);
    }
  } else {
    app = getApp();
    auth = getAuth(app);
  }
} catch (error) {
  console.error("❌ Firebase Initialization Error:", error);
  // Prevent crash by re-throwing or handling gracefully?
  // If firebase fails, the app is likely useless, but we don't want a white screen crash if possible.
  // We'll rely on the error boundary in the UI.
  throw error;
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);
