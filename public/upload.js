const token = localStorage.getItem("token");

const uploadForm = document.getElementById("uploadForm");
const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput");
const mediaInput = document.getElementById("mediaInput");
const message = document.getElementById("message");

if (!token) {
    window.location.href = "login.html";
}

uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const file = mediaInput.files[0];

    if (!title) {
        message.textContent = "Title is required.";
        return;
    }

    if (!file) {
        message.textContent = "Please choose an image or video.";
        return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("media", file);

    try {
        message.textContent = "Uploading... Please wait.";
        message.classList.remove("success");

        const response = await fetch("/api/media/upload", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message || "Upload failed";
            return;
        }

        message.textContent = "Upload successful. Redirecting to dashboard...";
        message.classList.add("success");

        uploadForm.reset();

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1200);
    } catch (error) {
        message.textContent = "Could not upload media.";
        console.error(error);
    }
});