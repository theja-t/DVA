document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    const closeMenu = () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector("span").textContent = "☰";
    };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector("span").textContent = open ? "×" : "☰";
      if (open) links.querySelector("a").focus();
    });
    document.addEventListener("keydown", event => {
      if (!links.classList.contains("open")) return;
      if (event.key === "Escape") {
        closeMenu();
        toggle.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [toggle, ...links.querySelectorAll("a")].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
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
      status.textContent = "Your email app should open with the enquiry details.";
      status.classList.remove("error");
      window.location.href = "mailto:tejat16179@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
});