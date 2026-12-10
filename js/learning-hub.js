
document.addEventListener("DOMContentLoaded", function () {

    // HTML ELEMENTS
    const recordedGrid = document.getElementById("recordedSessions");
    const filterClass = document.getElementById("filterClass");
    const filterSubject = document.getElementById("filterSubject");

    if (!recordedGrid) return;

    const emptyState = document.getElementById("recordedEmpty");

    let allLessons = [];
    let unsubscribeLessons = null;


    // EMPTY STATE
    function showEmptyState(title, message) {

        recordedGrid.replaceChildren();

        emptyState.querySelector("h3").textContent = title;
        emptyState.querySelector("p").textContent = message;

        recordedGrid.appendChild(emptyState);
    }


    // SAFE URL CHECK
    function getSafeUrl(value) {

        try {
            const url = new URL(value);

            if (url.protocol !== "https:" && url.protocol !== "http:") {
                return null;
            }

            return url.href;

        } catch (error) {
            return null;
        }
    }


    // YOUTUBE VIDEO INFORMATION
    function getYouTubeInfo(value) {

        const safeUrl = getSafeUrl(value);

        if (!safeUrl) return null;

        try {

            const url = new URL(safeUrl);
            const host = url.hostname.toLowerCase();

            let videoId = "";

            if (host === "youtu.be") {

                videoId = url.pathname.split("/").filter(Boolean)[0];

            } else if (
                host === "youtube.com" ||
                host === "www.youtube.com" ||
                host === "m.youtube.com"
            ) {

                videoId =
                    url.searchParams.get("v") ||
                    url.pathname.split("/").filter(Boolean)[1] || "";

                if (
                    !["/embed/", "/shorts/", "/live/"].some(path =>
                        url.pathname.startsWith(path)
                    ) &&
                    url.pathname !== "/watch"
                ) {
                    return null;
                }

            } else {
                return null;
            }

            if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId || "")) {
                return null;
            }

            return {
                id: videoId,
                embedUrl:
                    "https://www.youtube-nocookie.com/embed/" +
                    encodeURIComponent(videoId) +
                    "?autoplay=1&rel=0",

                thumbnail:
                    "https://img.youtube.com/vi/" +
                    videoId +
                    "/hqdefault.jpg"
            };

        } catch (error) {
            return null;
        }
    }


    // DATE CONVERSION
    function getDate(value) {

        if (!value) return null;

        if (typeof value.toDate === "function") {
            return value.toDate();
        }

        if (typeof value.seconds === "number") {
            return new Date(value.seconds * 1000);
        }

        const date = new Date(value);

        return isNaN(date.getTime()) ? null : date;
    }


    // DATE FORMAT
    function formatDate(value) {

        const date = getDate(value);

        if (!date) return "Date not available";

        return date.toLocaleDateString("en-PK", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }


    // CLASS FORMAT
    function formatClass(value) {

        const className = String(value || "").trim();

        if (!className) return "Class not specified";

        return /^class\s/i.test(className)
            ? className
            : "Class " + className;
    }


    // CREATE ELEMENT
    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }


    // SESSION META ITEM
    function createMeta(iconName, value) {

        const span = createElement("span");

        const icon = createElement("i");
        icon.className = iconName;

        span.append(icon, document.createTextNode(" " + value));

        return span;
    }


    // VIDEO PLAYER MODAL
    const videoModal = document.createElement("div");

    videoModal.className = "lesson-video-modal";

    videoModal.innerHTML = `
        <div class="lesson-video-dialog"
             role="dialog"
             aria-modal="true"
             aria-label="Recorded lesson video">

            <div class="lesson-video-header">

                <h3 id="lessonVideoTitle">Recorded Lesson</h3>

                <button type="button"
                        class="lesson-video-close"
                        aria-label="Close video">
                    &times;
                </button>

            </div>

            <div class="lesson-video-frame">

                <iframe
                    id="lessonVideoFrame"
                    title="Recorded Lesson Video"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowfullscreen>
                </iframe>

            </div>

        </div>
    `;

    document.body.appendChild(videoModal);

    const videoFrame = document.getElementById("lessonVideoFrame");
    const videoTitle = document.getElementById("lessonVideoTitle");
    const closeVideoButton =
        videoModal.querySelector(".lesson-video-close");


    // OPEN VIDEO
    function openVideo(url, title) {

        const videoInfo = getYouTubeInfo(url);

        if (!videoInfo) {
            alert("This video link is invalid. Please contact the school.");
            return;
        }

        videoTitle.textContent = title;

        videoFrame.src = videoInfo.embedUrl;

        videoModal.classList.add("is-open");
        videoModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeVideoButton.focus();
    }


    // CLOSE VIDEO
    function closeVideo() {

        videoModal.classList.remove("is-open");
        videoModal.setAttribute("aria-hidden", "true");

        videoFrame.src = "about:blank";

        document.body.style.overflow = "";
    }


    closeVideoButton.addEventListener("click", closeVideo);

    videoModal.addEventListener("click", function (event) {

        if (event.target === videoModal) {
            closeVideo();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            videoModal.classList.contains("is-open")) {
            closeVideo();
        }

    });


    // CREATE RECORDED LESSON CARD
    function createLessonCard(lesson) {

        const card = createElement("article", "learning-session-card");

        // THUMBNAIL
        const thumbnail = createElement("div", "lesson-thumbnail");

        const videoInfo = getYouTubeInfo(lesson.videoUrl);

        const customThumbnail = getSafeUrl(lesson.thumbnailUrl);

        const thumbnailUrl =
            customThumbnail ||
            (videoInfo ? videoInfo.thumbnail : null);

        if (thumbnailUrl) {

            const image = createElement("img");

            image.src = thumbnailUrl;
            image.alt = lesson.title + " video thumbnail";
            image.loading = "lazy";

            image.addEventListener("error", function () {
                image.remove();
            });

            thumbnail.appendChild(image);

        }

        const playIcon = createElement("span", "lesson-play-icon");

        const playIconImage = createElement("i");
        playIconImage.className = "fas fa-play";

        playIcon.appendChild(playIconImage);
        thumbnail.appendChild(playIcon);


        // CONTENT
        const content = createElement(
            "div",
            "learning-session-card-content"
        );

        const tag = createElement(
            "span",
            "feature-tag",
            "RECORDED LESSON"
        );

        const title = createElement(
            "h3",
            "",
            lesson.title || "Untitled Lesson"
        );

        const description = createElement(
            "p",
            "",
            lesson.description || "Watch this recorded educational lesson."
        );

        const metadata = createElement(
            "div",
            "learning-session-meta"
        );

        metadata.append(
            createMeta("fas fa-graduation-cap", formatClass(lesson.classLevel)),
            createMeta("fas fa-book", lesson.subject || "Subject not specified"),
            createMeta("fas fa-user", lesson.teacher || "Teacher not specified"),
            createMeta("fas fa-calendar", formatDate(lesson.recordedAt)),
            createMeta("fas fa-clock", lesson.duration || "Duration not specified")
        );


        // WATCH BUTTON
        const watchButton = createElement(
            "button",
            "learning-session-button",
            "Watch Lesson"
        );

        watchButton.type = "button";
        watchButton.disabled = !videoInfo;

        if (videoInfo) {

            const play = createElement("i");
            play.className = "fas fa-play";

            watchButton.prepend(play);

            watchButton.addEventListener("click", function () {
                openVideo(lesson.videoUrl, lesson.title);
            });

        } else {
            watchButton.textContent = "Video Unavailable";
        }


        content.append(
            tag,
            title,
            description,
            metadata,
            watchButton
        );

        card.append(thumbnail, content);

        return card;
    }


    // FILTER RECORDED LESSONS
    function renderLessons() {

        const selectedClass = filterClass.value;
        const selectedSubject = filterSubject.value.toLowerCase();

        const filteredLessons = allLessons.filter(function (lesson) {

            const lessonClass = String(lesson.classLevel || "")
                .toLowerCase()
                .replace(/^class\s*/, "")
                .trim();

            const lessonSubject = String(lesson.subject || "")
                .toLowerCase()
                .trim();

            const classMatch =
                selectedClass === "all" ||
                lessonClass === selectedClass;

            const subjectMatch =
                selectedSubject === "all" ||
                lessonSubject === selectedSubject;

            return classMatch && subjectMatch;

        });

        recordedGrid.replaceChildren();

        if (filteredLessons.length === 0) {

            if (allLessons.length === 0) {

                showEmptyState(
                    "No Recorded Lessons Yet",
                    "Recorded lectures will appear here when they are published."
                );

            } else {

                showEmptyState(
                    "No Matching Lessons",
                    "Try selecting another class or subject."
                );

            }

            return;
        }

        filteredLessons.forEach(function (lesson) {

            recordedGrid.appendChild(createLessonCard(lesson));

        });

    }


    // FILTER EVENTS
    filterClass.addEventListener("change", renderLessons);

    filterSubject.addEventListener("change", renderLessons);


    // LOAD FIRESTORE RECORDINGS
    function loadRecordedLessons() {

        if (!window.db) {

            showEmptyState(
                "Connection Unavailable",
                "Unable to connect to the learning database."
            );

            console.error("Firestore database is not initialized.");

            return;
        }

        showEmptyState(
            "Loading Lessons...",
            "Please wait while recorded lessons are loaded."
        );


        unsubscribeLessons = window.db
            .collection("recordedLessons")
            .where("published", "==", true)
            .onSnapshot(

                function (snapshot) {

                    allLessons = snapshot.docs.map(function (doc) {

                        return {
                            id: doc.id,
                            ...doc.data()
                        };

                    });


                    // NEWEST RECORDINGS FIRST
                    allLessons.sort(function (a, b) {

                        const dateA = getDate(a.recordedAt);
                        const dateB = getDate(b.recordedAt);

                        return (dateB ? dateB.getTime() : 0) -
                               (dateA ? dateA.getTime() : 0);

                    });


                    renderLessons();

                    console.log(
                        "Recorded lessons loaded:",
                        allLessons.length
                    );

                },

                function (error) {

                    console.error(
                        "Recorded lessons error:",
                        error
                    );

                    showEmptyState(
                        "Unable to Load Lessons",
                        "Please check the database connection and access permissions."
                    );

                }

            );

    }


    // START
    loadRecordedLessons();


    // CLEANUP
    window.addEventListener("beforeunload", function () {

        if (unsubscribeLessons) {
            unsubscribeLessons();
        }

    });

});



// =====================================
// UPCOMING LIVE SESSIONS FROM FIREBASE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const sessionsContainer = document.getElementById("upcomingSessions");

    if (!sessionsContainer || !window.db) return;

    const dayOrder = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    db.collection("classTimetable")
        .onSnapshot(function (snapshot) {

            if (snapshot.empty) {
                sessionsContainer.innerHTML = `
                    <div class="learning-empty-state">
                        <div class="empty-icon">
                            <i class="fas fa-calendar-days"></i>
                        </div>
                        <h3>No Upcoming Sessions</h3>
                        <p>New learning sessions will appear here when scheduled.</p>
                    </div>
                `;
                return;
            }

            const sessions = snapshot.docs.map(doc => doc.data());

            sessions.sort((a, b) => {
                const dayDifference =
                    dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);

                return dayDifference ||
                    (a.startTime || "").localeCompare(b.startTime || "");
            });

            sessionsContainer.innerHTML = sessions.map(session => {

                function safe(value) {
                    return String(value || "").replace(/[&<>"']/g, char => ({
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        '"': "&quot;",
                        "'": "&#039;"
                    })[char]);
                }

                return `
                    <div class="learning-session-card">

                        <div class="session-card-top">
                            <span class="session-day">
                                <i class="fas fa-calendar-day"></i>
                                ${safe(session.day)}
                            </span>

                            <span class="session-class">
                                Class ${safe(session.classLevel)}
                            </span>
                        </div>

                        <h3>${safe(session.subject)}</h3>

                        <p class="session-teacher">
                            <i class="fas fa-chalkboard-teacher"></i>
                            ${safe(session.teacher)}
                        </p>

                        <div class="session-time">
                            <i class="fas fa-clock"></i>
                            ${safe(session.startTime)} - ${safe(session.endTime)}
                        </div>

                    </div>
                `;

            }).join("");

        }, function (error) {
            console.error("Live sessions error:", error);
        });

});
