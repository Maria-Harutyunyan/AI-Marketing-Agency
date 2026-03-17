const buttons = document.querySelectorAll(".btn");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

// smoothing scroll (buttons)
buttons.forEach((button) => {
  const handleClick = () => {
    const target = button.getAttribute("data-target");
    if (target) {
      const section = document.querySelector(target);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  button.addEventListener("click", handleClick);

  // keyboard support
  button.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  });
});

// menu toggle
if (menuToggle && navLinks) {
  menuToggle.setAttribute("tabindex", "0");

  const toggleMenu = () => {
    navLinks.classList.toggle("active");
  };

  menuToggle.addEventListener("click", toggleMenu);

  menuToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu();
    }
  });

  // ESC closes menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navLinks.classList.remove("active");
    }
  });
}

// form handling
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const text = document.getElementById("message").value.trim();

    if (!name || !email || !text) {
      message.style.color = "red";
      message.textContent = "Please fill all fields.";
      return;
    }

    message.style.color = "lightgreen";
    message.textContent = "Thank you! Your message has been sent.";

    form.reset();
  });

  // better Enter behavior
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      e.preventDefault();

      // safer fallback
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }
    }
  });
}
