import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBhAGAT0HxJKiYX6lM6giW5NnI_ciduAcI",
  authDomain: "gavel-tsp.firebaseapp.com",
  projectId: "gavel-tsp",
  storageBucket: "gavel-tsp.firebasestorage.app",
  messagingSenderId: "571487002823",
  appId: "1:571487002823:web:00469476bc197bcb971ee2",
  measurementId: "G-2TZJBGJG4J"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const database = getDatabase(app);