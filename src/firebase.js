// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKHkSQof1T9ODNfPurLa0vUovC9JwVKi4",
  authDomain: "realtor-clone-react-f3b12.firebaseapp.com",
  projectId: "realtor-clone-react-f3b12",
  storageBucket: "realtor-clone-react-f3b12.firebasestorage.app",
  messagingSenderId: "796953556223",
  appId: "1:796953556223:web:3a0326d8f418e17e7548ca"
};

// Initialize Firebase
initializeApp(firebaseConfig);
export const db=getFirestore();