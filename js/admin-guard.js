adminAuth.onAuthStateChanged(function (user) {

    if (!user) {
        window.location.replace("login.html");
    }

});

// LOGOUT
document.addEventListener("DOMContentLoaded", function () {

    const logoutButtons = document.querySelectorAll(".logout-btn");

    logoutButtons.forEach(button => {

        button.addEventListener("click", async function (e) {

            e.preventDefault();

            try {
                await adminAuth.signOut();
                window.location.replace("login.html");

            } catch (error) {
                console.error("Logout error:", error);
                alert("Unable to logout. Please try again.");
            }

        });

    });

});