import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCDveZLnW25EzFvaWvFrifUFN5b2d0KKkE",
  authDomain: "user-authentication-c8d4e.firebaseapp.com",
  projectId: "user-authentication-c8d4e",
  storageBucket: "user-authentication-c8d4e.firebasestorage.app",
  messagingSenderId: "401369924579",
  appId: "1:401369924579:web:6bba0ddaa5f804a511d6d6",
  measurementId: "G-KLY379MWQY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);