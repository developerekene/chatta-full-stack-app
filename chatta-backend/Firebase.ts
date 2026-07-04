// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyClj3ds_ihla894SZWcJYGdAzj9QzqTB1Q",
  authDomain: "chatta-7cf3b.firebaseapp.com",
  projectId: "chatta-7cf3b",
  storageBucket: "chatta-7cf3b.firebasestorage.app",
  messagingSenderId: "742381393101",
  appId: "1:742381393101:web:43f65820b095dca61e4584",
  measurementId: "G-D75STHRZL2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);