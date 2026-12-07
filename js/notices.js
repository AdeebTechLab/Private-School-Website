
document.addEventListener("DOMContentLoaded", function () {

    const noticeForm = document.getElementById("noticeForm");
    const noticeTitle = document.getElementById("noticeTitle");
    const noticeDate = document.getElementById("noticeDate");
    const noticeDescription = document.getElementById("noticeDescription");
    const noticeList = document.getElementById("noticesList");
    const noticeMessage = document.getElementById("noticeMessage");
    const totalNotices = document.getElementById("totalNotices");
    const submitBtn = document.getElementById("noticeSubmitBtn");
    const editNoticeId = document.getElementById("editNoticeId");

    let notices = JSON.parse(localStorage.getItem("schoolNotices")) || [];

    function saveNotices() {
        localStorage.setItem("schoolNotices", JSON.stringify(notices));
    }

    function displayNotices() {

        noticeList.innerHTML = "";

        totalNotices.textContent = notices.length + " Notices";

        if (notices.length === 0) {
            noticeList.innerHTML = `
                <div class="empty-notices">
                    No notices published yet.
                </div>
            `;
            return;
        }

        notices.forEach(function (notice) {

            const card = document.createElement("article");
            card.className = "notice-card";

            const content = document.createElement("div");
            content.className = "notice-card-content";

            const title = document.createElement("h3");
            title.textContent = notice.title;

            const date = document.createElement("p");
            date.className = "notice-card-date";
            date.textContent = notice.date;

            const description = document.createElement("p");
            description.className = "notice-card-description";
            description.textContent = notice.description;

            content.append(title, date, description);

            const actions = document.createElement("div");
            actions.className = "notice-actions";

            const editBtn = document.createElement("button");
            editBtn.className = "edit-notice-btn";
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.title = "Edit Notice";

            editBtn.addEventListener("click", function () {
                editNotice(notice.id);
            });

            const deleteBtn = document.createElement("button");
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

    noticeForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const title = noticeTitle.value.trim();
        const date = noticeDate.value;
        const description = noticeDescription.value.trim();

        if (!title || !date || !description) {
            return;
        }

        if (editNoticeId.value) {

            const notice = notices.find(
                item => item.id === editNoticeId.value
            );

            if (notice) {
                notice.title = title;
                notice.date = date;
                notice.description = description;
            }

            noticeMessage.textContent = "Notice updated successfully!";

        } else {

            const newNotice = {
                id: Date.now().toString(),
                title: title,
                date: date,
                description: description
            };

            notices.unshift(newNotice);

            noticeMessage.textContent = "Notice posted successfully!";
        }

        noticeMessage.style.color = "green";

        saveNotices();
        displayNotices();

        noticeForm.reset();
        editNoticeId.value = "";
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Notice';

    });

    function editNotice(id) {

        const notice = notices.find(item => item.id === id);

        if (!notice) return;

        noticeTitle.value = notice.title;
        noticeDate.value = notice.date;
        noticeDescription.value = notice.description;

        editNoticeId.value = notice.id;

        submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Notice';

        noticeMessage.textContent = "Editing selected notice.";
        noticeMessage.style.color = "#B8872D";

        noticeForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function deleteNotice(id) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this notice?"
        );

        if (!confirmDelete) return;

        notices = notices.filter(item => item.id !== id);

        saveNotices();
        displayNotices();

        noticeMessage.textContent = "Notice deleted successfully!";
        noticeMessage.style.color = "green";

        if (editNoticeId.value === id) {
            noticeForm.reset();
            editNoticeId.value = "";
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Notice';
        }
    }

    displayNotices();

});
