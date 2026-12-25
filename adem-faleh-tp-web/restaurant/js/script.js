const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const reservationForm = document.getElementById("reservation-form");
const resFeedback = document.getElementById("res-feedback");

// Menu hamburger responsive
hamburgerBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

// Fermer le menu mobile après clic sur un lien
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Validation du formulaire de réservation
reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const date = document.getElementById("res-date").value;
  const guests = Number(document.getElementById("guests").value);

  resFeedback.classList.remove("error", "success");

  if (!name || !date || !guests || guests < 1) {
    resFeedback.textContent = "Veuillez renseigner votre nom, une date valide et le nombre de personnes.";
    resFeedback.classList.add("error");
    return;
  }

  resFeedback.textContent = `Merci ${name} ! Votre table pour ${guests} personne(s) le ${date} est réservée.`;
  resFeedback.classList.add("success");
  reservationForm.reset();
});
