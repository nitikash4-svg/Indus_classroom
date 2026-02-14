// Import Firebase modules from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDVPIkS-je8OKL3jnQPyjGGtAcRc9yhoe0",
    authDomain: "college-login-system-5732c.firebaseapp.com",
    projectId: "college-login-system-5732c",
    storageBucket: "college-login-system-5732c.firebasestorage.app",
    messagingSenderId: "1007742880473",
    appId: "1:1007742880473:web:17b53e7e36a81265ec0cc8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Handle the Login Form Submission
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Get input values from the form
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const loginBtn = document.getElementById("loginBtn");
    const statusMsg = document.getElementById("statusMsg");

    // UI feedback during authentication
    loginBtn.innerText = "Authenticating...";
    statusMsg.innerText = "";

    // Firebase Sign-In Logic
    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            // Success: Notify student and redirect to the home dashboard
            statusMsg.style.color = "#28a745";
            statusMsg.innerText = "Success! Redirecting...";
            setTimeout(() => { window.location.replace("menu.html"); }, 1200);
        })
        .catch((error) => {
            // Error: Reset button and notify student of failure
            console.error("Login failed:", error.message);
            loginBtn.innerText = "Login to Dashboard";
            statusMsg.style.color = "#ff4d4d";
            statusMsg.innerText = "Invalid credentials. Please try again.";
        });
});