/* Utilities — shared helpers */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const on = (el, ev, handler, opts = {}) => {
  el.addEventListener(ev, handler, opts);
  return () => el.removeEventListener(ev, handler, opts);
};

export const once = (el, ev, handler, opts = {}) => {
  el.addEventListener(ev, handler, { ...opts, once: true });
};

export const create = (tag, attrs = {}, children = []) => {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k.startsWith("on")) {
      el.addEventListener(k.slice(2).toLowerCase(), v);
    } else el.setAttribute(k, v);
  });
  children.forEach((c) => (typeof c === "string" ? el.appendChild(document.createTextNode(c)) : el.appendChild(c)));
  return el;
};

export const escapeHtml = (str) => {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
};

export const formatTime = (ms) => {
  const s = Math.floor(ms / 1000);
  return s < 10 ? `0${s}` : String(s);
};

/* Debounce */
export const debounce = (fn, wait) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

export const copyText = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Clipboard tidak tersedia");
};

/* Find slide index by id in the registered slides list */
export const findSlideIndex = (slides, id) => slides.findIndex((s) => s.id === id);