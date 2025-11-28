// js/main.js
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Smooth scroll for nav links
  document.querySelectorAll(".nav a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Theme toggle with localStorage
  const themeToggle = document.getElementById("themeToggle");
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "light") {
    document.body.classList.add("light");
    if (themeToggle) themeToggle.textContent = "Dark Mode";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light");
      const isLight = document.body.classList.contains("light");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
    });
  }

  // Cursor tracking
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorCoords = document.getElementById("cursorCoords");
  document.addEventListener("mousemove", e => {
    if (cursorDot) {
      cursorDot.style.left = e.clientX + "px";
      cursorDot.style.top = e.clientY + "px";
    }
    if (cursorCoords) {
      cursorCoords.textContent = `Cursor: (x: ${e.clientX}, y: ${e.clientY})`;
    }
  });

  // Project "View Details" dynamic content
  document.querySelectorAll(".project-card .view-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".project-card");
      if (!parent) return;

      let details = parent.querySelector(".project-details");
      if (details) {
        details.remove();
        btn.textContent = "View Details";
        return;
      }

      details = document.createElement("div");
      details.className = "project-details";
      details.style.marginTop = "8px";
      details.style.fontSize = "0.85rem";
      details.style.color = "#9ca3af";

      const title = parent.querySelector("h3")?.textContent || "";
      let extraText = "Tech stack: HTML, CSS, JS, PHP, MySQL.";
      if (title.includes("AutoContext")) {
        extraText = "Tech stack: Python, Transformers, Random Forest, REST API. Role: Model design, evaluation, report.";
      } else if (title.includes("Virtual BuildMart")) {
        extraText = "Tech stack: HTML, CSS, JS, PHP, MySQL. Features: Product catalog, contractor listing, virtual tours.";
      }

      details.textContent = extraText;
      parent.appendChild(details);
      btn.textContent = "Hide Details";
    });
  });

  // USN Validation (widget)
  const usnForm = document.getElementById("usnForm");
  const usnInput = document.getElementById("usnInput");
  const usnMessage = document.getElementById("usnMessage");
  const usnRegex = /^4MC\d{2}[A-Z]{2}\d{3}$/;

  if (usnForm && usnInput && usnMessage) {
    usnForm.addEventListener("submit", e => {
      e.preventDefault();
      const value = usnInput.value.trim().toUpperCase();
      if (usnRegex.test(value)) {
        usnMessage.textContent = "Valid USN ✅";
        usnMessage.style.color = "#22c55e";
        const display = document.getElementById("studentUsnDisplay");
        if (display) display.textContent = value;
      } else {
        usnMessage.textContent = "Invalid USN. Expected format: 4MC23CS001";
        usnMessage.style.color = "#f97373";
      }
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      let valid = true;

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const subject = document.getElementById("subject");
      const message = document.getElementById("message");
      const contactUsn = document.getElementById("contactUsn");

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const subjectError = document.getElementById("subjectError");
      const messageError = document.getElementById("messageError");
      const contactUsnError = document.getElementById("contactUsnError");

      if (name && nameError) {
        if (name.value.trim().length < 3) {
          nameError.textContent = "Name should be at least 3 characters.";
          valid = false;
        } else {
          nameError.textContent = "";
        }
      }

      if (email && emailError) {
        const emailVal = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailVal)) {
          emailError.textContent = "Enter a valid email address.";
          valid = false;
        } else {
          emailError.textContent = "";
        }
      }

      if (subject && subjectError) {
        if (subject.value.trim().length < 5) {
          subjectError.textContent = "Subject should have at least 5 characters.";
          valid = false;
        } else {
          subjectError.textContent = "";
        }
      }

      if (message && messageError) {
        if (message.value.trim().length < 10) {
          messageError.textContent = "Message should have at least 10 characters.";
          valid = false;
        } else {
          messageError.textContent = "";
        }
      }

      if (contactUsn && contactUsnError && contactUsn.value.trim() !== "") {
        const v = contactUsn.value.trim().toUpperCase();
        if (!usnRegex.test(v)) {
          contactUsnError.textContent = "USN invalid. Example: 4MC23CS001";
          valid = false;
        } else {
          contactUsnError.textContent = "";
        }
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }
});
