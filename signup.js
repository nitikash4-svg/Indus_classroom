import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDVPIkS-je8OKL3jnQPyjGGtAcRc9yhoe0",
    authDomain: "college-login-system-5732c.firebaseapp.com",
    projectId: "college-login-system-5732c",
    storageBucket: "college-login-system-5732c.firebasestorage.app",
    messagingSenderId: "1007742880473",
    appId: "1:1007742880473:web:17b53e7e36a81265ec0cc8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let generatedOTP;

document.addEventListener("DOMContentLoaded", function () {
    const sendOtpBtn = document.getElementById("sendOtpBtn");
    const verifyOtpBtn = document.getElementById("verifyOtpBtn");
    const statusMsg = document.getElementById("statusMsg");
    
    const credentialsSection = document.getElementById("credentialsSection");
    const otpSection = document.getElementById("otpSection");
    const passwordSection = document.getElementById("passwordSection");

    function showMsg(text, isError = false, showLoginLink = false) {
        statusMsg.innerHTML = text;
        statusMsg.style.color = isError ? "#ff4d4d" : "#28a745";
        if (showLoginLink) statusMsg.innerHTML += ' <a href="index.html" style="color: white; font-weight: bold;">Login here</a>';
    }

    // Step 1: Account Check & Send OTP
    sendOtpBtn.addEventListener("click", async () => {
        const email = document.getElementById("email").value;
        if(!email) return showMsg("Please enter your email.", true);

        showMsg("Checking account...");
        try {
            // Check if user exists before sending OTP
            const methods = await fetchSignInMethodsForEmail(auth, email);
            if (methods.length > 0) {
                showMsg("Account already exists. Please", true, true);
                return;
            }

            generatedOTP = Math.floor(100000 + Math.random() * 900000);
            emailjs.init("mZJhRPYyJlFxcDqNE");
            await emailjs.send("service_jimzeso", "template_fxi2lk5", { 
                to_email: email, 
                otp_code: generatedOTP 
            });

            showMsg("OTP sent to your email!");
            credentialsSection.style.display = "none";
            otpSection.style.display = "block";
        } catch (err) {
            showMsg("Error checking account or sending OTP.", true);
        }
    });

    // Step 2: Verify OTP
    verifyOtpBtn.addEventListener("click", () => {
        const userOtp = document.getElementById("otpInput").value;
        if (userOtp == generatedOTP) {
            showMsg("OTP Verified! Set your password.");
            otpSection.style.display = "none";
            passwordSection.style.display = "block";
        } else {
            showMsg("Invalid OTP code.", true);
        }
    });

    // Step 3: Final Sign Up
    document.getElementById("signupForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("newPassword").value;
        const confirmPass = document.getElementById("confirmPassword").value;

        if (password !== confirmPass) return showMsg("Passwords do not match.", true);
        if (password.length < 6) return showMsg("Password must be at least 6 characters.", true);

        showMsg("Creating your account...");
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                email: email,
                college: document.getElementById("collegeName").value,
                studentId: document.getElementById("studentId").value,
                phone: document.getElementById("mobileNumber").value,
                uid: user.uid
            });

            showMsg("Account created! Redirecting...");
            setTimeout(() => window.location.replace("index.html"), 1500);
        } catch (error) {
            showMsg(error.message, true);
        }
    });
});