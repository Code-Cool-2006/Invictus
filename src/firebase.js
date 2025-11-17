// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7YgH7Vu9nIElsuu6ck8tc8RofQASm8mA",
  authDomain: "invictus-15b4c.firebaseapp.com",
  projectId: "invictus-15b4c",
  storageBucket: "invictus-15b4c.firebasestorage.app",
  messagingSenderId: "905760009038",
  appId: "1:905760009038:web:7c26eec6c10a54f8440c1f",
  measurementId: "G-HQPBY2HDK8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
