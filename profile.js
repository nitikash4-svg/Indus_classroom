import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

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

// Sidebar Toggle Logic for Profile Page
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle) {
    menuToggle.onclick = () => sidebar.classList.toggle('hidden');
}

onAuthStateChanged(auth, async (user) => {
    if (user) {
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            
            if (docSnap.exists()) {
                const data = docSnap.data();
                // Updates the page with the info you entered at signup
                document.getElementById('userName').innerText = user.email.split('@')[0];
                document.getElementById('userEmail').innerText = user.email;
                document.getElementById('displayId').innerText = data.studentId || "Not Set";
                document.getElementById('displayCollege').innerText = data.college || "Not Set";
                document.getElementById('displayPhone').innerText = data.phone || "Not Provided";
            }
        } catch (e) {
            console.error("Error fetching profile:", e);
        }
    } else {
        window.location.replace("index.html");
    }
});

// Logout Event
document.getElementById('logoutBtn').addEventListener('click', () => {
    signOut(auth).then(() => window.location.replace("index.html"));
});