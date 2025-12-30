// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkVuKEU7i5h-VXamkLfJgyQLdP3foylKw",
  authDomain: "pawmesite.firebaseapp.com",
  projectId: "pawmesite",
  storageBucket: "pawmesite.appspot.com",
  messagingSenderId: "255649542476",
  appId: "1:255649542476:web:9a1758acfc97e9bba9dfe9",
  measurementId: "G-3PXVHFPM5W"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
