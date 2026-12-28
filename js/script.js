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

  // Supabase settings (the publishable key is safe to keep in website code)
  const SUPABASE_URL = "https://fvyjixckrnhfqghzczzu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_aahOq7Bg5p50NoKSiFQtvw_exCWoWb7";
  const OWNER_EMAIL = "tejat16179@gmail.com";

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "");
      const message = String(data.get("message") || "").trim();
      const status = document.getElementById("formStatus");
      const button = form.querySelector("button[type=submit]");
      if (!name || !email || !service || !message) {
        status.textContent = "Please complete all fields before sending your enquiry.";
        status.classList.add("error");
        return;
      }

      button.disabled = true;
      status.textContent = "Sending your enquiry...";
      status.classList.remove("error");

      let saved = false;
      try {
        const response = await fetch(SUPABASE_URL + "/rest/v1/enquiries", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + SUPABASE_KEY,
            "Prefer": "return=minimal"
          },
          body: JSON.stringify({ name, email, service, message })
        });
        saved = response.ok;
      } catch (err) {
        saved = false;
      }

      const subject = encodeURIComponent("Website enquiry: " + service);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nService: " + service + "\n\nProject details:\n" + message
      );

      if (saved) {
        status.textContent = "Thank you! Your enquiry was received. Your email app will open so you can send a copy too.";
        form.reset();
      } else {
        status.textContent = "We could not save your enquiry online, but your email app will open so you can send it directly.";
        status.classList.add("error");
      }
      button.disabled = false;
      window.location.href = "mailto:" + OWNER_EMAIL + "?subject=" + subject + "&body=" + body;
    });
  }
});
