// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import 
import { getAuth } from "firebase/auth";
//import firestore
import { getFirestore } from 'firebase/firestore';
//import
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDxJGCfr40hU9ZpOBp1337Vv8RJWvox9QM",
  authDomain: "wa-clone-7af6c.firebaseapp.com",
  projectId: "wa-clone-7af6c",
  storageBucket: "wa-clone-7af6c.firebasestorage.app",
  messagingSenderId: "53770215002",
  appId: "1:53770215002:web:468da8fd68e7f34fce0263"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore();
const storage = getStorage();

export { auth , db , storage }