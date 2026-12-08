const tableBody = document.querySelector("tbody");
const rowTemplate = document.querySelector("#photo-row");
const summary = document.querySelector("#catalog-summary");
const statusMessage = document.querySelector("#catalog-status");

function renderPhoto(photo, index) {
    const row = rowTemplate.content.firstElementChild.cloneNode(true);
    const [number, preview, title, mission, category, year] = row.cells;
    const image = preview.querySelector("img");
    const titleLink = title.querySelector("a");
    const categoryLink = category.querySelector("a");

    number.textContent = String(index + 1).padStart(2, "0");
    image.src = photo.preview;
    image.alt = photo.title;
    titleLink.href = photo.url;
    titleLink.textContent = photo.title;
    mission.textContent = photo.mission;
    categoryLink.href = photo.categoryUrl;
    categoryLink.textContent = photo.category;
    year.textContent = photo.year;
    return row;
}

async function loadPhotos() {
    try {
        const response = await fetch("http://127.0.0.1:8000/photos", {
            cache: "no-store",
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const { data: photos } = await response.json();
        const rows = photos.map(renderPhoto);
        const categories = new Set(photos.map(photo => photo.category));
        tableBody.replaceChildren(...rows);
        summary.textContent = `${photos.length} photos · ${categories.size} categories`;
        statusMessage.textContent = "";
    } catch (error) {
        console.error("Could not load photos:", error);
        statusMessage.textContent = "Could not load photos. The catalog will retry in 5 minutes.";
    }
}

loadPhotos();
setInterval(loadPhotos, 5 * 60 * 1000);
