// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIRBASE_API_KEY,
  authDomain: "next-estate-b08a0.firebaseapp.com",
  projectId: "next-estate-b08a0",
  storageBucket: "next-estate-b08a0.firebasestorage.app",
  messagingSenderId: "1019606293494",
  appId: "1:1019606293494:web:d3c76eb3b725762d5985d7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);