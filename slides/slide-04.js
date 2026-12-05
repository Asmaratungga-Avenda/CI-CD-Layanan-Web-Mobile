// Slide 04 — Foundation Concepts (PRD SLIDE 04)
// Flow diagram with detailed explanation of Artifact, Environment, Quality Gate.
export const id = "foundation";
export const order = 4;
export const title = "Foundation Concepts";

const CONCEPTS = [
  {
    key: "source",
    name: "Source",
    desc: "Kode dan perubahan yang memicu pipeline, disimpan di Git bersama riwayat commit.",
    input: "File kode + commit / branch",
    output: "Versi source dengan identitas commit",
    use: "Menjadi sumber kebenaran dan pemicu proses build serta pengujian.",
    flowLabel: "Source",
    icon: "📝",
    color: "var(--color-slate)",
  },
  {
    key: "artifact",
    name: "Artifact",
    desc: "Keluaran biner siap jalan seperti Docker Image atau AAB yang dihasilkan dari proses build.",
    input: "Kode sumber + konfigurasi build",
    output: "Docker image / AAB / executable",
    use: "Disimpan di artifact registry, siap di-deploy kapan saja.",
    flowLabel: "Build",
    icon: "📦",
    color: "var(--color-primary)",
  },
  {
    key: "environment",
    name: "Environment",
    desc: "Isolasi infrastruktur terpisah untuk Development, Staging, dan Production guna mencegah perubahan langsung ke produksi.",
    input: "Konfigurasi infrastruktur per env",
    output: "Cluster / server terisolasi",
    use: "Mencegah perubahan mencurigakan langsung ke produksi.",
    flowLabel: "Environment",
    icon: "🌍",
    color: "var(--color-success-dark)",
  },
  {
    key: "gate",
    name: "Quality Gate",
    desc: "Kriteria kelulusan wajib (test, scan, coverage) sebelum kode melaju ke tahap rilis selanjutnya.",
    input: "Hasil test, scan, coverage",
    output: "Lulus / Tidak lulus",
    use: "Memblokir artifact cacat masuk ke produksi.",
    flowLabel: "Quality Gate",
    icon: "🛡️",
    color: "var(--color-success)",
  },
  {
    key: "deploy",
    name: "Deploy",
    desc: "Mengirim artifact yang telah lulus pemeriksaan ke environment tujuan.",
    input: "Artifact tervalidasi + konfigurasi target",
    output: "Layanan berjalan di server / cloud",
    use: "Menyediakan perubahan di environment tujuan; release ke pengguna bisa menjadi tahap terpisah.",
    flowLabel: "Deploy",
    icon: "🚀",
    color: "var(--color-primary-dark)",
  },
];

const FLOW_STEPS = [
  { label: "Source", desc: "Perubahan kode di-commit ke repositori", conceptKey: "source" },
  { label: "Build", desc: "Kode dikompilasi menjadi artifact", conceptKey: "artifact" },
  { label: "Quality Gate", desc: "Test dan scan menentukan apakah proses boleh lanjut", conceptKey: "gate" },
  { label: "Environment", desc: "Artifact dijalankan di dev, staging, atau production", conceptKey: "environment" },
  { label: "Deploy", desc: "Artifact dikirim ke environment tujuan", conceptKey: "deploy" },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Istilah Dasar CI/CD</div>
      <h2 class="text-slide-title">Foundation Concepts</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Tiga konsep dasar dalam pipeline CI/CD dan bagaimana mereka saling berhubungan dalam alur rilis.</p>
    </div>

    <div class="found-wrap" style="flex:1;display:grid;grid-template-columns:1.4fr 1fr;gap:var(--space-4);overflow:hidden;">
      <!-- Left: Flow diagram -->
      <div class="flow-side" style="display:flex;flex-direction:column;gap:var(--space-3);">
        <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Alur Pipeline CI/CD</div>
        <div class="flow-diagram" style="flex:1;display:flex;flex-direction:column;gap:var(--space-2.5);overflow:hidden;">
          ${FLOW_STEPS.map((s, i) => {
            const conceptKey = s.conceptKey;
            const isConcept = Boolean(conceptKey);
            const c = conceptKey ? CONCEPTS.find((x) => x.key === conceptKey) : null;
            return `
              <button class="flow-step${isConcept ? " is-concept" : ""}${conceptKey === "source" ? " is-selected" : ""}" id="flow-${s.label.toLowerCase().replace(' ', '-')}" data-concept="${conceptKey || ''}" type="button" aria-pressed="${conceptKey === "source"}" style="display:flex;align-items:center;gap:var(--space-3);padding:var(--space-3) var(--space-4);border-radius:var(--radius-lg);border:2px solid ${isConcept ? c.color : "var(--color-surface-border)"};background:${isConcept ? "rgba(37,99,235,0.06)" : "var(--color-white)"};box-shadow:${isConcept ? "var(--shadow-sm)" : "none"};cursor:pointer;${!isConcept ? "opacity:0.6;" : ""};">
                <div class="flow-num" style="flex-shrink:0;width:40px;height:40px;border-radius:var(--radius-full);background:${isConcept ? c.color : "var(--color-slate)"};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:800;font-size:1rem;">${i + 1}</div>
                <div class="flow-label" style="flex:1;display:flex;flex-direction:column;gap:2px;">
                  <div class="flow-name" style="font-family:var(--font-heading);font-weight:700;color:var(--color-dark);font-size:1rem;">${s.label}</div>
                  <div class="flow-desc" style="font-size:0.85rem;color:var(--color-slate);line-height:1.5;">${s.desc}</div>
                </div>
                ${i < FLOW_STEPS.length - 1 ? `<div class="flow-arrow" style="flex-shrink:0;font-size:1.25rem;color:var(--color-slate);font-weight:700;">&#8594;</div>` : ""}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Right: Concept detail -->
      <div class="detail-side" style="display:flex;flex-direction:column;gap:var(--space-3);">
        <div class="concept-detail" id="conceptDetail" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-3);height:100%;overflow:hidden;">
          <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Detail Konsep</div>
          <div id="conceptContent" style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);overflow:hidden;">
            ${conceptDetailHtml("source")}
          </div>
        </div>
      </div>
    </div>
  </div>
`;

const conceptDetailHtml = (key) => {
  const c = CONCEPTS.find((x) => x.key === key);
  return `
    <div style="display:flex;flex-direction:column;gap:var(--space-2);">
      <div style="display:flex;align-items:center;gap:var(--space-2);">
        <span class="status-badge status-badge--running" style="font-size:0.75rem;"><span class="status-dot"></span>${c.key.toUpperCase()}</span>
      </div>
      <div style="display:flex;align-items:flex-start;gap:var(--space-2.5);">
        <div class="flow-num" style="flex-shrink:0;width:48px;height:48px;border-radius:var(--radius-full);background:${c.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-size:1.5rem;">${c.icon}</div>
        <div>
          <h3 class="text-section-title" style="margin:0;font-size:1.25rem;">${c.name}</h3>
          <p class="text-body" style="margin:var(--space-1) 0 0 0;color:var(--color-dark);line-height:1.7;">${c.desc}</p>
        </div>
      </div>
      <div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;">Contoh Input</div>
          <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:var(--space-2.5);border-radius:var(--radius-md);font-size:0.875rem;border:1px solid var(--color-surface-border);">${c.input}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;">Contoh Output</div>
          <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:var(--space-2.5);border-radius:var(--radius-md);font-size:0.875rem;border:1px solid var(--color-surface-border);">${c.output}</div>
        </div>
      </div>
      <div style="margin-top:auto;padding-top:var(--space-3);border-top:1px solid var(--color-surface-border);">
        <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;">Kegunaan dalam Pipeline</div>
        <p class="text-body" style="margin:var(--space-1) 0 0 0;color:var(--color-dark);line-height:1.7;">${c.use}</p>
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const content = el.querySelector("#conceptContent");

  const showConcept = (key) => {
    content.style.opacity = "0";
    content.style.transform = "translateY(8px)";
    setTimeout(() => {
      content.innerHTML = conceptDetailHtml(key);
      content.style.opacity = "1";
      content.style.transform = "translateY(0)";
    }, 150);
  };

  el.querySelectorAll(".flow-step.is-concept").forEach((step) => {
    step.addEventListener("click", () => {
      el.querySelectorAll(".flow-step.is-concept").forEach((s) => {
        const selected = s === step;
        s.classList.toggle("is-selected", selected);
        s.setAttribute("aria-pressed", String(selected));
        s.style.borderColor = selected ? (s.dataset.concept ? CONCEPTS.find((c) => c.key === s.dataset.concept).color : "var(--color-primary)") : "var(--color-surface-border)";
        s.style.background = selected ? "rgba(37,99,235,0.06)" : "var(--color-white)";
        s.style.opacity = selected ? "1" : "0.6";
        s.style.boxShadow = selected ? "var(--shadow-md)" : "none";
      });
      showConcept(step.dataset.concept);
    });
  });
};
