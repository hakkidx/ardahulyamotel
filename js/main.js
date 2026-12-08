/* Arda Hülya Motel & Deep Restaurant — vanilla JS */

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23efe9df'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%237b7266' font-family='sans-serif' font-size='14'%3EGörsel mevcut değil%3C/text%3E%3C/svg%3E";

document.addEventListener("DOMContentLoaded", () => {
  /* ---- Image error fallback: never show broken icons ---- */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== PLACEHOLDER) {
        img.src = PLACEHOLDER;
        img.alt = img.alt || "Görsel mevcut değil";
      }
    });
  });

  /* ---- Mobile menu drawer ---- */
  const toggle = document.querySelector(".menu-toggle");
  const navList = document.querySelector(".nav-list");
  if (toggle && navList) {
    toggle.addEventListener("click", () => {
      const open = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Lightbox ---- */
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = document.querySelector(".lightbox img");
  const lightboxCap = document.querySelector(".lightbox .cap");
  const lightboxClose = document.querySelector(".lightbox .close");

  if (lightbox) {
    document.querySelectorAll(".gallery-item img").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || "";
        if (lightboxCap) lightboxCap.textContent = img.alt || "";
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  /* ---- Menu category tabs (deep-restaurant.html) ---- */
  const menuGrid = document.querySelector("#menu-grid");
  const tabButtons = document.querySelectorAll(".menu-tabs button");
  if (menuGrid && tabButtons.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-category");

        tabButtons.forEach((b) => {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });

        menuGrid.querySelectorAll(".menu-card").forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (category === "all" || cardCategory === category) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }
});