// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDm9CFr9AbTeaUE2CL7N6CK76nT5zrPreI",
  authDomain: "crud-app-c27c0.firebaseapp.com",
  projectId: "crud-app-c27c0",
  storageBucket: "crud-app-c27c0.firebasestorage.app",
  messagingSenderId: "817126303182",
  appId: "1:817126303182:web:a295f1dd047255cb33f79f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export { db }