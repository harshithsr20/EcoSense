// Civilian_log.js
import { auth, googleProvider } from './firebaseConfig.js';
import { signInWithPopup } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Select the Google Button by its ID
const googleBtn = document.getElementById('google-login-btn');

if (googleBtn) {
    googleBtn.addEventListener('click', async () => {
        try {
            // Force Google to show the account picker
            googleProvider.setCustomParameters({
                prompt: 'select_account'
            });

            // Trigger the Popup
            const result = await signInWithPopup(auth, googleProvider);

            // The signed-in user info
            const user = result.user;
            console.log("Success! Welcome:", user.displayName);

            // FIX: Use a relative path. 
            // If the file is in the same folder, './' ensures it stays in the current directory.
            window.location.assign("./citizen-dashboard.html");

        } catch (error) {
            const errorCode = error.code;
            const errorMessage = error.message;

            console.error("Auth Error Code:", errorCode);

            if (errorCode === 'auth/popup-closed-by-user') {
                alert("Login cancelled. Please keep the popup open to sign in.");
            } else if (errorCode === 'auth/cancelled-popup-request') {
                console.log("Multiple popups opened. Ignoring extra requests.");
            } else {
                alert("Authentication failed: " + errorMessage);
            }
        }
    });
}