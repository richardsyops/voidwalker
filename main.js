"use strict";

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

function setNavigationOpen(open) {
  if (!hamburger || !navLinks) return;
  navLinks.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    setNavigationOpen(hamburger.getAttribute("aria-expanded") !== "true");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavigationOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavigationOpen(false);
  });
}

const revealElements = document.querySelectorAll(
  ".skill-card, .project-card, .service-card, .stat-item, .about-text, .about-details",
);

const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  revealElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "none";
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
