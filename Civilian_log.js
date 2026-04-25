import { auth, googleProvider } from './firebase-config.js';
import { signInWithPopup } from "https://www.gstatic.com/firebasejs/10.x.x/firebase-auth.js";

const googleBtn = document.getElementById('google-login-btn');

googleBtn.addEventListener('click', () => {
    signInWithPopup(auth, googleProvider)
        .then((result) => {
            // This gives you a Google Access Token. You can use it to access the Google API.
            const user = result.user;

            console.log("Authenticated Citizen:", user.displayName);

            // Redirect to your citizen dashboard
            window.location.href = "citizen-dashboard.html";
        })
        .catch((error) => {
            console.error("Authentication failed:", error.message);
            alert("Could not sign in with Google. Please try again.");
        });
});