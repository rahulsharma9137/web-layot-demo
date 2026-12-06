const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const gallery = document.querySelector("#photo-gallery");
const portraits = [
  "WhatsApp Image 2026-12-04 at 7.26.17 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.18 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.18 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.18 PM (3).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.18 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.19 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.19 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.19 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.20 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.20 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.21 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.21 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.21 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.22 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.22 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.26 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.27 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.27 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.27 PM (3).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.28 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.28 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.28 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.29 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.29 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.30 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.30 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.30 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.31 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.31 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.31 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.32 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.32 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.33 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.33 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.33 PM (3).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.33 PM.jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.34 PM (1).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.34 PM (2).jpeg",
  "WhatsApp Image 2026-12-04 at 7.26.34 PM.jpeg"
];

if (gallery) {
  portraits.forEach((fileName, index) => {
    const tile = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");

    tile.className = "photo-tile";
    image.src = `image%20girl/${encodeURIComponent(fileName)}`;
    image.alt = `Velvet Hour portrait ${index + 1}`;
    image.loading = "lazy";
    caption.textContent = `VELVET HOUR · ${String(index + 1).padStart(2, "0")}`;

    tile.append(image, caption);
    gallery.append(tile);
  });
}