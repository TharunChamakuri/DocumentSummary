const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("customFileInput");
const fileDisplay = document.getElementById("selectedFile");
const form = document.getElementById("summaryForm");

const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];

uploadArea.addEventListener("click", () => fileInput.click());

uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadArea.classList.add("drag-hover");
});

uploadArea.addEventListener("dragleave", () => {
    uploadArea.classList.remove("drag-hover");
});

uploadArea.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadArea.classList.remove("drag-hover");
    if (e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (!allowedTypes.includes(file.type)) {
            alert("Only PDF and image files (PNG, JPG, JPEG) are allowed!");
            fileInput.value = "";
            fileDisplay.textContent = "";
            return;
        }
        fileInput.files = e.dataTransfer.files;
        fileDisplay.textContent = "Selected file: " + file.name;
    }
});

fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        if (!allowedTypes.includes(file.type)) {
            alert("Only PDF and image files (PNG, JPG, JPEG) are allowed!");
            fileInput.value = "";
            fileDisplay.textContent = "";
        } else {
            fileDisplay.textContent = "Selected file: " + file.name;
        }
    }
});

form.addEventListener("submit", (e) => {
    if (!fileInput.files.length) {
        e.preventDefault();
        alert("Please select a file before summarizing.");
    }
});
