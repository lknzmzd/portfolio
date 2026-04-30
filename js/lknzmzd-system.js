(function () {
  "use strict";

  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const themeButton = document.getElementById("theme-button");
  const themeButtonText = document.getElementById("theme-button-text");
  const savedTheme = localStorage.getItem("lkn-theme");

  function setTheme(mode) {
    const isLight = mode === "light";
    body.classList.toggle("light-mode", isLight);
    localStorage.setItem("lkn-theme", isLight ? "light" : "dark");

    if (themeToggle) themeToggle.checked = isLight;
    if (themeButton) themeButton.setAttribute("aria-pressed", String(isLight));
    if (themeButtonText) themeButtonText.textContent = isLight ? "Light mode" : "Dark mode";
  }

  setTheme(savedTheme === "light" ? "light" : "dark");

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(body.classList.contains("light-mode") ? "dark" : "light");
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("change", function () {
      setTheme(themeToggle.checked ? "light" : "dark");
    });
  }

  document.querySelectorAll("[data-nav-jump]").forEach((el) => {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      const section = el.getAttribute("data-nav-jump");
      const target = document.querySelector(`[data-section="${section}"]`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll('#colorlib-main-menu a[data-nav-section]').forEach((el) => {
    el.addEventListener("click", function () {
      const nav = document.getElementById("navbar");
      if (nav && nav.classList.contains("in") && window.jQuery) {
        window.jQuery(nav).collapse("hide");
      }
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".system-card, .project-card, .capability-card, .contact-card, .flow-node, .education-card");
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  revealItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(12px)";
    item.style.transition = "opacity .5s ease, transform .5s ease, border-color .2s ease, background .2s ease";
    if (observer) observer.observe(item);
    else {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }
  });

  const style = document.createElement("style");
  style.textContent = `
    .is-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
})();
