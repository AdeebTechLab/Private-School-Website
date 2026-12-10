
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("lessonForm");
    const table = document.getElementById("lessonsTable");
    const message = document.getElementById("lessonMessage");
    const saveBtn = document.getElementById("saveLessonBtn");
    const cancelBtn = document.getElementById("cancelEditBtn");

    const fields = {
        title: document.getElementById("lessonTitle"),
        classLevel: document.getElementById("classLevel"),
        subject: document.getElementById("subject"),
        teacher: document.getElementById("teacher"),
        duration: document.getElementById("duration"),
        recordedAt: document.getElementById("recordedAt"),
        videoUrl: document.getElementById("videoUrl"),
        thumbnailUrl: document.getElementById("thumbnailUrl"),
        description: document.getElementById("description"),
        published: document.getElementById("published")
    };

    let lessons = [];

    function showMessage(text, success = true) {
        message.textContent = text;
        message.style.color = success ? "green" : "red";
    }

    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function getYouTubeId(url) {
        try {
            const parsed = new URL(url);
            let id = "";

            if (parsed.hostname.includes("youtu.be")) {
                id = parsed.pathname.split("/")[1];
            } else if (parsed.hostname.includes("youtube.com")) {
                id = parsed.searchParams.get("v") || "";
                if (!id) {
                    const parts = parsed.pathname.split("/");
                    if (["embed", "shorts"].includes(parts[1])) {
                        id = parts[2] || "";
                    }
                }
            }

            return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
        } catch {
            return null;
        }
    }

    function resetForm() {
        form.reset();
        document.getElementById("lessonId").value = "";
        document.getElementById("formHeading").textContent = "Add New Lesson";
        saveBtn.innerHTML = '<i class="fas fa-plus"></i> Save Lesson';
        cancelBtn.style.display = "none";
        fields.published.checked = true;
    }

    function renderLessons() {
        document.getElementById("lessonCount").textContent =
            `${lessons.length} Lessons`;

        if (!lessons.length) {
            table.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-row">
                        No recorded lessons found.
                    </td>
                </tr>`;
            return;
        }

        table.innerHTML = lessons.map(lesson => `
            <tr>
                <td>${escapeHTML(lesson.title)}</td>
                <td>${escapeHTML(lesson.classLevel)}</td>
                <td>${escapeHTML(lesson.subject)}</td>
                <td>${escapeHTML(lesson.teacher)}</td>
                <td>
                    <span>${lesson.published ? "Published" : "Draft"}</span>
                </td>
                <td>
                    <button type="button" class="edit-lesson" data-id="${escapeHTML(lesson.id)}">
                        Edit
                    </button>
                    <button type="button" class="toggle-lesson" data-id="${escapeHTML(lesson.id)}">
                        ${lesson.published ? "Unpublish" : "Publish"}
                    </button>
                    <button type="button" class="delete-lesson" data-id="${escapeHTML(lesson.id)}">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("");
    }

    function loadLessons() {
        db.collection("recordedLessons")
            .orderBy("recordedAt", "desc")
            .onSnapshot(snapshot => {
                lessons = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                renderLessons();
            }, error => {
                console.error("Lessons loading error:", error);
                showMessage("Unable to load lessons. Check Firestore permissions.", false);
                table.innerHTML = `
                    <tr><td colspan="6">Unable to load lessons.</td></tr>`;
            });
    }

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const user = adminAuth.currentUser;

        if (!user) {
            showMessage("Please log in again.", false);
            return;
        }

        const videoId = getYouTubeId(fields.videoUrl.value.trim());

        if (!videoId) {
            showMessage("Please enter a valid YouTube video link.", false);
            return;
        }

        const lessonData = {
            title: fields.title.value.trim(),
            classLevel: fields.classLevel.value,
            subject: fields.subject.value,
            teacher: fields.teacher.value.trim(),
            duration: fields.duration.value.trim(),
            recordedAt: fields.recordedAt.value
                ? firebase.firestore.Timestamp.fromDate(
                    new Date(fields.recordedAt.value + "T12:00:00")
                )
                : firebase.firestore.FieldValue.serverTimestamp(),
            videoUrl: fields.videoUrl.value.trim(),
            thumbnailUrl: fields.thumbnailUrl.value.trim(),
            description: fields.description.value.trim(),
            published: fields.published.checked,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        const editingId = document.getElementById("lessonId").value;

        saveBtn.disabled = true;
        saveBtn.textContent = "Saving...";

        try {
            if (editingId) {
                await db.collection("recordedLessons")
                    .doc(editingId)
                    .update(lessonData);

                showMessage("Lesson updated successfully!");
            } else {
                lessonData.createdAt = firebase.firestore.FieldValue.serverTimestamp();

                await db.collection("recordedLessons").add(lessonData);

                showMessage("Lesson added successfully!");
            }

            resetForm();

        } catch (error) {
            console.error("Save lesson error:", error);
            showMessage("Unable to save lesson: " + error.message, false);
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<i class="fas fa-plus"></i> Save Lesson';
        }
    });

    table.addEventListener("click", async function (e) {
        const button = e.target.closest("button");
        if (!button) return;

        const id = button.dataset.id;
        const lesson = lessons.find(item => item.id === id);

        if (!lesson) return;

        if (button.classList.contains("edit-lesson")) {
            document.getElementById("lessonId").value = id;

            fields.title.value = lesson.title || "";
            fields.classLevel.value = lesson.classLevel || "";
            fields.subject.value = lesson.subject || "";
            fields.teacher.value = lesson.teacher || "";
            fields.duration.value = lesson.duration || "";
            fields.videoUrl.value = lesson.videoUrl || "";
            fields.thumbnailUrl.value = lesson.thumbnailUrl || "";
            fields.description.value = lesson.description || "";
            fields.published.checked = lesson.published === true;

            if (lesson.recordedAt && lesson.recordedAt.toDate) {
                fields.recordedAt.value =
                    lesson.recordedAt.toDate().toISOString().slice(0, 10);
            } else {
                fields.recordedAt.value = "";
            }

            document.getElementById("formHeading").textContent = "Edit Lesson";
            saveBtn.innerHTML = '<i class="fas fa-save"></i> Update Lesson';
            cancelBtn.style.display = "inline-block";

            form.scrollIntoView({ behavior: "smooth" });
        }

        if (button.classList.contains("toggle-lesson")) {
            button.disabled = true;

            try {
                await db.collection("recordedLessons")
                    .doc(id)
                    .update({
                        published: !lesson.published,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    });

                showMessage(lesson.published
                    ? "Lesson unpublished successfully!"
                    : "Lesson published successfully!");

            } catch (error) {
                console.error(error);
                showMessage("Unable to update lesson status.", false);
            } finally {
                button.disabled = false;
            }
        }

        if (button.classList.contains("delete-lesson")) {
            if (!confirm("Are you sure you want to delete this lesson?")) return;

            button.disabled = true;

            try {
                await db.collection("recordedLessons").doc(id).delete();
                showMessage("Lesson deleted successfully!");

            } catch (error) {
                console.error(error);
                showMessage("Unable to delete lesson.", false);
            } finally {
                button.disabled = false;
            }
        }
    });

    cancelBtn.addEventListener("click", function () {
        resetForm();
        showMessage("");
    });

    loadLessons();

});
