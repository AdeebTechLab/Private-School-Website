
document.addEventListener("DOMContentLoaded", function () {

    const admissionsTable = document.getElementById("admissionsTable");
    const totalInquiries = document.getElementById("totalInquiries");

    if (!admissionsTable) {
        console.error("Admissions table not found!");
        return;
    }

    function displayAdmissions() {

        const admissions =
            JSON.parse(localStorage.getItem("admissionInquiries")) || [];

        admissionsTable.innerHTML = "";

        if (totalInquiries) {
            totalInquiries.textContent = admissions.length;
        }

        if (admissions.length === 0) {
            admissionsTable.innerHTML = `
                <tr>
                    <td colspan="7">No admissions found.</td>
                </tr>
            `;
            return;
        }

        admissions.forEach((admission, index) => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${admission.studentName}</td>
                <td>${admission.fatherName}</td>
                <td>${admission.studentClass}</td>
                <td>${admission.phone}</td>
                <td>${admission.date}</td>
                <td>
                    <button onclick="deleteAdmission(${index})">
                        Delete
                    </button>
                </td>
            `;

            admissionsTable.appendChild(row);
        });
    }

    window.deleteAdmission = function (index) {

        const admissions =
            JSON.parse(localStorage.getItem("admissionInquiries")) || [];

        admissions.splice(index, 1);

        localStorage.setItem(
            "admissionInquiries",
            JSON.stringify(admissions)
        );

        displayAdmissions();
    };

    displayAdmissions();

});
