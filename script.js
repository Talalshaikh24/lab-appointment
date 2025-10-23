const form = document.getElementById("appointmentForm");
const bookingsContainer = document.getElementById("bookingsContainer");
const adminBookings = document.getElementById("adminBookings");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const searchBox = document.getElementById("searchBox");
const adminSearch = document.getElementById("adminSearch");
const themeToggle = document.getElementById("themeToggle");

const loginPopup = document.getElementById("loginPopup");
const loginBtn = document.getElementById("loginBtn");
const cancelLogin = document.getElementById("cancelLogin");
const adminPass = document.getElementById("adminPass");
const userSection = document.getElementById("userSection");
const adminSection = document.getElementById("adminSection");
const logoutBtn = document.getElementById("logoutBtn");
const adminBtn = document.getElementById("adminBtn");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const ADMIN_PASSWORD = "lab123";

// Display Bookings
function displayBookings(filter = "") {
  bookingsContainer.innerHTML = "";
  const filtered = bookings.filter(
    b => b.name.toLowerCase().includes(filter.toLowerCase()) ||
         b.test.toLowerCase().includes(filter.toLowerCase())
  );
  if (filtered.length === 0) {
    bookingsContainer.innerHTML = "<p>No bookings found.</p>";
    return;
  }
  filtered.forEach((b, i) => {
    const card = document.createElement("div");
    card.classList.add("booking-card", "fade-in");
    card.innerHTML = `
      <div>
        <strong>${b.name}</strong><br>${b.test} | ${b.date} | ${b.time}<br>📞 ${b.phone}
      </div>
      <button class="btn danger small" onclick="deleteBooking(${i})">Cancel</button>
    `;
    bookingsContainer.appendChild(card);
  });
}

// Display Admin Bookings
function displayAdminBookings(filter = "") {
  adminBookings.innerHTML = "";
  const filtered = bookings.filter(
    b => b.name.toLowerCase().includes(filter.toLowerCase()) ||
         b.test.toLowerCase().includes(filter.toLowerCase()) ||
         b.phone.includes(filter)
  );
  if (filtered.length === 0) {
    adminBookings.innerHTML = "<p>No bookings available.</p>";
    return;
  }
  filtered.forEach((b, i) => {
    const card = document.createElement("div");
    card.classList.add("booking-card", "fade-in");
    card.innerHTML = `
      <div>
        <strong>${b.name}</strong> (${b.phone})<br>${b.test} | ${b.date} | ${b.time}
      </div>
      <button class="btn danger small" onclick="deleteBooking(${i}, true)">Delete</button>
    `;
    adminBookings.appendChild(card);
  });
}

// Add Booking
form.addEventListener("submit", e => {
  e.preventDefault();
  const booking = {
    name: form.name.value,
    phone: form.phone.value,
    test: form.test.value,
    date: form.date.value,
    time: form.time.value
  };
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  form.reset();
  popup.style.display = "flex";
  displayBookings();
});

// Delete Booking
function deleteBooking(i, admin = false) {
  bookings.splice(i, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  admin ? displayAdminBookings() : displayBookings();
}

// Popup
closePopup.addEventListener("click", () => popup.style.display = "none");

// Search
searchBox.addEventListener("input", e => displayBookings(e.target.value));
adminSearch.addEventListener("input", e => displayAdminBookings(e.target.value));

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// Admin Login Flow
adminBtn.addEventListener("click", () => loginPopup.style.display = "flex");
cancelLogin.addEventListener("click", () => loginPopup.style.display = "none");

loginBtn.addEventListener("click", () => {
  if (adminPass.value === ADMIN_PASSWORD) {
    loginPopup.style.display = "none";
    userSection.classList.add("hidden");
    adminSection.classList.remove("hidden");
    displayAdminBookings();
  } else {
    alert("❌ Incorrect Password!");
  }
  adminPass.value = "";
});

logoutBtn.addEventListener("click", () => {
  adminSection.classList.add("hidden");
  userSection.classList.remove("hidden");
});

// Initialize
displayBookings();
