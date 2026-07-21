import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuration from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyDFHyOyY9C9Lb4eWRd18vFn_GWfMEORatM",
  authDomain: "ai-studio-applet-webapp-22060.firebaseapp.com",
  projectId: "ai-studio-applet-webapp-22060",
  storageBucket: "ai-studio-applet-webapp-22060.firebasestorage.app",
  messagingSenderId: "311817329477",
  appId: "1:311817329477:web:4f8ac2b2916ea71f867c2c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Firestore with default database instance
export const db = getFirestore(app);

// Initialize Firebase Storage
export const storage = getStorage(app);

export default app;
