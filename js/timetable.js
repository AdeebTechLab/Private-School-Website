
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("timetableForm");
    const table = document.getElementById("timetableTable");
    const saveBtn = document.getElementById("saveScheduleBtn");

    let editingId = null;

    function safe(value) {
        return String(value || "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    adminAuth.onAuthStateChanged(function (user) {

        if (!user) return;

        // LOAD TIMETABLE
        db.collection("classTimetable")
            .onSnapshot(function (snapshot) {

                if (snapshot.empty) {
                    table.innerHTML = `
                        <tr>
                            <td colspan="6">No schedules added yet.</td>
                        </tr>`;
                    return;
                }

                const schedules = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                const days = [
                    "Monday", "Tuesday", "Wednesday",
                    "Thursday", "Friday", "Saturday"
                ];

                schedules.sort((a, b) => {
                    const dayDifference = days.indexOf(a.day) - days.indexOf(b.day);
                    return dayDifference || (a.startTime || "").localeCompare(b.startTime || "");
                });

                table.innerHTML = schedules.map(item => `
                    <tr>
                        <td>Class ${safe(item.classLevel)}</td>
                        <td>${safe(item.day)}</td>
                        <td>${safe(item.subject)}</td>
                        <td>${safe(item.teacher)}</td>
                        <td>${safe(item.startTime)} - ${safe(item.endTime)}</td>
                        <td>
                            <button class="edit-btn" data-id="${safe(item.id)}">
                                Edit
                            </button>
                            <button class="delete-btn" data-id="${safe(item.id)}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `).join("");

            }, function (error) {
                console.error("Timetable loading error:", error);
            });

    });

    // ADD / UPDATE SCHEDULE
    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const startTime = document.getElementById("startTime").value;
        const endTime = document.getElementById("endTime").value;

        if (endTime <= startTime) {
            alert("End time must be later than start time.");
            return;
        }

        const schedule = {
            classLevel: document.getElementById("classLevel").value,
            day: document.getElementById("day").value,
            subject: document.getElementById("subject").value.trim(),
            teacher: document.getElementById("teacher").value.trim(),
            startTime: startTime,
            endTime: endTime,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        try {
            saveBtn.disabled = true;
            saveBtn.textContent = "Saving...";

            if (editingId) {
                await db.collection("classTimetable")
                    .doc(editingId)
                    .update(schedule);
            } else {
                schedule.createdAt = firebase.firestore.FieldValue.serverTimestamp();

                await db.collection("classTimetable").add(schedule);
            }

            form.reset();
            editingId = null;
            saveBtn.textContent = "Save Schedule";

            alert("Schedule saved successfully!");

        } catch (error) {
            console.error("Schedule save error:", error);
            alert("Unable to save schedule. Check Firebase rules.");
        } finally {
            saveBtn.disabled = false;
        }

    });

    // EDIT / DELETE
    table.addEventListener("click", async function (e) {

        const id = e.target.dataset.id;

        if (!id) return;

        const docRef = db.collection("classTimetable").doc(id);

        if (e.target.classList.contains("edit-btn")) {

            try {
                const doc = await docRef.get();

                if (!doc.exists) return;

                const item = doc.data();

                document.getElementById("classLevel").value = item.classLevel;
                document.getElementById("day").value = item.day;
                document.getElementById("subject").value = item.subject;
                document.getElementById("teacher").value = item.teacher;
                document.getElementById("startTime").value = item.startTime;
                document.getElementById("endTime").value = item.endTime;

                editingId = id;
                saveBtn.textContent = "Update Schedule";

                form.scrollIntoView({ behavior: "smooth" });

            } catch (error) {
                console.error(error);
                alert("Unable to edit schedule.");
            }
        }

        if (e.target.classList.contains("delete-btn")) {

            if (!confirm("Are you sure you want to delete this schedule?")) {
                return;
            }

            try {
                await docRef.delete();
                alert("Schedule deleted successfully!");
            } catch (error) {
                console.error(error);
                alert("Unable to delete schedule.");
            }
        }

    });

});
