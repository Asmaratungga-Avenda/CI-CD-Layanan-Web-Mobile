/* Navigation — keyboard shortcuts, next/prev, fullscreen, TOC, help (FR-01..FR-06, FR-14) */

import { $, $$, on, escapeHtml } from "./utilities.js";
import { closeModal } from "./modal.js";

let state = {
  current: 0,
  total: 0,
  slides: [],
  fullscreen: false,
  locked: false,
};

let callbacks = {
  onChange: null,
};

export const initNavigation = (slides, opts = {}) => {
  state.slides = slides;
  state.total = slides.length;
  state.current = 0;
  callbacks.onChange = opts.onChange || (() => {});

  bindKeyboard();
  bindNavButtons();
  bindToc();
  bindHelp();
  bindFullscreen();
};

export const goTo = (index, animate = true) => {
  if (state.locked) return;
  index = Math.max(0, Math.min(index, state.total - 1));
  state.current = index;
  $$(".toc-item").forEach((item, i) => {
    item.setAttribute("aria-current", i === index ? "step" : "false");
  });
  callbacks.onChange(index, animate);
  updateCounter();
  updateProgress();
  updateNavButtons();
};

export const next = () => goTo(state.current + 1);
export const prev = () => goTo(state.current - 1);
export const getCurrent = () => state.current;
export const getTotal = () => state.total;
export const setLocked = (v) => {
  state.locked = !!v;
};

const bindKeyboard = () => {
  const handler = (e) => {
    // Don't capture when user is typing in an input/textarea (PRD 3.2)
    const active = document.activeElement;
    const isTyping =
      active &&
      (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.isContentEditable);
    if (isTyping) return;
    // Spasi pada tombol yang sedang fokus = klik tombol, bukan pindah slide
    if (e.key === " " && active && active.tagName === "BUTTON") return;

    switch (e.key) {
      case "ArrowRight":
      case " ":
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
        e.preventDefault();
        prev();
        break;
      case "ArrowUp":
      case "ArrowDown": {
        const slide = document.querySelector(".slide.current");
        const scrollTarget = slide?.querySelector(".slide-content") || slide || window;
        if (scrollTarget && typeof scrollTarget.scrollBy === "function") {
          e.preventDefault();
          scrollTarget.scrollBy({
            top: e.key === "ArrowDown" ? 120 : -120,
            behavior: "smooth",
          });
        }
        break;
      }
      case "Home":
        e.preventDefault();
        goTo(0);
        break;
      case "End":
        e.preventDefault();
        goTo(state.total - 1);
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
      case "Escape":
        closeModalsAndOverlays();
        break;
      case "t":
      case "T":
        toggleToc();
        break;
      case "h":
      case "H":
        toggleHelp();
        break;
    }
  };
  window.addEventListener("keydown", handler);
};

const bindNavButtons = () => {
  const btnPrev = $("#btnPrev");
  const btnNext = $("#btnNext");
  on(btnPrev, "click", () => prev());
  on(btnNext, "click", () => next());
};

const bindToc = () => {
  const btnToc = $("#btnToc");
  const tocOverlay = $("#tocOverlay");
  const btnCloseToc = $("#btnCloseToc");
  const tocList = $("#tocList");

  if (!btnToc) return;

  on(btnToc, "click", toggleToc);
  on(btnCloseToc, "click", () => {
    tocOverlay.hidden = true;
  });
  on(tocOverlay, "click", (e) => {
    if (e.target === tocOverlay) tocOverlay.hidden = true;
  });

  // Build TOC entries
  tocList.innerHTML = state.slides
    .map(
      (s, i) =>
        `<button class="toc-item" type="button" data-index="${i}">
          <span class="toc-number">${String(i + 1).padStart(2, "0")}</span>
          <span class="toc-label">${escapeHtml(s.title)}</span>
        </button>`
    )
    .join("");

  $$(".toc-item").forEach((item) => {
    on(item, "click", () => {
      const idx = Number(item.dataset.index);
      goTo(idx);
      tocOverlay.hidden = true;
    });
  });
};

export const toggleToc = () => {
  $("#tocOverlay").hidden = !$("#tocOverlay").hidden;
};

const bindHelp = () => {
  const btnHelp = $("#btnHelp");
  const helpOverlay = $("#helpOverlay");
  const btnCloseHelp = $("#btnCloseHelp");
  if (!btnHelp) return;
  on(btnHelp, "click", toggleHelp);
  on(btnCloseHelp, "click", () => {
    helpOverlay.hidden = true;
  });
  on(helpOverlay, "click", (e) => {
    if (e.target === helpOverlay) helpOverlay.hidden = true;
  });
};

export const toggleHelp = () => {
  $("#helpOverlay").hidden = !$("#helpOverlay").hidden;
};

const bindFullscreen = () => {
  const btnFs = $("#btnFullscreen");
  if (!btnFs) return;
  on(btnFs, "click", toggleFullscreen);
};

export const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
  updateFullscreenUI();
};

document.addEventListener("fullscreenchange", () => {
  state.fullscreen = !!document.fullscreenElement;
  updateFullscreenUI();
});

const updateFullscreenUI = () => {
  const btnFs = $("#btnFullscreen");
  const icon = btnFs ? btnFs.querySelector("svg") : null;
  if (state.fullscreen) {
    document.documentElement.classList.add("is-fullscreen");
    if (icon) icon.innerHTML = `<path d="M20 12H4M20 18H4M20 6H4M4 12h16M4 18h16M4 6h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    document.documentElement.classList.remove("is-fullscreen");
    if (icon) icon.innerHTML = `<path d="M8 3H5a2 2 0 00-2 2v3M21 3h-3a2 2 0 00-2 2v3M3 16v3a2 2 0 002 2h3M16 21h3a2 2 0 002-2v-3"/>`;
  }
};

const updateCounter = () => {
  $("#currSlide").textContent = state.current + 1;
  $("#totalSlides").textContent = state.total;
};

const updateProgress = () => {
  const pct = ((state.current) / Math.max(state.total - 1, 1)) * 100;
  $("#progressBar").style.width = `${pct}%`;
};

const updateNavButtons = () => {
  $("#btnPrev").disabled = state.current <= 0;
  $("#btnNext").disabled = state.current >= state.total - 1;
};

const closeModalsAndOverlays = () => {
  $("#modalOverlay").hidden = true;
  $("#tocOverlay").hidden = true;
  $("#helpOverlay").hidden = true;
  closeModal();
};