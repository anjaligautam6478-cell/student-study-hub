function searchSubjects() {

    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.querySelectorAll(".subject-container .card");

    cards.forEach(function(card) {

        let subject = card.innerText.toLowerCase();

        if (subject.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}