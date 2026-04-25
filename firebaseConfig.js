// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDLNK0QpClFKDXL2Yj0_vEhYK7YPkQUdew",
    authDomain: "ecosense-78022.firebaseapp.com",
    projectId: "ecosense-78022",
    storageBucket: "ecosense-78022.firebasestorage.app",
    messagingSenderId: "572515784160",
    appId: "1:572515784160:web:7f22c9c9cd759fff9b4785",
    measurementId: "G-TSCPTFTRMV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export instances to use in Civilian_log.js
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Export Firestore helpers if you need them later
export { doc, getDoc };