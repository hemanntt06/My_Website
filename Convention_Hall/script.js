const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }
});

document.querySelector("#event-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  message.textContent = "Thanks for getting in touch. This demo form does not send or store your details. Connect it to the venue’s enquiry system before publishing.";
  message.classList.add("visible");
});
