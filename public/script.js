const mediaGrid = document.getElementById("mediaGrid");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const searchButton = document.getElementById("searchButton");

async function loadPublicMedia() {
    try {
        const search = searchInput.value.trim();
        const type = typeFilter.value;

        let url = "/api/media?";

        if (search) {
            url += `search=${encodeURIComponent(search)}&`;
        }

        if (type) {
            url += `type=${encodeURIComponent(type)}&`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to load media");
        }

        const mediaItems = await response.json();

        displayMedia(mediaItems);
    } catch (error) {
        message.textContent = "Could not load media.";
        console.error(error);
    }
}

function displayMedia(mediaItems) {
    mediaGrid.innerHTML = "";

    if (mediaItems.length === 0) {
        mediaGrid.innerHTML = "<p>No media found.</p>";
        return;
    }

    mediaItems.forEach((item) => {
        const card = document.createElement("div");
        card.className = "media-card";

        const mediaElement = item.mediaType === "video"
            ? document.createElement("video")
            : document.createElement("img");

        if (item.mediaType === "video") {
            mediaElement.controls = true;
        }

        mediaElement.src = item.mediaUrl;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description || "No description";

        const uploadedBy = document.createElement("p");
        uploadedBy.className = "media-meta";
        uploadedBy.textContent = item.uploadedBy
            ? `Uploaded by ${item.uploadedBy.name}`
            : "Uploaded by unknown user";

        card.appendChild(mediaElement);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(uploadedBy);

        mediaGrid.appendChild(card);
    });
}

searchButton.addEventListener("click", loadPublicMedia);

loadPublicMedia();