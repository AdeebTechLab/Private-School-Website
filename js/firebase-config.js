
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

    // Initialize Firestore Database
    window.db = firebase.firestore();

    // Enable Offline Persistence
    window.db.enablePersistence({
        synchronizeTabs: true
    })
    .then(function () {
        console.log("Firestore offline persistence enabled!");
    })
    .catch(function (error) {

        if (error.code === "failed-precondition") {
            console.warn("Persistence unavailable: multiple tabs are open.");
        }
        else if (error.code === "unimplemented") {
            console.warn("This browser does not support persistence.");
        }
        else {
            console.error("Persistence error:", error);
        }

    });
