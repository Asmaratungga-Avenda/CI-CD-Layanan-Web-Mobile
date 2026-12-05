// Slide 13 — Dual Pipeline Architecture (PRD SLIDE 13)
// One repository, two distinct pipeline paths. Path-based triggering.
export const id = "dual-pipeline";
export const order = 13;
export const title = "Dual Pipeline Architecture";

const PATHS = [
  {
    key: "backend",
    label: "Perubahan Backend",
    path: "/backend/**",
    color: "var(--color-primary)",
    steps: ["Test API", "Build Docker Image", "Deploy ke Cloud"],
    desc: "Git Monorepo mendeteksi folder yang berubah di /backend/ dan menjalankan jalur backend.",
    output: "Docker image di-deploy ke server produksi",
  },
  {
    key: "mobile",
    label: "Perubahan Mobile",
    path: "/mobile/**",
    color: "var(--color-success)",
    steps: ["Widget Test", "Sign AAB / IPA", "Upload ke App Store"],
    desc: "Git Monorepo mendeteksi folder yang berubah di /mobile/ dan menjalankan jalur mobile.",
    output: "APK / AAB di-upload ke Play Console atau App Store Connect",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-2);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Arsitektur</div>
      <h2 class="text-slide-title">Dual Pipeline Architecture</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Pilih folder yang berubah; hanya jalur pipeline yang cocok yang berjalan. Simulasi sisi klien.</p>
    </div>

    <div class="dual-wrap" style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1.4fr;gap:var(--space-2);overflow:hidden;">
      <!-- Left: Repository + selector -->
      <div class="repo-side" style="display:flex;flex-direction:column;gap:var(--space-1);min-height:0;">
        <div class="path-section-label"><span>1</span><strong>Pilih folder yang berubah</strong></div>
        <div class="path-selector" style="display:flex;flex-direction:column;gap:var(--space-1);">
          ${PATHS.map((p) => `
            <button class="path-btn ${p.key === "backend" ? "active" : ""}" type="button" data-path="${p.key}" aria-pressed="${p.key === "backend"}" style="display:flex;align-items:center;gap:var(--space-1);width:100%;padding:var(--space-1) var(--space-2);border-radius:var(--radius-md);border:1px solid ${p.key === "backend" ? p.color : "var(--color-surface-border)"};background:${p.key === "backend" ? "rgba(37,99,235,0.08)" : "var(--color-white)"};color:var(--color-dark);font-family:var(--font-heading);font-weight:600;font-size:0.84rem;cursor:pointer;text-align:left;">
              <div style="flex-shrink:0;width:26px;height:26px;border-radius:var(--radius-full);background:${p.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.75rem;">${p.key === "backend" ? "BE" : "MO"}</div>
              <div class="path-label" style="flex:1;">${p.label}</div>
              <div class="path-badge" style="font-family:var(--font-tech);font-size:0.68rem;color:${p.color};background:${p.key === "backend" ? "rgba(37,99,235,0.12)" : "rgba(34,160,107,0.12)"};padding:2px 6px;border-radius:var(--radius-sm);">${p.path}</div>
            </button>
          `).join("")}
        </div>
        <div class="text-caption" style="color:var(--color-slate);font-size:0.76rem;">Klik jalur untuk melihat tes, build, dan hasil deploy-nya.</div>
        <div class="repo-tree" style="flex:0 0 auto;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-1);">
          <div class="repo-root" style="display:flex;align-items:center;gap:var(--space-2);font-family:var(--font-tech);font-size:0.85rem;color:var(--color-dark);font-weight:700;">
            <span>&#9654;</span> monorepo/
          </div>
          <div class="repo-branch" style="display:flex;flex-direction:column;gap:4px;padding-left:16px;border-left:2px solid var(--color-surface-border);">
            <div class="repo-item backend-item" style="display:flex;align-items:center;gap:var(--space-2);padding:6px 10px;border-radius:var(--radius-md);background:rgba(37,99,235,0.06);border:1px solid rgba(37,99,235,0.12);font-family:var(--font-tech);font-size:0.85rem;">
              <span style="color:var(--color-primary);">&#9733;</span> backend/ <span class="text-caption" style="color:var(--color-slate);">→ Pipeline Backend</span>
            </div>
            <div class="repo-item mobile-item" style="display:flex;align-items:center;gap:var(--space-2);padding:6px 10px;border-radius:var(--radius-md);background:rgba(34,160,107,0.06);border:1px solid rgba(34,160,107,0.12);font-family:var(--font-tech);font-size:0.85rem;">
              <span style="color:var(--color-success-dark);">&#9733;</span> mobile/ <span class="text-caption" style="color:var(--color-slate);">→ Pipeline Mobile</span>
            </div>
            <div class="repo-item" style="display:flex;align-items:center;gap:var(--space-2);padding:6px 10px;border-radius:var(--radius-md);color:var(--color-slate);font-family:var(--font-tech);font-size:0.85rem;">
              <span>&#9734;</span> docs/
            </div>
            <div class="repo-item" style="display:flex;align-items:center;gap:var(--space-2);padding:6px 10px;border-radius:var(--radius-md);color:var(--color-slate);font-family:var(--font-tech);font-size:0.85rem;">
              <span>&#9734;</span> README.md
            </div>
          </div>
        </div>

      </div>

      <!-- Right: Pipeline path visualization + output -->
      <div class="path-side" style="display:flex;flex-direction:column;gap:var(--space-2);min-height:0;">
        <div class="path-panel" id="pathPanel" style="flex:1;min-height:0;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-1);overflow:hidden;">
          ${pathHtml("backend")}
        </div>
      </div>
    </div>
  </div>
`;

const pathHtml = (key) => {
  const p = PATHS.find((x) => x.key === key);
  const skipped = PATHS.find((x) => x.key !== key);
  return `
    <div class="path-content" id="path-content-${key}" style="display:flex;flex-direction:column;gap:var(--space-1);height:100%;min-height:0;">
      <div class="path-header" style="display:flex;align-items:center;gap:var(--space-1);padding-bottom:var(--space-1);border-bottom:2px solid ${p.color};">
        <div style="flex-shrink:0;width:32px;height:32px;border-radius:var(--radius-full);background:${p.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;">${p.key === "backend" ? "BE" : "MO"}</div>
        <div>
          <div class="text-caption" style="color:var(--color-slate);">Folder pemicu</div>
          <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:0.25rem 0.6rem;border-radius:var(--radius-sm);border:1px dashed var(--color-surface-border);font-size:0.8rem;">${p.path}</div>
        </div>
      </div>
      <div class="path-section-label"><span>2</span><strong>Urutan pipeline yang berjalan</strong></div>
      <div class="path-steps" style="flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--space-1);overflow:hidden;">
        ${p.steps.map((step, i) => `
          <div class="path-step" id="step-${key}-${i}" style="display:flex;align-items:center;gap:var(--space-1);padding:var(--space-1) var(--space-2);border-radius:var(--radius-md);background:#F8FAFC;border:1px solid var(--color-surface-border);">
            <div class="step-num" style="flex-shrink:0;width:24px;height:24px;border-radius:var(--radius-full);background:${p.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.75rem;">${i + 1}</div>
            <div class="text-body" style="margin:0;font-size:0.88rem;color:var(--color-dark);">${step}</div>
          </div>
        `).join("")}
      </div>
      <div class="path-output" style="flex-shrink:0;padding-top:var(--space-1);border-top:1px solid var(--color-surface-border);display:flex;flex-direction:column;gap:var(--space-1);">
        <div class="path-section-label"><span>3</span><strong>Hasil</strong></div>
        <div style="display:flex;align-items:center;gap:var(--space-1);padding:var(--space-1) var(--space-2);border-radius:var(--radius-md);background:${p.key === "backend" ? "rgba(37,99,235,0.06)" : "rgba(34,160,107,0.06)"};border:1px solid ${p.key === "backend" ? "rgba(37,99,235,0.12)" : "rgba(34,160,107,0.12)"};">
          <span style="color:${p.color};font-weight:700;">&#9654;</span>
          <span style="font-size:0.84rem;color:var(--color-dark);">${p.output}</span>
        </div>
        <p class="text-caption" style="color:var(--color-slate);font-size:0.76rem;line-height:1.35;">${p.desc}</p>
        <div class="text-caption" style="color:var(--color-dark-muted);font-size:0.74rem;">Pipeline ${skipped.label.toLowerCase()} tidak dijalankan karena foldernya tidak berubah.</div>
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const panel = el.querySelector("#pathPanel");
  const btns = el.querySelectorAll(".path-btn");
  const repoItems = el.querySelectorAll(".repo-item.backend-item, .repo-item.mobile-item");
  let activeKey = "backend";

  const setPathButtonActive = (key) => {
    btns.forEach((b) => {
      const isActive = b.dataset.path === key;
      const path = PATHS.find((item) => item.key === b.dataset.path);
      const tint = path.key === "backend" ? "rgba(37,99,235,0.08)" : "rgba(34,160,107,0.08)";
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
      b.style.borderColor = isActive ? path.color : "var(--color-surface-border)";
      b.style.background = isActive ? tint : "var(--color-white)";
      const badge = b.querySelector(".path-badge");
      badge.style.color = path.color;
    });
    repoItems.forEach((item) => {
      const isActive = item.classList.contains(`${key}-item`);
      const color = key === "backend" ? "var(--color-primary)" : "var(--color-success)";
      const tint = key === "backend" ? "rgba(37,99,235,0.06)" : "rgba(34,160,107,0.06)";
      item.style.borderColor = isActive ? tint : "transparent";
      item.style.background = isActive ? tint : "transparent";
      item.style.opacity = isActive ? "1" : "0.6";
      item.querySelector("span").textContent = isActive ? "★" : "☆";
      item.querySelector("span").style.color = color;
    });
  };

  const switchPanel = (key) => {
    activeKey = key;
    panel.innerHTML = pathHtml(key);
  };

  btns.forEach((b) => {
    b.addEventListener("click", () => {
      const key = b.dataset.path;
      setPathButtonActive(key);
      switchPanel(key);
    });
  });

  setPathButtonActive(activeKey);
};
