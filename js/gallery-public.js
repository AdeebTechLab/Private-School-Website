
document.addEventListener("DOMContentLoaded", async function () {

    const DB_NAME = "WestbridgeGalleryDB";
    const STORE_NAME = "photos";

    // OPEN EXISTING DATABASE
    function openDatabase() {

        return new Promise((resolve, reject) => {

            const request = indexedDB.open(DB_NAME, 1);

            request.onsuccess = function () {
                resolve(request.result);
            };

            request.onerror = function () {
                reject(request.error);
            };

        });
    }

    // GET UPLOADED PHOTOS
    function getAllPhotos(db) {

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(STORE_NAME, "readonly");
            const store = transaction.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = function () {
                resolve(request.result);
            };

            request.onerror = function () {
                reject(request.error);
            };

        });
    }

    // CREATE GALLERY IMAGE CARD
    function createGalleryCard(photo) {

        const card = document.createElement("div");
        card.className = "gallery-item uploaded-gallery-item";

        const img = document.createElement("img");
        img.src = URL.createObjectURL(photo.image);
        img.alt = photo.category + " school photo";

        const caption = document.createElement("div");
        caption.className = "image-caption";

        const label = document.createElement("span");
        label.textContent = "NEW / " + photo.category.toUpperCase();

        const heading = document.createElement("h3");
        heading.textContent = photo.category + " Gallery";

        caption.append(label, heading);
        card.append(img, caption);

        return card;
    }

    // CREATE CLASSROOM SECTION IF NEEDED
    function createClassroomSection() {

        let section = document.getElementById("uploaded-classrooms");

        if (section) {
            return section.querySelector(".event-gallery");
        }

        section = document.createElement("section");
        section.className = "gallery-section classroom-upload-section";
        section.id = "uploaded-classrooms";

        section.innerHTML = `
            <div class="gallery-heading">
                <span>LEARNING SPACES</span>
                <h2>Our <span>Classrooms</span></h2>
                <p>Explore our learning spaces and classroom environment.</p>
            </div>

            <div class="event-gallery"></div>
        `;

        const sportsSection = document.querySelector(".sports-section");

        if (sportsSection) {
            sportsSection.before(section);
        } else {
            document.body.appendChild(section);
        }

        return section.querySelector(".event-gallery");
    }

    // DISPLAY UPLOADED PHOTOS
    async function displayUploadedPhotos() {

        try {

            const db = await openDatabase();
            const photos = await getAllPhotos(db);

            db.close();

            // Sort newest first
            photos.sort((a, b) => b.createdAt - a.createdAt);

            const containers = {
                events: document.querySelector(".event-gallery"),
                activities: document.querySelector(".activities-gallery"),
                sports: document.querySelector(".sports-gallery")
            };

            photos.forEach(function (photo) {

                const category = photo.category.toLowerCase();

                let container;

                if (category === "events") {
                    container = containers.events;
                }

                else if (category === "activities") {
                    container = containers.activities;
                }

                else if (category === "sports") {
                    container = containers.sports;
                }

                else if (category === "classrooms") {
                    container = createClassroomSection();
                }

                if (container) {
                    container.appendChild(createGalleryCard(photo));
                }

            });

        } catch (error) {

            console.error("Public gallery loading error:", error);

        }

    }

    displayUploadedPhotos();

});
