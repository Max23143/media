const token = localStorage.getItem("token");

const welcomeText = document.getElementById("welcomeText");
const myMediaGrid = document.getElementById("myMediaGrid");
const message = document.getElementById("message");
const logoutButton = document.getElementById("logoutButton");

if (!token) {
    window.location.href = "login.html";
}

async function loadUser() {
    try {
        const response = await fetch("/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "login.html";
            return;
        }

        welcomeText.textContent = `Welcome, ${data.user.name}`;
    } catch (error) {
        message.textContent = "Could not load user.";
        console.error(error);
    }
}

async function loadMyMedia() {
    try {
        const response = await fetch("/api/media/my-media", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const mediaItems = await response.json();

        if (!response.ok) {
            message.textContent = mediaItems.message || "Could not load your media.";
            return;
        }

        displayMyMedia(mediaItems);
    } catch (error) {
        message.textContent = "Could not load your media.";
        console.error(error);
    }
}

function displayMyMedia(mediaItems) {
    myMediaGrid.innerHTML = "";

    if (mediaItems.length === 0) {
        myMediaGrid.innerHTML = "<p>You have not uploaded anything yet.</p>";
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

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteMedia(item._id);
        });

        card.appendChild(mediaElement);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(deleteButton);

        myMediaGrid.appendChild(card);
    });
}

async function deleteMedia(mediaId) {
    try {
        const response = await fetch(`/api/media/${mediaId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message || "Delete failed";
            return;
        }

        loadMyMedia();
    } catch (error) {
        message.textContent = "Could not delete media.";
        console.error(error);
    }
}

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
});

loadUser();
loadMyMedia();