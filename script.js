// THE CRINE HOTEL — navigation, enquiry form and subtle reveal effects
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// Do not allow a check-out date earlier than the check-in date.
const arrivalInput = document.getElementById("arrivalDate");
const departureInput = document.getElementById("departureDate");

if (arrivalInput && departureInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  arrivalInput.min = localToday;
  departureInput.min = localToday;

  arrivalInput.addEventListener("change", () => {
    departureInput.min = arrivalInput.value || localToday;
    if (departureInput.value && departureInput.value < arrivalInput.value) {
      departureInput.value = "";
    }
  });
}

// Room cards can pre-select the room in the enquiry form.
document.querySelectorAll("[data-room]").forEach((link) => {
  link.addEventListener("click", () => {
    const roomSelect = document.getElementById("roomType");
    if (roomSelect) roomSelect.value = link.dataset.room;
  });
});

// Prepare the reservation enquiry in WhatsApp. The guest must press Send in WhatsApp.
const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const arrival = document.getElementById("arrivalDate").value;
    const departure = document.getElementById("departureDate").value;
    const room = document.getElementById("roomType").value || "Not specified";
    const guests = document.getElementById("guestCount").value;
    const message = document.getElementById("guestMessage").value.trim();

    if (departure && arrival && departure <= arrival) {
      document.getElementById("formStatus").textContent =
        "Please choose a check-out date that is after your check-in date.";
      departureInput.focus();
      return;
    }

    const enquiry = [
      "Hello The Crine Hotel,",
      "",
      "I would like to make a reservation enquiry.",
      "",
      `Full name: ${name}`,
      `Phone number: ${phone}`,
      `Check-in: ${arrival}`,
      `Check-out: ${departure || "Not specified"}`,
      `Room preference: ${room}`,
      `Number of guests: ${guests}`,
      `Message: ${message || "None"}`,
      "",
      "Please let me know the availability and rates. Thank you."
    ].join("\n");

    const whatsappUrl = `https://wa.me/254768906157?text=${encodeURIComponent(enquiry)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    document.getElementById("formStatus").textContent =
      "WhatsApp has opened with your enquiry. Review it and press Send to contact the hotel.";
  });
}

// Gentle entrance effects, with a fallback for browsers without IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
