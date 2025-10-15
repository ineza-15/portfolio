// script.js
// Small script for toggling mobile nav, smooth scrolling and contact form handling

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-navigation");

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.setAttribute("aria-hidden", String(expanded));
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      // Let the browser handle external links starting with '#!' etc.
      const href = link.getAttribute("href");
      if (!href || href.length === 0 || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: "smooth", block: "start"});
        // Close mobile nav after click (if open)
        navToggle.setAttribute("aria-expanded", "false");
        nav.setAttribute("aria-hidden", "true");
      }
    });
  });

  // Contact form: simple front-end validation and mock "send"
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Basic validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill all fields.";
      status.className = "";
      return;
    }
    // Simulate sending -> reset and show confirmation
    status.textContent = "Sending message…";
    // In a real site you would send to server / email service here
    setTimeout(() => {
      form.reset();
      status.textContent = "Thanks! Your message was sent (demo).";
      setTimeout(()=> status.textContent = "", 4000);
    }, 900);
  });

  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
