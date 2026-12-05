// Slide 19 — YAML Anatomy (PRD SLIDE 19)
export const id = "yaml-anatomy";
export const order = 19;
export const title = "YAML Anatomy";

const ELEMENTS = [
  {
    key: "on",
    name: "on",
    title: "Event Trigger",
    desc: "Menentukan kapan workflow dimulai, misalnya push ke branch main.",
    example: "on:\n  push:\n    branches: [main]",
  },
  {
    key: "jobs",
    name: "jobs",
    title: "Runner VM",
    desc: "Menyediakan lingkungan eksekusi, misalnya ubuntu-latest.",
    example: "jobs:\n  build:\n    runs-on: ubuntu-latest",
  },
  {
    key: "steps",
    name: "steps",
    title: "Urutan Aksi",
    desc: "Menjalankan perintah shell dan modul action secara berurutan.",
    example: "steps:\n  - run: npm test\n  - run: npm run build",
  },
  {
    key: "secrets",
    name: "secrets",
    title: "Variabel Rahasia",
    desc: "Melindungi kredensial server dan signing key tanpa tersimpan di Git.",
    example: "secrets:\n  DEPLOY_TOKEN: ***",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-3);">
    <div class="slide-head" style="flex-shrink:0;">
      <h2 class="text-slide-title">YAML Anatomy</h2>
      <p class="text-caption" style="color:var(--color-dark-muted);">Empat elemen penting dalam workflow YAML. Klik bagian kode untuk menampilkan penjelasan.</p>
    </div>

    <div class="anatomy-wrap" style="flex:1;display:flex;gap:var(--space-4);height:64%;overflow-y:auto;">
      <!-- Code snippet -->
      <div class="yaml-code" style="flex-shrink:0;width:340px;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-3);background:#0b1021;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2);overflow-y:auto;">
        ${ELEMENTS.map((e) => `
          <div class="yaml-item" data-key="${e.key}" style="display:flex;align-items:flex-start;gap:var(--space-2);padding:var(--space-2);border-radius:var(--radius-md);cursor:pointer;background:${e.key === "on" ? "rgba(76,155,232,0.08)" : "transparent"};border:1px solid ${e.key === "on" ? "var(--color-primary-light)" : "transparent"};">
            <div class="yaml-key" style="font-family:var(--font-tech);font-weight:700;color:var(--color-primary);font-size:0.85rem;">${e.name}:</div>
            <div class="yaml-val" style="font-family:var(--font-tech);font-size:0.8rem;color:#c9d1d9;white-space:pre-wrap;line-height:1.5;">${e.example}</div>
          </div>
        `).join("")}
      </div>

      <!-- Explanation panel -->
      <div class="yaml-expl" id="yamlExpl" style="flex:1;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);overflow-y:auto;display:flex;flex-direction:column;gap:var(--space-3);">
        ${explHtml("on")}
      </div>
    </div>
  </div>
`;

const explHtml = (key) => {
  const e = ELEMENTS.find((x) => x.key === key);
  return `
    <div class="expl-panel reveal visible">
      <div style="display:flex;align-items:center;gap:var(--space-2);margin-bottom:var(--space-2);">
        <div class="yaml-key" style="font-size:1rem;color:var(--color-primary);">${e.name}:</div>
        <h3 class="text-section-title" style="margin:0;">${e.title}</h3>
      </div>
      <p class="text-body">${e.desc}</p>
      <div style="margin-top:var(--space-3);border:1px solid var(--color-surface-border);border-radius:var(--radius-md);padding:var(--space-3);background:#0b1021;">
        <pre style="font-family:var(--font-tech);font-size:0.8rem;color:#c9d1d9;white-space:pre-wrap;line-height:1.6; margin:0;">${e.example}</pre>
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const panel = el.querySelector("#yamlExpl");
  const items = el.querySelectorAll(".yaml-item");
  items.forEach((it) => {
    it.addEventListener("click", () => {
      items.forEach((x) => {
        x.style.background = "transparent";
        x.style.borderColor = "transparent";
      });
      it.style.background = "rgba(76,155,232,0.08)";
      it.style.borderColor = "var(--color-primary-light)";
      const key = it.dataset.key;
      panel.innerHTML = explHtml(key);
      panel.querySelector(".expl-panel").classList.add("reveal", "visible");
    });
  });
};