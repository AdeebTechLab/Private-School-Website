
document.addEventListener("DOMContentLoaded", function () {

    const galleryForm = document.getElementById("galleryForm");
    const galleryImage = document.getElementById("galleryImage");
    const galleryCategory = document.getElementById("galleryCategory");
    const imagePreview = document.getElementById("imagePreview");
    const galleryMessage = document.getElementById("galleryMessage");
    const galleryGrid = document.getElementById("galleryAdminGrid");
    const totalPhotos = document.getElementById("totalPhotos");
    const uploadButton = galleryForm.querySelector('button[type="submit"]');

    const DB_NAME = "WestbridgeGalleryDB";
    const STORE_NAME = "photos";

    let db;
    let previewURL = null;
    let imageURLs = [];

    // OPEN DATABASE
    function openDatabase() {

        return new Promise((resolve, reject) => {

            const request = indexedDB.open(DB_NAME, 1);

            request.onupgradeneeded = function (event) {

                const database = event.target.result;

                if (!database.objectStoreNames.contains(STORE_NAME)) {
                    database.createObjectStore(STORE_NAME, {
                        keyPath: "id"
                    });
                }
            };

            request.onsuccess = function () {
                resolve(request.result);
            };

            request.onerror = function () {
                reject(request.error);
            };

        });
    }


    // GET ALL PHOTOS
    function getAllPhotos() {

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


    // SAVE PHOTO
    function savePhoto(photo) {

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(STORE_NAME, "readwrite");
            const store = transaction.objectStore(STORE_NAME);

            store.add(photo);

            transaction.oncomplete = function () {
                resolve();
            };

            transaction.onerror = function () {
                reject(transaction.error);
            };

        });
    }


    // DELETE PHOTO
    function removePhoto(id) {

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(STORE_NAME, "readwrite");
            const store = transaction.objectStore(STORE_NAME);

            store.delete(id);

            transaction.oncomplete = function () {
                resolve();
            };

            transaction.onerror = function () {
                reject(transaction.error);
            };

        });
    }


    // IMAGE PREVIEW
    galleryImage.addEventListener("change", function () {

        const file = galleryImage.files[0];

        if (previewURL) {
            URL.revokeObjectURL(previewURL);
            previewURL = null;
        }

        if (!file) {
            imagePreview.innerHTML = `
                <i class="fas fa-image"></i>
                <p>Image preview will appear here</p>
            `;
            return;
        }

        if (!file.type.startsWith("image/")) {
            galleryImage.value = "";
            showMessage("Please select a valid image.", "red");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            galleryImage.value = "";
            showMessage("Image size must be less than 5 MB.", "red");
            return;
        }

        previewURL = URL.createObjectURL(file);

        imagePreview.innerHTML = "";

        const preview = document.createElement("img");
        preview.src = previewURL;
        preview.alt = "Selected image preview";

        imagePreview.appendChild(preview);

    });


    // SHOW MESSAGE
    function showMessage(message, color) {

        galleryMessage.textContent = message;
        galleryMessage.style.color = color;

    }


    // DISPLAY PHOTOS
    async function displayPhotos() {

        try {

            const photos = await getAllPhotos();

            imageURLs.forEach(url => URL.revokeObjectURL(url));
            imageURLs = [];

            galleryGrid.innerHTML = "";
            totalPhotos.textContent = photos.length + " Photos";

            if (photos.length === 0) {

                galleryGrid.innerHTML = `
                    <div class="empty-gallery">
                        No photos uploaded yet.
                    </div>
                `;

                return;
            }

            photos.sort((a, b) => b.createdAt - a.createdAt);

            photos.forEach(function (photo) {

                const card = document.createElement("article");
                card.className = "admin-gallery-card";

                const img = document.createElement("img");
                const imageURL = URL.createObjectURL(photo.image);

                imageURLs.push(imageURL);

                img.src = imageURL;
                img.alt = photo.category + " school photo";

                const info = document.createElement("div");
                info.className = "admin-gallery-info";

                const category = document.createElement("span");
                category.textContent = photo.category;

                const deleteButton = document.createElement("button");
                deleteButton.className = "delete-gallery-btn";
                deleteButton.type = "button";
                deleteButton.title = "Delete Photo";
                deleteButton.innerHTML = '<i class="fas fa-trash"></i>';

                deleteButton.addEventListener("click", async function () {

                    if (!confirm("Are you sure you want to delete this photo?")) {
                        return;
                    }

                    try {

                        await removePhoto(photo.id);

                        showMessage("Photo deleted successfully!", "green");

                        await displayPhotos();

                    } catch (error) {

                        console.error(error);
                        showMessage("Could not delete photo.", "red");

                    }

                });

                info.append(category, deleteButton);
                card.append(img, info);

                galleryGrid.appendChild(card);

            });

        } catch (error) {

            console.error("Gallery loading error:", error);
            showMessage("Unable to load gallery photos.", "red");

        }

    }


    // UPLOAD PHOTO
    galleryForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const file = galleryImage.files[0];
        const category = galleryCategory.value;

        if (!file || !category) {
            showMessage("Please choose an image and category.", "red");
            return;
        }

        if (!file.type.startsWith("image/")) {
            showMessage("Please select a valid image.", "red");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showMessage("Image size must be less than 5 MB.", "red");
            return;
        }

        uploadButton.disabled = true;
        uploadButton.textContent = "Uploading...";

        try {

            const newPhoto = {
                id: Date.now().toString() + Math.random().toString(16).slice(2),
                category: category,
                image: file,
                createdAt: Date.now()
            };

            await savePhoto(newPhoto);

            galleryForm.reset();

            if (previewURL) {
                URL.revokeObjectURL(previewURL);
                previewURL = null;
            }

            imagePreview.innerHTML = `
                <i class="fas fa-image"></i>
                <p>Image preview will appear here</p>
            `;

            showMessage("Photo uploaded successfully!", "green");

            await displayPhotos();

        } catch (error) {

            console.error("Photo upload error:", error);
            showMessage("Photo upload failed. Please try again.", "red");

        } finally {

            uploadButton.disabled = false;
            uploadButton.innerHTML = '<i class="fas fa-upload"></i> Upload Photo';

        }

    });


    // INITIALIZE
    async function initializeGallery() {

        try {

            db = await openDatabase();
            await displayPhotos();

        } catch (error) {

            console.error("Database error:", error);
            showMessage("Gallery database could not be opened.", "red");

        }

    }

    initializeGallery();

});
