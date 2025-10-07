// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "pearloak-e67ea.firebaseapp.com",
  projectId: "pearloak-e67ea",
  storageBucket: "pearloak-e67ea.firebasestorage.app",
  messagingSenderId: "330776610835",
  appId: "1:330776610835:web:03ddd846bec92452f017e6",
  measurementId: "G-HM2TMCJMB4"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
