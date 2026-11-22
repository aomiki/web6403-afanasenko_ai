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

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const vote = new PhotoVote(
        data.get("photo"),
        Number(data.get("rating")),
        data.get("comment")
    );
    vote.print();

    statusMessage.textContent = "Thanks for voting!";
    form.reset();
});
