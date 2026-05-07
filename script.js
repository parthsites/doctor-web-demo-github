const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelector("#appointmentForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const concern = data.get("concern");
  const message = data.get("message").trim();

  const text = [
    "Namaste Dr Sachdeva, I want to book an appointment.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Concern: ${concern}`,
    message ? `Message: ${message}` : ""
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/919860584365?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  document.querySelector("#formNote").textContent = "Your WhatsApp message is ready to send.";
  form.reset();
});
