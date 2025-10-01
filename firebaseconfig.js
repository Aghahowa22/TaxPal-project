// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_BgpD4m6UrUkBLUwCeiD8PG6RJrIlqT8",
  authDomain: "yukidashboard.firebaseapp.com",
  projectId: "yukidashboard",
  storageBucket: "yukidashboard.firebasestorage.app",
  messagingSenderId: "52402291048",
  appId: "1:52402291048:web:be6dfb81af80f64bc4d6dd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);


export default app;
