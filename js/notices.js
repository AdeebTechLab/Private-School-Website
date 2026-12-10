
document.addEventListener("DOMContentLoaded", function () {

    // HTML Elements
    const noticeForm = document.getElementById("noticeForm");
    const noticeTitle = document.getElementById("noticeTitle");
    const noticeDate = document.getElementById("noticeDate");
    const noticeDescription = document.getElementById("noticeDescription");
    const noticeList = document.getElementById("noticesList");
    const noticeMessage = document.getElementById("noticeMessage");
    const totalNotices = document.getElementById("totalNotices");
    const submitBtn = document.getElementById("noticeSubmitBtn");
    const editNoticeId = document.getElementById("editNoticeId");

    // Check HTML Elements
    if (
        !noticeForm || !noticeTitle || !noticeDate ||
        !noticeDescription || !noticeList ||
        !noticeMessage || !totalNotices ||
        !submitBtn || !editNoticeId
    ) {
        console.error("Notice HTML elements missing!");
        return;
    }

    // Firebase
    const db = window.db;

    if (!db) {
        showMessage("Firebase connection failed!", "red");
        return;
    }

    const noticesRef = db.collection("schoolNotices");
    console.log("Reading collection:", noticesRef.path);

    let notices = [];

    // Show Message
    function showMessage(message, color = "green") {
        noticeMessage.textContent = message;
        noticeMessage.style.color = color;
        noticeMessage.style.fontWeight = "600";
        noticeMessage.style.display = "block";
        noticeMessage.style.marginTop = "12px";
    }

    // Reset Form
    function resetNoticeForm() {
        noticeForm.reset();
        editNoticeId.value = "";

        submitBtn.disabled = false;
        submitBtn.innerHTML =
            '<i class="fas fa-paper-plane"></i> Post Notice';
    }

    // Display Notices
    function displayNotices() {

        noticeList.innerHTML = "";

        totalNotices.textContent = notices.length + " Notices";

        if (notices.length === 0) {
            noticeList.innerHTML =
                '<div class="empty-notices">No notices published yet.</div>';
            return;
        }

        notices.forEach(function (notice) {

            const card = document.createElement("article");
            card.className = "notice-card";

            const content = document.createElement("div");
            content.className = "notice-card-content";

            const title = document.createElement("h3");
            title.textContent = notice.title || "";

            const date = document.createElement("p");
            date.className = "notice-card-date";
            date.textContent = notice.date || "";

            const description = document.createElement("p");
            description.className = "notice-card-description";
            description.textContent = notice.description || "";

            content.append(title, date, description);

            // Action Buttons
            const actions = document.createElement("div");
            actions.className = "notice-actions";

            // Edit Button
            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.className = "edit-notice-btn";
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.title = "Edit Notice";

            editBtn.addEventListener("click", function () {
                editNotice(notice.id);
            });

            // Delete Button
            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "delete-notice-btn";
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.title = "Delete Notice";

            deleteBtn.addEventListener("click", function () {
                deleteNotice(notice.id);
            });

            actions.append(editBtn, deleteBtn);
            card.append(content, actions);
            noticeList.appendChild(card);
        });
    }

    // Real-time Firestore Listener
    noticesRef.onSnapshot(
        function (snapshot) {

            console.log("Firestore documents:", snapshot.size);

            notices = snapshot.docs.map(function (doc) {
                return {
                    id: doc.id,
                    ...doc.data()
                };
            });

            notices.sort(function (a, b) {
                return (b.date || "").localeCompare(a.date || "");
            });

            displayNotices();

            console.log("Notices updated:", notices.length);
        },
        function (error) {

            console.error("Notice loading error:", error);

            showMessage(
                "Unable to load notices: " + error.message,
                "red"
            );
        }
    );

    // Add / Update Notice
    noticeForm.addEventListener("submit", async function (e) {
        console.log("NEW NOTICE HANDLER RUNNING");

        e.preventDefault();

        const title = noticeTitle.value.trim();
        const date = noticeDate.value;
        const description = noticeDescription.value.trim();

        if (!title || !date || !description) {
            showMessage("Please fill in all fields.", "red");
            return;
        }

        const isEditing = Boolean(editNoticeId.value);
        console.log("SAVE STARTED");

        const noticeData = {
            title: title,
            date: date,
            description: description
        };

        // Disable Button
        submitBtn.disabled = true;
        submitBtn.textContent = isEditing
            ? "Updating..."
            : "Posting...";

        try {

            // Save to Firestore
            if (isEditing) {

                await noticesRef
                    .doc(editNoticeId.value)
                    .update(noticeData);

            } else {

console.log("BEFORE FIRESTORE ADD");

const result = await noticesRef.add(noticeData);

console.log("AFTER FIRESTORE ADD", result.id);
            }

            console.log("NOTICE SAVE COMPLETED");
            console.log("FORM BEFORE RESET:", noticeTitle.value);

noticeForm.reset();

console.log("FORM AFTER RESET:", noticeTitle.value);

submitBtn.disabled = false;
submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Notice';

            // Clear Form
            noticeForm.reset();
            editNoticeId.value = "";

            // Restore Button
            submitBtn.disabled = false;
            submitBtn.innerHTML =
                '<i class="fas fa-paper-plane"></i> Post Notice';

            // Success Message
            showMessage(
                isEditing
                    ? "Notice updated successfully!"
                    : "Notice posted successfully!",
                "green"
            );

        } catch (error) {

            console.error("SAVE FAILED:", error);

            showMessage(
                "Notice not saved: " + error.message,
                "red"
            );

            submitBtn.disabled = false;

            submitBtn.innerHTML = isEditing
                ? '<i class="fas fa-save"></i> Update Notice'
                : '<i class="fas fa-paper-plane"></i> Post Notice';
        }

    });

    // Edit Notice
    function editNotice(id) {

        const notice = notices.find(function (item) {
            return item.id === id;
        });

        if (!notice) return;

        noticeTitle.value = notice.title || "";
        noticeDate.value = notice.date || "";
        noticeDescription.value = notice.description || "";

        editNoticeId.value = notice.id;

        submitBtn.disabled = false;
        submitBtn.innerHTML =
            '<i class="fas fa-save"></i> Update Notice';

        showMessage("Editing selected notice.", "#B8872D");

        noticeForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Delete Notice
    async function deleteNotice(id) {

        if (!confirm("Are you sure you want to delete this notice?")) {
            return;
        }

        try {

            await noticesRef.doc(id).delete();

            if (editNoticeId.value === id) {
                noticeForm.reset();
                editNoticeId.value = "";

                submitBtn.disabled = false;
                submitBtn.innerHTML =
                    '<i class="fas fa-paper-plane"></i> Post Notice';
            }

            showMessage(
                "Notice deleted successfully!",
                "green"
            );

        } catch (error) {

            console.error("Delete error:", error);

            showMessage(
                "Unable to delete notice: " + error.message,
                "red"
            );
        }
    }

});
