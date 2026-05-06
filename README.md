# 🎬 Cinema Ticket Reservation System

This project is an interactive cinema seat reservation application developed to enhance my skills in JavaScript (Vanilla JS), specifically focusing on DOM manipulation and browser data storage (`localStorage`).

## 🔗 Live Demo
You can check out the live version of the project here:  
**[Cinema Seat Reservation](https://cinema-seat-reservation.vercel.app/)**

## 🚀 Project Purpose
This repository serves as an educational practice project created purely for self-improvement and a deeper understanding of core JavaScript mechanics. It provides hands-on experience with event listeners, array methods, and persistent data management within the browser environment.

## 🌟 Key Features
* **Dynamic Seat Selection:** Users can select or deselect available seats. Pre-booked (reserved) seats are disabled and cannot be interacted with.
* **Movie Selection & Dynamic Pricing:** As different movies are selected from the dropdown menu, the total reservation cost is calculated and updated instantly based on the specific ticket price.
* **Advanced Local Storage Support:** Selected seats and movie preferences are saved to the browser's `localStorage`. The application state persists seamlessly even if the page is refreshed or closed.
* **Movie-Specific State Management:** The seating arrangement is saved independently for each movie. Seating data for "Movie A" does not conflict with "Movie B"; switching between movies dynamically retrieves and renders the specific saved seats for that selection.

## 🛠️ Technologies Used
* **HTML5:** Semantic structure and page layout.
* **CSS3:** Flexbox architecture, UI design, hover effects, and conditional styling based on seat status (available, reserved, selected).
* **JavaScript (ES6+):** DOM manipulation, event listeners (`click`, `change`), Array methods (`map`, `forEach`, `indexOf`), and state management using JSON formatted data via `localStorage`.

## 📂 Installation & Usage
This project requires no package managers or server-side configurations. It runs entirely in the browser.
1. Clone or download the repository files to your local machine.
2. Open the `index.html` file in any modern web browser (e.g., Chrome, Firefox, Safari).
3. Select a movie from the dropdown menu, click on available seats, and explore the system!

---
*Developer:* **Efe Arda Kaplan**
