const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
const backToTopButton = document.querySelector(".back-to-top");
const revealElements = document.querySelectorAll(".reveal");
const contactForm = document.querySelector("#contact-form");
const currentYear = document.querySelector("#current-year");

function toggleHeaderState() {
  const isScrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", isScrolled);
  backToTopButton.classList.toggle("visible", window.scrollY > 480);
}

function closeMenu() {
  navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!siteNav.classList.contains("is-open")) {
    return;
  }

  const clickedInsideMenu = siteNav.contains(event.target);
  const clickedToggle = navToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMenu();
  }
});

window.addEventListener("scroll", toggleHeaderState, { passive: true });
window.addEventListener("load", toggleHeaderState);

backToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -60px 0px",
  }
);

revealElements.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 60, 240)}ms`;
  revealObserver.observe(element);
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  const whatsappNumber = "5500000000000";
  const text = encodeURIComponent(
    [
      "Olá, gostaria de agendar um atendimento na Maison Solea.",
      "",
      `Nome: ${name || ""}`,
      `Telefone: ${phone || ""}`,
      `E-mail: ${email || ""}`,
      `Mensagem: ${message || ""}`,
    ].join("\n")
  );

  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener");
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
