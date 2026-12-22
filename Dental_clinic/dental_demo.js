    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      }
    });

    document.querySelector("#booking-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.querySelector("#form-message");
      message.textContent = event.currentTarget.dataset.confirmation
        || "Thanks! This demo form is ready to connect to the clinic’s appointment system.";
      message.classList.add("visible");
    });
