import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase config...

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => sidebar.classList.toggle('hidden'));

onAuthStateChanged(auth, async (user) => {
    if (user) {
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            
            // Logic to clear "Authenticating..." and show the content
            const welcomeText = document.getElementById('welcomeText');
            const subText = document.getElementById('subText');
            
            if (docSnap.exists()) {
                const userData = docSnap.data();
                welcomeText.innerText = `Welcome, ${user.email.split('@')[0]}!`;
                subText.innerText = `Dashboard at ${userData.college}`;
                document.getElementById('navStudentId').innerText = userData.studentId;
            } else {
                welcomeText.innerText = "Welcome Back!";
                subText.innerText = "Student record not found.";
            }
        } catch (e) { 
            console.error(e);
            document.getElementById('welcomeText').innerText = "Session Error";
        }
    } else { window.location.replace("index.html"); }
});