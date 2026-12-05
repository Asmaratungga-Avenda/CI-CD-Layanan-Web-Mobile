/* Modal — generic, reusable modal/popover manager (FR-13) */

import { $ } from "./utilities.js";

const overlay = $("#modalOverlay");
const panel = $("#modalPanel");
const titleEl = $("#modalTitle");
const bodyEl = $("#modalBody");
const closeBtn = $("#btnCloseModal");

let resolveFn = null;
let escHandler = null;

const close = (val) => {
  overlay.hidden = true;
  if (escHandler) {
    window.removeEventListener("keydown", escHandler);
    escHandler = null;
  }
  bodyEl.innerHTML = "";
  closeBtn.onclick = null;
  overlay.onclick = null;
  if (resolveFn) {
    const r = resolveFn;
    resolveFn = null;
    r(val);
  }
};

export const openModal = ({ title, html, onClose }) => {
  titleEl.textContent = title;
  bodyEl.innerHTML = html;
  overlay.hidden = false;

  // Reflow + animate
  panel.style.animation = "none";
  panel.offsetHeight; // force reflow
  panel.style.animation = null;

  closeBtn.onclick = () => close(true);
  overlay.onclick = (e) => {
    if (e.target === overlay) close(true);
  };

  escHandler = (e) => {
    if (e.key === "Escape") close(true);
  };
  window.addEventListener("keydown", escHandler);

  if (typeof onClose === "function") onClose();

  return new Promise((resolve) => {
    resolveFn = resolve;
  });
};

export const closeModal = (val) => {
  close(val);
};

/* Simple alert dialog */
export const alertModal = async ({ title, html, label = "Tutup" }) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-primary";
  btn.textContent = label;
  btn.onclick = () => closeModal(true);

  const actions = document.createElement("div");
  actions.className = "modal-actions";
  actions.style.marginTop = "1rem";
  actions.style.display = "flex";
  actions.style.justifyContent = "flex-end";
  actions.style.gap = "0.5rem";
  actions.appendChild(btn);

  const fullHtml = `${html}<div class="modal-actions-injected"></div>`;

  await openModal({ title, html: fullHtml });

  const container = document.createElement("div");
  container.className = "modal-actions";
  container.style.marginTop = "1rem";
  container.style.display = "flex";
  container.style.justifyContent = "flex-end";
  container.style.gap = "0.5rem";
  btn.onclick = () => closeModal(true);
  container.appendChild(btn);

  const body = $("#modalBody");
  const placeholder = body.querySelector(".modal-actions-injected");
  if (placeholder) {
    placeholder.replaceWith(container);
  } else {
    body.appendChild(container);
  }
};