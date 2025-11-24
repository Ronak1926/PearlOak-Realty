import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: 'pearloak-e67ea.firebaseapp.com',
  projectId: 'pearloak-e67ea',
  storageBucket: 'pearloak-e67ea.firebasestorage.app',
  messagingSenderId: '330776610835',
  appId: '1:330776610835:web:03ddd846bec92452f017e6',
  measurementId: 'G-HM2TMCJMB4',
}

export const app = initializeApp(firebaseConfig)
