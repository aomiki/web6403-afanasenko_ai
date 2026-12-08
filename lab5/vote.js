class PhotoVote {
    constructor(photo, rating, comment) {
        this.photo = photo;
        this.rating = rating;
        this.comment = comment;
    }

    print() {
        console.table({
            Photo: this.photo,
            Rating: this.rating,
            Comment: this.comment
        });
    }
}

const form = document.querySelector(".vote-form");
const statusMessage = document.querySelector("#confirmation");
const submitButton = form.querySelector('button[type="submit"]');
const { photo, rating, comment } = form.elements;
const photoHint = document.querySelector("#photo-hint");
const ratingHint = document.querySelector("#rating-hint");
const commentHint = document.querySelector("#comment-hint");

function validatePhoto() {
    const valid = photo.validity.valid;
    photoHint.textContent = valid ? "" : "Choose a photo.";
    return valid;
}

function validateRating() {
    const valid = rating.value !== "";
    ratingHint.textContent = valid ? "" : "Choose a rating from 1 to 5.";
    return valid;
}

function validateComment() {
    const length = comment.value.length;
    const valid = length <= comment.maxLength;
    commentHint.textContent = valid
        ? `${length} / ${comment.maxLength} characters`
        : `Use at most ${comment.maxLength} characters.`;
    return valid;
}

photo.addEventListener("change", validatePhoto);
for (const option of rating) {
    option.addEventListener("change", validateRating);
}
comment.addEventListener("input", validateComment);

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (submitButton.disabled) {
        return;
    }

    statusMessage.textContent = "";
    const validPhoto = validatePhoto();
    const validRating = validateRating();
    const validComment = validateComment();
    if (!validPhoto || !validRating || !validComment) {
        return;
    }

    const vote = new PhotoVote(photo.value, Number(rating.value), comment.value);
    submitButton.disabled = true;
    try {
        const response = await fetch("http://127.0.0.1:8000/votes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(vote),
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        vote.print();
        form.reset();
        validateComment();
        statusMessage.textContent = "Thanks for voting!";
    } catch (error) {
        console.error("Could not send vote:", error);
        statusMessage.textContent = "Could not send your vote. Try again.";
    } finally {
        submitButton.disabled = false;
    }
});
