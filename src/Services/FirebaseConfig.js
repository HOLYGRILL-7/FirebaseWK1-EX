// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7fK5vqqbdzlNw9aKEoHPpab1vSVoNquQ",
  authDomain: "gen-30-36472.firebaseapp.com",
  projectId: "gen-30-36472",
  storageBucket: "gen-30-36472.firebasestorage.app",
  messagingSenderId: "834727053060",
  appId: "1:834727053060:web:9fb03120ee1926589bb251",
  measurementId: "G-91FFN733HQ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

//initialise firestore
const db = getFirestore(app);
export { db };
