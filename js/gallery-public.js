
document.addEventListener("DOMContentLoaded", function () {

    const DB_NAME = "WestbridgeGalleryDB";
    const STORE_NAME = "photos";

    const albumModal = document.getElementById("eventAlbumModal");
    const albumTitle = document.getElementById("eventAlbumTitle");
    const albumSubtitle = document.getElementById("eventAlbumSubtitle");
    const albumGrid = document.getElementById("eventAlbumGrid");

    const closeButtons = document.querySelectorAll("[data-close-album]");

    let lastOpenedCard = null;
    const objectUrls = [];

    // =====================================
    // EVENT ALBUMS
    // =====================================

    const eventAlbums = {

        // ANNUAL DAY
        "annual-day": {
            title: "Annual Day",
            subtitle: "A collection of special moments from our Annual Day celebration.",

            photos: [
                {
                    src: "../images/annual1.webp",
                    alt: "Annual Day Stage Performance"
                },
                {
                    src: "../images/annual2.webp",
                    alt: "Annual Day Prize Distribution"
                },
                {
                    src: "../images/annual3.webp",
                    alt: "Annual Day Cultural Performance"
                },
                {
                    src: "../images/annual4.webp",
                    alt: "Annual Day Celebration"
                },
                {
                    src: "../images/annual5.webp",
                    alt: "Annual Day Group Photograph"
                }
            ]
        },

        // SCIENCE EXHIBITION
        "science-exhibition": {
            title: "Science Exhibition",
            subtitle: "Discover creativity, innovation and scientific ideas from our students.",

            photos: [
                {
                    src: "../images/science-exhibition-1.webp",
                    alt: "Science Exhibition Projects"
                },
                {
                    src: "../images/science-exhibition-2.webp",
                    alt: "Robotics and Technology Projects"
                },
                {
                    src: "../images/science-exhibition-3.webp",
                    alt: "Solar System Science Models"
                },
                {
                    src: "../images/science-exhibition-4.webp",
                    alt: "Biology and Environmental Projects"
                },
                {
                    src: "../images/science-exhibition-5.webp",
                    alt: "Science Exhibition Awards"
                }
            ]
        },

        // CULTURAL DAY
        "cultural-day": {
            title: "Cultural Day",
            subtitle: "Celebrating the traditions, cultures and diversity of Pakistan.",

            photos: [
                {
                    src: "../images/cultural-day-1.webp",
                    alt: "Cultural Day Main Celebration"
                },
                {
                    src: "../images/cultural-day-2.webp",
                    alt: "Traditional Cultural Performances"
                },
                {
                    src: "../images/cultural-day-3.webp",
                    alt: "Provincial Culture Exhibition"
                },
                {
                    src: "../images/cultural-day-4.webp",
                    alt: "Traditional Food and Handicrafts"
                },
                {
                    src: "../images/cultural-day-5.webp",
                    alt: "Cultural Day Group Photograph"
                }
            ]
        },

        // ART EXHIBITION
        "art-exhibition": {
            title: "Art Exhibition",
            subtitle: "Celebrating imagination, creativity and the artistic talents of our students.",

            photos: [
                {
                    src: "../images/art-exhibition-1.webp",
                    alt: "Art Exhibition Main Display"
                },
                {
                    src: "../images/art-exhibition-2.webp",
                    alt: "Students Live Painting"
                },
                {
                    src: "../images/art-exhibition-3.webp",
                    alt: "Student Crafts and Creativity"
                },
                {
                    src: "../images/art-exhibition-4.webp",
                    alt: "Students and Teachers at Art Exhibition"
                },
                {
                    src: "../images/art-exhibition-5.webp",
                    alt: "Art Exhibition Prize Distribution"
                }
            ]
        },

        // PRIZE DISTRIBUTION

        "prize-distribution": {

            title: "Prize Distribution",

            subtitle: "Celebrating the achievements and hard work of our students.",

            photos: [

                {
                    src: "../images/prize-distribution-1.webp",
                    alt: "Prize Distribution Ceremony"
                },

                {
                    src: "../images/prize-distribution-2.webp",
                    alt: "Student Receiving Trophy"
                },

                {
                    src: "../images/prize-distribution-3.webp",
                    alt: "Academic Achievement Certificates"
                },

                {
                    src: "../images/prize-distribution-4.webp",
                    alt: "Teachers and Student Recognition"
                },

                {
                    src: "../images/prize-distribution-5.webp",
                    alt: "Prize Distribution Group Photograph"
                }

            ]

        },

        // ART & CREATIVITY

        "art-creativity": {

            title: "Art & Creativity",

            subtitle: "Exploring imagination and creative talents of our students.",

            photos: [

                {
                    src: "../images/art-creativity-1.webp",
                    alt: "Art and Creativity Activity"
                },

                {
                    src: "../images/art-creativity-2.webp",
                    alt: "Painting and Drawing"
                },

                {
                    src: "../images/art-creativity-3.webp",
                    alt: "Handmade Crafts"
                },

                {
                    src: "../images/art-creativity-4.webp",
                    alt: "Teacher Guiding Students"
                },

                {
                    src: "../images/art-creativity-5.webp",
                    alt: "Student Artwork Exhibition"
                }

            ]

        },

        // READING TIME

        "reading-time": {

            title: "Reading Time",

            subtitle: "Developing a love for reading, learning and exploring new ideas.",

            photos: [

                {
                    src: "../images/reading-time-1.webp",
                    alt: "Reading Time Main Activity"
                },

                {
                    src: "../images/reading-time-2.webp",
                    alt: "Individual Reading"
                },

                {
                    src: "../images/reading-time-3.webp",
                    alt: "Group Storytelling"
                },

                {
                    src: "../images/reading-time-4.webp",
                    alt: "Library Exploration"
                },

                {
                    src: "../images/reading-time-5.webp",
                    alt: "Students Reading Together"
                }

            ]

        },

        // GROUP PROJECTS

        "group-projects": {

            title: "Group Projects",

            subtitle: "Learning together through teamwork, creativity and collaboration.",

            photos: [

                {
                    src: "../images/group-projects-1.webp",
                    alt: "Group Projects Main Activity"
                },

                {
                    src: "../images/group-projects-2.webp",
                    alt: "Science Group Project"
                },

                {
                    src: "../images/group-projects-3.webp",
                    alt: "Computer Lab Group Project"
                },

                {
                    src: "../images/group-projects-4.webp",
                    alt: "Student Presentation and Teamwork"
                },

                {
                    src: "../images/group-projects-5.webp",
                    alt: "Completed Group Projects"
                }

            ]

        },

        // NATURE & ENVIRONMENT

        "nature-environment": {

            title: "Nature & Environment",

            subtitle: "Encouraging students to protect nature and care for our environment.",

            photos: [

                {
                    src: "../images/nature-environment-1.webp",
                    alt: "Nature and Environment Main Activity"
                },

                {
                    src: "../images/nature-environment-2.webp",
                    alt: "Tree Plantation Activity"
                },

                {
                    src: "../images/nature-environment-3.webp",
                    alt: "Recycling and Clean Environment"
                },

                {
                    src: "../images/nature-environment-4.webp",
                    alt: "Environmental Awareness Presentation"
                },

                {
                    src: "../images/nature-environment-5.webp",
                    alt: "Nature Activity Group Photograph"
                }

            ]

        },
        // ATHLETICS & RACES

        "athletics-races": {

            title: "Athletics & Races",

            subtitle: "Celebrating teamwork, sportsmanship and active participation.",

            photos: [

                {
                    src: "../images/athletics-races-1.webp",
                    alt: "Sports Day Main Athletics Event"
                },

                {
                    src: "../images/athletics-races-2.webp",
                    alt: "Running Race Starting Line"
                },

                {
                    src: "../images/athletics-races-3.webp",
                    alt: "Long Jump Activity"
                },

                {
                    src: "../images/athletics-races-4.webp",
                    alt: "Teachers and Students at Sports Day"
                },

                {
                    src: "../images/athletics-races-5.webp",
                    alt: "Athletics Medal Ceremony"
                }

            ]

        },

        // FOOTBALL

        "football": {

            title: "Football",

            subtitle: "Building teamwork, confidence and sportsmanship through football.",

            photos: [

                {
                    src: "../images/football-1.webp",
                    alt: "Football Main Match"
                },

                {
                    src: "../images/football-2.webp",
                    alt: "Football Goalkeeper Action"
                },

                {
                    src: "../images/football-3.webp",
                    alt: "Football Teamwork and Passing"
                },

                {
                    src: "../images/football-4.webp",
                    alt: "Football Training Session"
                },

                {
                    src: "../images/football-5.webp",
                    alt: "Football Team Group Photograph"
                }

            ]

        },

        // BASKETBALL

        "basketball": {

            title: "Basketball",

            subtitle: "Building teamwork, confidence and sportsmanship through basketball.",

            photos: [

                {
                    src: "../images/basketball-1.webp",
                    alt: "Basketball Main Match"
                },

                {
                    src: "../images/basketball-2.webp",
                    alt: "Basketball Shooting Practice"
                },

                {
                    src: "../images/basketball-3.webp",
                    alt: "Basketball Dribbling and Teamwork"
                },

                {
                    src: "../images/basketball-4.webp",
                    alt: "Basketball Coach and Training"
                },

                {
                    src: "../images/basketball-5.webp",
                    alt: "Basketball Team Group Photograph"
                }

            ]

        },

        // VOLLEYBALL

        "volleyball": {

            title: "Volleyball",

            subtitle: "Building teamwork, confidence and sportsmanship through volleyball.",

            photos: [

                {
                    src: "../images/volleyball-1.webp",
                    alt: "Volleyball Main Match"
                },

                {
                    src: "../images/volleyball-2.webp",
                    alt: "Volleyball Serving Practice"
                },

                {
                    src: "../images/volleyball-3.webp",
                    alt: "Volleyball Teamwork and Passing"
                },

                {
                    src: "../images/volleyball-4.webp",
                    alt: "Volleyball Coach and Training"
                },

                {
                    src: "../images/volleyball-5.webp",
                    alt: "Volleyball Team Group Photograph"
                }

            ]

        },
        // RELAY RACE

        "relay-race": {

            title: "Relay Race",

            subtitle: "Celebrating teamwork, coordination and sportsmanship.",

            photos: [

                {
                    src: "../images/relay-race-1.webp",
                    alt: "Relay Race Main Event"
                },

                {
                    src: "../images/relay-race-2.webp",
                    alt: "Relay Baton Passing"
                },

                {
                    src: "../images/relay-race-3.webp",
                    alt: "Relay Team Running"
                },

                {
                    src: "../images/relay-race-4.webp",
                    alt: "Students Supporting Their Team"
                },

                {
                    src: "../images/relay-race-5.webp",
                    alt: "Relay Race Group Photograph"
                }

            ]

        }

    };


    // =====================================
    // ADMIN EVENT CATEGORIES
    // =====================================

    const eventCategoryMap = {
        "annual day": "annual-day",
        "science exhibition": "science-exhibition",
        "cultural day": "cultural-day",
        "art exhibition": "art-exhibition",
        "prize distribution": "prize-distribution"
    };


    const uploadedAlbumPhotos = {
        "annual-day": [],
        "science-exhibition": [],
        "cultural-day": [],
        "art-exhibition": [],
        "prize-distribution": []
    };


    // =====================================
    // READ ADMIN UPLOADED PHOTOS
    // =====================================

    function readUploadedPhotos() {

        return new Promise(function (resolve) {

            if (!window.indexedDB) {
                resolve([]);
                return;
            }

            const request = indexedDB.open(DB_NAME, 1);

            request.onsuccess = function () {

                const db = request.result;

                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.close();
                    resolve([]);
                    return;
                }

                const transaction = db.transaction(
                    STORE_NAME,
                    "readonly"
                );

                const getRequest = transaction
                    .objectStore(STORE_NAME)
                    .getAll();

                getRequest.onsuccess = function () {
                    const photos = getRequest.result || [];
                    db.close();
                    resolve(photos);
                };

                getRequest.onerror = function () {
                    db.close();
                    resolve([]);
                };

            };

            request.onerror = function () {
                console.warn("Gallery database could not be opened.");
                resolve([]);
            };

        });

    }


    // =====================================
    // CREATE OTHER GALLERY CARDS
    // =====================================

    function createLegacyGalleryCard(photo) {

        const card = document.createElement("div");
        card.className = "gallery-item uploaded-gallery-item";

        const img = document.createElement("img");
        const imageURL = URL.createObjectURL(photo.image);

        objectUrls.push(imageURL);

        img.src = imageURL;
        img.alt = "School gallery photograph";

        const caption = document.createElement("div");
        caption.className = "image-caption";

        const category = String(photo.category || "Events");

        const categoryLabels = {
            events: "School Event",
            activities: "Student Activities",
            sports: "Sports",
            classrooms: "Classrooms"
        };

        const displayLabel =
            categoryLabels[category.toLowerCase()] || category;

        const label = document.createElement("span");
        label.textContent = "NEW / " + displayLabel.toUpperCase();

        const heading = document.createElement("h3");
        heading.textContent = displayLabel;

        caption.append(label, heading);
        card.append(img, caption);

        return card;

    }


    // =====================================
    // CREATE CLASSROOM SECTION
    // =====================================

    function createClassroomSection() {

        let section = document.getElementById("uploaded-classrooms");

        if (section) {
            return section.querySelector(".event-gallery");
        }

        section = document.createElement("section");

        section.className =
            "gallery-section classroom-upload-section";

        section.id = "uploaded-classrooms";

        section.innerHTML = `
            <div class="gallery-heading">
                <span>LEARNING SPACES</span>
                <h2>Our <span>Classrooms</span></h2>
                <p>
                    Explore our learning spaces and classroom environment.
                </p>
            </div>
            <div class="event-gallery"></div>
        `;

        const sportsSection =
            document.querySelector(".sports-section");

        if (sportsSection) {
            sportsSection.before(section);
        } else {
            document.body.appendChild(section);
        }

        return section.querySelector(".event-gallery");

    }


    // =====================================
    // LOAD ADMIN EVENT PHOTOS
    // =====================================

    function addAlbumPhoto(photo, albumKey) {

        if (!photo.image || !uploadedAlbumPhotos[albumKey]) {
            return;
        }

        const imageURL = URL.createObjectURL(photo.image);
        objectUrls.push(imageURL);

        uploadedAlbumPhotos[albumKey].push({
            src: imageURL,
            alt: photo.title ||
                (eventAlbums[albumKey]?.title || "School event") +
                " photograph"
        });

    }


    // =====================================
    // DISPLAY OTHER UPLOADED PHOTOS
    // =====================================

    function displayOtherUploadedPhoto(photo, containers) {

        const category = String(
            photo.category || ""
        ).toLowerCase();

        if (category === "events" && containers.events) {

            containers.events.appendChild(
                createLegacyGalleryCard(photo)
            );

        } else if (
            category === "activities" &&
            containers.activities
        ) {

            containers.activities.appendChild(
                createLegacyGalleryCard(photo)
            );

        } else if (
            category === "sports" &&
            containers.sports
        ) {

            containers.sports.appendChild(
                createLegacyGalleryCard(photo)
            );

        } else if (category === "classrooms") {

            createClassroomSection().appendChild(
                createLegacyGalleryCard(photo)
            );

        }

    }


    // =====================================
    // LOAD ALL ADMIN UPLOADED PHOTOS
    // =====================================

    async function loadUploadedPhotos() {

        try {

            const photos = await readUploadedPhotos();

            photos.sort(function (a, b) {
                return (b.createdAt || 0) - (a.createdAt || 0);
            });

            const containers = {
                events: document.querySelector(".event-gallery"),
                activities: document.querySelector(".activities-gallery"),
                sports: document.querySelector(".sports-gallery")
            };

            photos.forEach(function (photo) {

                const category = String(
                    photo.category || ""
                ).trim().toLowerCase();

                const albumKey = eventCategoryMap[category];

                if (albumKey) {
                    addAlbumPhoto(photo, albumKey);
                } else {
                    displayOtherUploadedPhoto(photo, containers);
                }

            });

            console.log(
                "Gallery uploaded photos loaded:",
                photos.length
            );

        } catch (error) {

            console.error(
                "Public gallery loading error:",
                error
            );

        }

    }


    // =====================================
    // DISPLAY EVENT ALBUM PHOTOS
    // =====================================

    function showAlbumPhoto(photo, index, title) {

        const figure = document.createElement("figure");
        figure.className = "event-album-photo";

        const img = document.createElement("img");

        img.src = photo.src;
        img.alt = photo.alt || title + " photograph";
        img.loading = "lazy";

        img.addEventListener("error", function () {

            figure.remove();

            if (!albumGrid.querySelector(".event-album-photo")) {

                albumGrid.innerHTML = `
                    <p class="event-album-empty">
                        ${title} photos could not be loaded.
                        Please check the image file names.
                    </p>
                `;

            }

        });

        const caption = document.createElement("figcaption");

        caption.textContent =
            title + " · " +
            String(index + 1).padStart(2, "0");

        figure.append(img, caption);
        albumGrid.appendChild(figure);

    }


    // =====================================
    // OPEN EVENT ALBUM
    // =====================================

    function openAlbum(albumKey, trigger) {

        const album = eventAlbums[albumKey];

        if (!album || !albumModal || !albumGrid) {
            console.error("Event album not found:", albumKey);
            return;
        }

        if (!albumTitle || !albumSubtitle) {
            console.error("Album heading elements are missing.");
            return;
        }

        lastOpenedCard = trigger || null;

        albumTitle.textContent = album.title;
        albumSubtitle.textContent = album.subtitle;

        albumGrid.innerHTML = "";

        const allPhotos = album.photos.concat(
            uploadedAlbumPhotos[albumKey] || []
        );

        allPhotos.forEach(function (photo, index) {
            showAlbumPhoto(photo, index, album.title);
        });

        albumModal.classList.add("is-open");
        albumModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("album-modal-open");

        const closeButton =
            albumModal.querySelector(".event-album-close");

        if (closeButton) {
            closeButton.focus();
        }

    }


    // =====================================
    // CLOSE EVENT ALBUM
    // =====================================

    function closeAlbum() {

        if (!albumModal) {
            return;
        }

        albumModal.classList.remove("is-open");
        albumModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("album-modal-open");

        if (lastOpenedCard) {
            lastOpenedCard.focus();
        }

    }


    // =====================================
    // EVENT CARD CLICK
    // =====================================

    document.querySelectorAll(
        ".event-album-trigger, .activity-album-trigger, .sports-album-trigger"
    ).forEach(function (card) {

        card.addEventListener("click", function () {
            openAlbum(card.dataset.album, card);
        });

        card.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();
                openAlbum(card.dataset.album, card);

            }

        });

    });


    // =====================================
    // CLOSE BUTTON AND BACKDROP
    // =====================================

    closeButtons.forEach(function (button) {
        button.addEventListener("click", closeAlbum);
    });


    // =====================================
    // ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            albumModal?.classList.contains("is-open")
        ) {
            closeAlbum();
        }

    });


    // =====================================
    // RELEASE IMAGE URLS
    // =====================================

    window.addEventListener("beforeunload", function () {

        objectUrls.forEach(function (url) {
            URL.revokeObjectURL(url);
        });

    });


    // =====================================
    // INITIALIZE GALLERY
    // =====================================

    loadUploadedPhotos();

});
