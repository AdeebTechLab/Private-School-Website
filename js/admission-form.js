
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("admissionForm");
    const message = document.getElementById("formMessage");

    if (!form || !message) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const admission = {
            studentName: document.getElementById("studentName").value.trim(),
            fatherName: document.getElementById("fatherName").value.trim(),
            studentClass: document.getElementById("classApplying").value,
            phone: document.getElementById("phoneNumber").value.trim(),
            address: document.getElementById("address").value.trim(),
            date: new Date().toLocaleDateString()
        };

        try {
            const admissions = JSON.parse(
                localStorage.getItem("admissionInquiries") || "[]"
            );

            admissions.push(admission);

            localStorage.setItem(
                "admissionInquiries",
                JSON.stringify(admissions)
            );

            message.textContent = "Application submitted successfully!";
            message.style.color = "green";

            form.reset();

        } catch (error) {

            console.error("Admission submission error:", error);

            message.textContent = "Unable to submit application. Please try again.";
            message.style.color = "red";

        }

    });

});
