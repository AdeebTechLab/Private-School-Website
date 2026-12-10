
async function transferOldNotices() {

    const db = window.db;

    const oldNotices = [
        {
            id: "winter-vacation-2026",
            title: "Winter Vacation & Exam Schedule 2026",
            date: "",
            description: "Detailed schedule for upcoming winter break and end-of-term examinations is now available. All students must check the portal.",
            featured: true
        },
        {
            id: "sports-gala-2026",
            title: "Annual Sports Gala Registration Open",
            date: "2026-12-15",
            description: "Annual Sports Gala registration is open for interested students.",
            featured: false
        },
        {
            id: "parent-teacher-meeting-2026",
            title: "Parent-Teacher Meeting for Grades 6-10",
            date: "2026-11-28",
            description: "Parent-Teacher Meeting for Grades 6-10, details and timings are now available.",
            featured: false
        },
        {
            id: "science-fair-2026",
            title: "Science Fair Project Submissions",
            date: "2026-11-10",
            description: "Science Fair project submissions are now open for students.",
            featured: false
        }
    ];

    try {

        const batch = db.batch();

        oldNotices.forEach(function (notice) {

            const docRef = db.collection("schoolNotices").doc(notice.id);

            const { id, ...noticeData } = notice;

            batch.set(docRef, noticeData);

        });

        await batch.commit();

        console.log("All 4 old notices transferred successfully!");

    } catch (error) {

        console.error("Notice transfer failed:", error);

    }
}

transferOldNotices();
