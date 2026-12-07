
// =====================================
// MANAGE ADMISSIONS
// =====================================

const STORAGE_KEY = "admissionInquiries";

const admissionsTable = document.getElementById("admissionsTable");
const totalInquiries = document.getElementById("totalInquiries");

const viewModal = document.getElementById("viewModal");
const admissionDetails = document.getElementById("admissionDetails");
const closeModal = document.getElementById("closeModal");


// GET DATA
function getAdmissions() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}


// DISPLAY ADMISSIONS
function displayAdmissions() {

    const admissions = getAdmissions();

    admissionsTable.innerHTML = "";

    totalInquiries.textContent = `${admissions.length} Inquiries`;

    if (admissions.length === 0) {

        admissionsTable.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No admission inquiries found.
                </td>
            </tr>
        `;

        return;
    }

    admissions.forEach((admission, index) => {

        const row = document.createElement("tr");

        const values = [
            admission.studentName,
            admission.fatherName,
            admission.studentClass,
            admission.phone,
            admission.date
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value || "N/A";
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        actionCell.innerHTML = `
            <div class="action-buttons">
                <button class="view-btn" data-index="${index}">
                    <i class="fas fa-eye"></i> View
                </button>

                <button class="delete-btn" data-index="${index}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;

        row.appendChild(actionCell);
        admissionsTable.appendChild(row);

    });

}


// VIEW DETAILS
function viewAdmission(index) {

    const admissions = getAdmissions();
    const admission = admissions[index];

    if (!admission) return;

    admissionDetails.innerHTML = "";

    const details = [
        ["Student Name", admission.studentName],
        ["Father's Name", admission.fatherName],
        ["Class", admission.studentClass],
        ["Phone Number", admission.phone],
        ["Address", admission.address],
        ["Date", admission.date]
    ];

    details.forEach(([label, value]) => {

        const detail = document.createElement("div");
        detail.className = "modal-detail";

        const strong = document.createElement("strong");
        strong.textContent = label + ": ";

        const span = document.createElement("span");
        span.textContent = value || "Not provided";

        detail.append(strong, span);
        admissionDetails.appendChild(detail);

    });

    viewModal.classList.add("show");

}


// DELETE ADMISSION
function deleteAdmission(index) {

    if (!confirm("Are you sure you want to delete this inquiry?")) {
        return;
    }

    const admissions = getAdmissions();

    admissions.splice(index, 1);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(admissions));

    displayAdmissions();

}


// BUTTON EVENTS
admissionsTable.addEventListener("click", function (e) {

    const viewButton = e.target.closest(".view-btn");
    const deleteButton = e.target.closest(".delete-btn");

    if (viewButton) {
        viewAdmission(Number(viewButton.dataset.index));
    }

    if (deleteButton) {
        deleteAdmission(Number(deleteButton.dataset.index));
    }

});


// CLOSE MODAL
closeModal.addEventListener("click", function () {
    viewModal.classList.remove("show");
});

viewModal.addEventListener("click", function (e) {

    if (e.target === viewModal) {
        viewModal.classList.remove("show");
    }

});


// INITIAL LOAD
displayAdmissions();
