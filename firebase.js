import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIRESi3e41B-jV-YCxGKg91u_adsvWLOg",
  authDomain: "ecomm-react-project1.firebaseapp.com",
  projectId: "ecomm-react-project1",
  storageBucket: "ecomm-react-project1.firebasestorage.app",
  messagingSenderId: "735155619509",
  appId: "1:735155619509:web:4b3fd18d9520b000ada0fc",
  measurementId: "G-6S37N24JKK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
