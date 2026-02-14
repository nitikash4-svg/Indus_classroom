import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase Config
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

// Slide to hide logic
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('hidden');
});

onAuthStateChanged(auth, async (user) => {
    if (user) {
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                document.getElementById('navStudentId').innerText = docSnap.data().studentId;
            }
        } catch (e) { console.error(e); }
    } else { window.location.replace("index.html"); }
});