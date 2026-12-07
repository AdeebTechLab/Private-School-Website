// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBmpmlO0ZDRVPIUgLOdAnpLRQNY2Y_LWa8",
    authDomain: "westbridge-school.firebaseapp.com",
    projectId: "westbridge-school",
    storageBucket: "westbridge-school.firebasestorage.app",
    messagingSenderId: "528947600647",
    appId: "1:528947600647:web:d25b3d0f8e728b32a739a2",
    measurementId: "G-ZSGM2YS6R7"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Authentication
window.adminAuth = firebase.auth();