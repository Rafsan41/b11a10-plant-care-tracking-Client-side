// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlWZ2-juRPU__U0ZSYaZFyTm0s1m7bLWk",
  authDomain: "leafgoindoorplant.firebaseapp.com",
  projectId: "leafgoindoorplant",
  storageBucket: "leafgoindoorplant.firebasestorage.app",
  messagingSenderId: "1052272634000",
  appId: "1:1052272634000:web:db0554096c2ed9caef9015",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
