document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "");
      const message = String(data.get("message") || "").trim();
      const status = document.getElementById("formStatus");
      if (!name || !email || !service || !message) {
        status.textContent = "Please complete all fields before preparing your email.";
        status.classList.add("error");
        return;
      }
      const subject = encodeURIComponent("Website enquiry: " + service);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nService: " + service + "\n\nProject details:\n" + message
      );
      status.textContent = "Your email app should open with the enquiry details. Add your real business email address in contact.html before publishing.";
      status.classList.remove("error");
      window.location.href = "mailto:hello@datavisionanalytics.example?subject=" + subject + "&body=" + body;
    });
  }
});