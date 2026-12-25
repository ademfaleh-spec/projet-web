const themeToggle = document.getElementById("theme-toggle");
const backToTopBtn = document.getElementById("back-to-top");
const skillFills = document.querySelectorAll(".skill-fill");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

// 1. Mode sombre / clair
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
});

// 2. Bouton retour en haut
window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 3. Animation des barres de compétences
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    skillFills.forEach((bar) => {
      bar.style.width = bar.dataset.level;
    });
  }, 150);
});

// 4. Validation du formulaire de contact
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  formFeedback.classList.remove("error", "success");

  if (!name || !email || !message) {
    formFeedback.textContent = "Veuillez remplir tous les champs.";
    formFeedback.classList.add("error");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formFeedback.textContent = "Veuillez saisir une adresse e-mail valide.";
    formFeedback.classList.add("error");
    return;
  }

  formFeedback.textContent = `Merci ${name}, votre message a bien été envoyé (simulation).`;
  formFeedback.classList.add("success");
  contactForm.reset();
});
