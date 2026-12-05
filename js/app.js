/* App — main entry point. Assembles slides, mounts content, starts presentation. */

import { $ } from "./utilities.js";
import { initNavigation, goTo, getCurrent, getTotal } from "./navigation.js";
import { ALL_SLIDES } from "../slides/index.js";
import { disposeAllSims } from "./sim.js";

const container = $("#slideContainer");

// Register all slides in order (matches PRD slide index)
const SLIDES = [...ALL_SLIDES].sort((a, b) => a.order - b.order);

// Mount a slide by rendering its HTML into the container
const mountSlide = (slide) => {
  disposeAllSims(); // hentikan timer simulasi slide sebelumnya
  container.innerHTML = "";
  const el = document.createElement("div");
  el.className = "slide";
  el.id = `slide-${String(slide.id).padStart(2, "0")}`;
  el.innerHTML = slide.render();
  container.appendChild(el);
  el.classList.add("current");

  if (typeof slide.mount === "function") {
    try {
      slide.mount(el);
    } catch (error) {
      console.error(`Gagal memuat slide "${slide.title}":`, error);
      el.innerHTML = `
        <div class="slide-content" style="align-items:center;justify-content:center;text-align:center;">
          <h2 class="text-slide-title">Slide tidak dapat ditampilkan</h2>
          <p class="text-body">Gunakan tombol navigasi atau daftar isi untuk melanjutkan presentasi.</p>
        </div>
      `;
    }
  }

  // Apply staggered reveal to elements that declare --stagger-delay
  el.querySelectorAll("[style*='--stagger-delay']").forEach((node) => {
    node.classList.add("stagger");
  });
};

// Initialize everything once
const init = () => {
  // Add TOC and Help buttons to nav (they exist in HTML)
  initNavigation(SLIDES, {
    onChange: (index, animate) => {
      const slide = SLIDES[index];
      mountSlide(slide);
      // Run any entrance behavior
      if (typeof slide.onEnter === "function") {
        try {
          slide.onEnter();
        } catch (error) {
          console.error(`Gagal menjalankan onEnter slide "${slide.title}":`, error);
        }
      }
    },
  });
  goTo(0);
};

// Expose globally for console debugging
window.__presentation = {
  goTo,
  next: () => goTo(getCurrent() + 1),
  prev: () => goTo(getCurrent() - 1),
  getCurrent,
  getTotal,
};

init();