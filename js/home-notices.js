
document.addEventListener("DOMContentLoaded", function () {

    const db = window.db;
    const featuredNotice = document.getElementById("featuredNotice");
    const latestNotices = document.getElementById("latestNotices");

    if (!db) {
        console.error("Firebase Firestore is not connected.");
        return;
    }

    if (!featuredNotice || !latestNotices) {
        console.error("Notice Board HTML elements not found.");
        return;
    }

    const noticesRef = db.collection("schoolNotices");

    noticesRef.onSnapshot(
        function (snapshot) {

            // Get all notices from Firestore
            let notices = snapshot.docs.map(function (doc) {
                return {
                    id: doc.id,
                    ...doc.data()
                };
            });

            // Sort notices by date
            notices.sort(function (a, b) {
                return (b.date || "").localeCompare(a.date || "");
            });

            // Fixed left-side notice
            const featured = {
                title: "Winter Vacation & Exam Schedule 2026",
                description: "Detailed schedule for upcoming winter break and end-of-term examinations is now available. All students must check the portal."
            };

            const featuredTitle = featuredNotice.querySelector("h2");
            const featuredDescription = featuredNotice.querySelector("p");

            if (featuredTitle) {
                featuredTitle.textContent = featured.title;
            }

            if (featuredDescription) {
                featuredDescription.textContent = featured.description;
            }

            // Clear previous notices
            latestNotices.innerHTML = "";

            // Show all database notices on right side
            notices.forEach(function (notice) {

                const item = document.createElement("div");
                item.className = "notice-item";

                const dateBox = document.createElement("div");
                dateBox.className = "notice-date";

                const dateText = document.createElement("span");

                if (notice.date) {
                    const dateObj = new Date(notice.date + "T00:00:00");

                    dateText.textContent = dateObj.toLocaleDateString(
                        "en-US",
                        {
                            month: "short",
                            day: "2-digit",
                            year: "numeric"
                        }
                    );
                }

                dateBox.appendChild(dateText);

                const info = document.createElement("div");
                info.className = "notice-info";

                const title = document.createElement("h3");
                title.textContent = notice.title || "";

                const description = document.createElement("p");
                description.textContent = notice.description || "";

                info.append(title, description);
                item.append(dateBox, info);

                latestNotices.appendChild(item);
            });

            // Continuous automatic scrolling
            
// Continuous automatic scrolling

const originalItems = Array.from(latestNotices.children);

if (originalItems.length > 0) {

    const track = document.createElement("div");
    track.className = "latest-notices-track";

    const firstGroup = document.createElement("div");
    firstGroup.className = "latest-notices-group";

    // Add original notices
    originalItems.forEach(function (item) {
        firstGroup.appendChild(item);
    });

    track.appendChild(firstGroup);

    latestNotices.replaceChildren(track);

    requestAnimationFrame(function () {

        const boxHeight = latestNotices.clientHeight;
        const groupHeight = firstGroup.offsetHeight;

        if (groupHeight > 0) {

            // Repeat notices until the track fills the box
            const repeatCount = Math.max(
                2,
                Math.ceil(boxHeight / groupHeight) + 2
            );

            for (let i = 1; i < repeatCount; i++) {

                const duplicate = firstGroup.cloneNode(true);
                track.appendChild(duplicate);
            }

            const totalHeight = firstGroup.offsetHeight;

            const duration = Math.max(
                15,
                totalHeight / 25
            );

            track.style.setProperty(
                "--scroll-distance",
                "-" + totalHeight + "px"
            );

            track.style.setProperty(
                "--scroll-duration",
                duration + "s"
            );

            track.classList.add("is-scrolling");
        }
    });
}


            console.log(
                "Home Page Notices Updated:",
                notices.length
            );

        },

        function (error) {
            console.error("Home Page Notices Error:", error);
        }
    );

});
