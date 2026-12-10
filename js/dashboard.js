
document.addEventListener("DOMContentLoaded", function () {

    // Check Firebase availability
    if (typeof firebase === "undefined" || !window.db || !window.adminAuth) {
        console.error("Firebase is not initialized correctly.");
        return;
    }

    const countElement = document.getElementById("recordedLessonCount");
    const table = document.getElementById("recentLessonsTable");

    // Safe text output
    function safe(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    // Wait until admin authentication is ready
    adminAuth.onAuthStateChanged(function (user) {

        if (!user) {
            console.log("Admin is not logged in.");
            return;
        }

        // Load all recorded lessons
        db.collection("recordedLessons")
            .onSnapshot(function (snapshot) {

                // Total lessons count
                if (countElement) {
                    countElement.textContent = snapshot.size;
                }

                if (!table) return;

                // No lessons available
                if (snapshot.empty) {
                    table.innerHTML = `
                        <tr>
                            <td colspan="5" class="empty-row">
                                No recorded lessons available yet.
                            </td>
                        </tr>
                    `;
                    return;
                }

                // Sort lessons by recorded date
                const lessons = snapshot.docs.sort(function (a, b) {

                    const dateA = a.data().recordedAt?.toDate
                        ? a.data().recordedAt.toDate().getTime()
                        : 0;

                    const dateB = b.data().recordedAt?.toDate
                        ? b.data().recordedAt.toDate().getTime()
                        : 0;

                    return dateB - dateA;
                });

                // Show latest 5 lessons
                table.innerHTML = lessons.slice(0, 5).map(function (doc) {

                    const lesson = doc.data();

                    return `
                        <tr>
                            <td>${safe(lesson.title)}</td>
                            <td>${safe(lesson.classLevel)}</td>
                            <td>${safe(lesson.subject)}</td>
                            <td>${safe(lesson.teacher)}</td>
                            <td>
                                <span class="status-badge">
                                    ${lesson.published === true ? "Published" : "Draft"}
                                </span>
                            </td>
                        </tr>
                    `;

                }).join("");

            }, function (error) {

                console.error("Dashboard lessons error:", error);

                if (table) {
                    table.innerHTML = `
                        <tr>
                            <td colspan="5" class="empty-row">
                                Unable to load recorded lessons.
                            </td>
                        </tr>
                    `;
                }

            });

    });

});
