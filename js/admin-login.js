
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("adminLoginForm");
    const emailInput = document.getElementById("adminEmail");
    const passwordInput = document.getElementById("adminPassword");
    const loginMessage = document.getElementById("loginMessage");
    const togglePassword = document.getElementById("togglePassword");

    // Show / Hide Password
    togglePassword.addEventListener("click", function () {

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        togglePassword.classList.toggle("fa-eye");
        togglePassword.classList.toggle("fa-eye-slash");

    });

    // Firebase Login
    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        loginMessage.textContent = "Logging in...";
        loginMessage.style.color = "#102D59";

        try {

            await adminAuth.signInWithEmailAndPassword(email, password);

            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "green";

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error("Login error:", error);

            loginMessage.textContent =
                "Invalid email or password. Please try again.";

            loginMessage.style.color = "red";

        }

    });

});
