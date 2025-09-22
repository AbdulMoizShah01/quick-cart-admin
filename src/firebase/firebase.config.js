import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore"; // ✅ Add this for Firestore

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDi-BW8w4U2ZLSiDJpSBv8eABdC2C4ilUE",
    authDomain: "quick-cart-19fe2.firebaseapp.com",
    projectId: "quick-cart-19fe2",
    storageBucket: "quick-cart-19fe2.firebasestorage.app",
    messagingSenderId: "635066166648",
    appId: "1:635066166648:web:72079d8392f071db8aec8d"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth(app);
const firestore = firebase.firestore(app); // ✅ Correct way for compat

const firebaseSDK = { app, auth, firestore };

export default firebaseSDK;
