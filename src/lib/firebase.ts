// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: Replace this with your own Firebase project configuration.
const firebaseConfig = {
  "projectId": "alexander-the-greats-coffee",
  "appId": "1:930974260788:web:0a3cec0745bde1a9cfb461",
  "storageBucket": "alexander-the-greats-coffee.appspot.com",
  "apiKey": "AIzaSyC8LJv6D2Bn7KhWkzJJu-MspfpQFEgoxSI",
  "authDomain": "alexander-the-greats-coffee.firebaseapp.com",
  "messagingSenderId": "930974260788"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
