// Slide 03 — Three Pillars (PRD SLIDE 03)
export const id = "three-pillars";
export const order = 3;
export const title = "Three Pillars of CI/CD";

const PILLARS = [
  {
    key: "ci",
    name: "Continuous Integration",
    tag: "CI",
    desc: "Penggabungan kode harian secara otomatis ke repositori pusat.",
    illus: "Push → Build → Test",
    contoh: "Developer merge feature branch tiap hari; CI menjalankan lint dan test otomatis.",
  },
  {
    key: "cd",
    name: "Continuous Delivery",
    tag: "CD",
    desc: "Paket teruji siap dirilis setelah persetujuan manual.",
    illus: "Artifact → Staging → Approve",
    contoh: "Build menghasilkan Docker image; tim QA menyetujui sebelum rilis produksi.",
  },
  {
    key: "cdep",
    name: "Continuous Deployment",
    tag: "CD*",
    desc: "Rilis otomatis langsung menuju lingkungan produksi.",
    illus: "Main → Deploy → Production",
    contoh: "Setiap lulus quality gate di main, aplikasi langsung di-produksi tanpa intervensi manual.",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Konsep Dasar</div>
      <h2 class="text-slide-title">Three Pillars of CI/CD</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:640px;">Tiga konsep dalam satu komposisi visual. Pilih masing-masing untuk melihat detail.</p>
    </div>

    <div class="pillar-pick" style="flex-shrink:0;display:flex;gap:var(--space-2);flex-wrap:wrap;">
      ${PILLARS.map(
        (p) =>
          `<button class="pillar-btn ${p.key === "ci" ? "active" : ""}" type="button" data-pillar="${p.key}" style="padding:0.6rem 1.2rem;border-radius:var(--radius-full);border:1px solid var(--color-surface-border);background:var(--color-white);color:var(--color-dark);font-weight:600;font-family:var(--font-heading);font-size:0.9rem;box-shadow:var(--shadow-sm);">
            ${p.tag}
          </button>`
      ).join("")}
    </div>

    <div class="pillar-detail" id="pillarDetail" style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);overflow:hidden;">
      ${pillarHtml("ci")}
    </div>
  </div>
`;

const pillarHtml = (key) => {
  const p = PILLARS.find((x) => x.key === key);
  return `
    <div class="pillar-panel reveal visible" id="panel-${p.key}" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-3);height:100%;">
      <div style="display:flex;align-items:center;gap:var(--space-3);">
        <span class="status-badge status-badge--success" style="background:rgba(37,99,235,0.15);color:var(--color-primary-dark);"><span class="status-dot"></span>${p.tag}</span>
        <h3 class="text-section-title">${p.name}</h3>
      </div>
      <p class="text-body" style="margin:0;color:var(--color-dark);">${p.desc}</p>
      <div style="margin-top:auto;padding-top:var(--space-3);border-top:1px solid var(--color-surface-border);display:flex;flex-direction:column;gap:var(--space-2);">
        <div class="text-caption" style="color:var(--color-slate);">Ilustrasi proses</div>
        <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:var(--space-2);border-radius:var(--radius-sm);display:inline-block;">${p.illus}</div>
        <div class="text-caption" style="color:var(--color-slate);">Contoh penerapan</div>
        <p class="text-body" style="margin:0;color:var(--color-dark);">${p.contoh}</p>
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const detail = el.querySelector("#pillarDetail");
  const btns = el.querySelectorAll(".pillar-btn");
  btns.forEach((b) => {
    b.addEventListener("mouseenter", () => {
      if (!b.classList.contains("active")) {
        b.style.transform = "translateY(-2px)";
        b.style.boxShadow = "var(--shadow-md)";
      }
    });
    b.addEventListener("mouseleave", () => {
      if (!b.classList.contains("active")) {
        b.style.transform = "translateY(0)";
        b.style.boxShadow = "var(--shadow-sm)";
      }
    });
    b.addEventListener("click", () => {
      btns.forEach((x) => {
        x.classList.remove("active");
        x.style.transform = "translateY(0)";
        x.style.boxShadow = "var(--shadow-sm)";
      });
      b.classList.add("active");
      b.style.transform = "translateY(-2px)";
      b.style.boxShadow = "var(--shadow-md)";
      const key = b.dataset.pillar;
      detail.style.opacity = "0";
      setTimeout(() => {
        detail.innerHTML = pillarHtml(key);
        detail.style.opacity = "1";
        const panel = detail.querySelector(`#panel-${key}`);
        if (panel) panel.classList.add("reveal", "visible");
      }, 160);
    });
  });
};
