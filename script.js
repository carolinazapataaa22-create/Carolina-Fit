// Número de WhatsApp en formato internacional, sin espacios ni signos.
const WHATSAPP_NUMBER = "5491136248844";

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  const message = link.dataset.message || "Hola Carolina, quiero información sobre Carolina Fit.";
  link.href = whatsappUrl(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name");
  const goal = data.get("goal");
  const modality = data.get("modality");
  const message = data.get("message");
  const text = [
    `Hola Carolina, soy ${name}.`,
    `Mi objetivo: ${goal}.`,
    `Me interesa: ${modality}.`,
    message ? `Quiero contarte: ${message}` : ""
  ].filter(Boolean).join("\n");
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
