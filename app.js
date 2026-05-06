const container = document.querySelector(".container");
const count = document.querySelector("#count");
const amount = document.querySelector("#amount");
const select = document.querySelector("#movie");
const seats = document.querySelectorAll(".seat:not(.reserved)");

getFromLocalStorage();
calculateTotal();

container.addEventListener("click", (e) => {
    if (e.target.classList.contains("seat") && !(e.target.classList.contains("reserved"))) {
        e.target.classList.toggle("selected");
        calculateTotal();
    }
})

select.addEventListener("change", (e) => {
    document.querySelectorAll(".seat.selected").forEach(seat => {
        seat.classList.remove("selected");
    });

    loadSeatsForCurrentMovie();

    calculateTotal();
})

function calculateTotal() {
    const selectedSeats = document.querySelectorAll(".seat.selected");
    const selectedSeatsArr = [];
    const seatsArr = [];

    selectedSeats.forEach((seat) => {
        selectedSeatsArr.push(seat)
    })

    seats.forEach((seat) => {
        seatsArr.push(seat);
    })

    let selectedSeatIndexs = selectedSeatsArr.map((seat) => {
        return seatsArr.indexOf(seat);
    })

    let selectedSeatCount = document.querySelectorAll(".seat.selected").length;
    count.innerText = selectedSeatCount;
    amount.innerText = selectedSeatCount * select.value;

    saveToLocalStorage(selectedSeatIndexs)
}

function getFromLocalStorage() {
    const selectedMovieIndex = localStorage.getItem("selectedMovieIndex");

    if (selectedMovieIndex != null) {
        select.selectedIndex = selectedMovieIndex;
    }

    loadSeatsForCurrentMovie();
}

function loadSeatsForCurrentMovie() {
    const selectedSeats = JSON.parse(localStorage.getItem(`selectedSeats-${select.value}`));

    if (selectedSeats != null && selectedSeats.length > 0) {
        seats.forEach((seat, index) => {
            if (selectedSeats.indexOf(index) > -1) {
                seat.classList.add("selected");
            }
        })
    }
}

function saveToLocalStorage(indexs) {
    localStorage.setItem(`selectedSeats-${select.value}`, JSON.stringify(indexs));
    localStorage.setItem("selectedMovieIndex", select.selectedIndex);
}