// Slide 23 — Kesimpulan (PRD SLIDE 23)
// Strong hierarchy, key messages, visual summary.
export const id = "conclusion";
export const order = 23;
export const title = "Conclusion & References";

const CONCLUSIONS = [
  {
    no: "01",
    title: "Kualitas Kode Terjamin",
    desc: "Otomatisasi CI/CD menjamin kualitas kode konsisten sejak tahap commit melalui lint, test, dan quality gate.",
    icon: "🛡️",
    color: "var(--color-primary)",
  },
  {
    no: "02",
    title: "Pipeline Terpisah per Platform",
    desc: "Pipeline web dan mobile wajib dipisah sesuai siklus distribusinya karena memiliki kebutuhan rilis yang berbeda.",
    icon: "📱",
    color: "var(--color-success-dark)",
  },
  {
    no: "03",
    title: "Ketahanan Produksi",
    desc: "Secret terenkripsi dan rollback (blue-green, canary) menjaga ketahanan layanan produksi saat insiden terjadi.",
    icon: "🔄",
    color: "var(--color-success)",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-2);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Pesan Inti</div>
      <h2 class="text-slide-title">Kesimpulan</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Tiga hal yang harus diingat dari materi CI/CD ini.</p>
    </div>

    <div class="concl-wrap" style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-3);overflow:hidden;">
      ${CONCLUSIONS.map((c, i) => `
        <div class="concl-card card reveal" style="--stagger-delay:${i * 100}ms;display:flex;flex-direction:column;gap:var(--space-3);border-top:4px solid ${c.color};padding:var(--space-4);">
          <div style="display:flex;align-items:center;gap:var(--space-2);">
            <div class="step-badge" style="flex-shrink:0;width:48px;height:48px;border-radius:var(--radius-full);background:${c.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:800;font-size:1.25rem;">${c.no}</div>
            <div style="flex:1;">
              <div style="font-size:1.5rem;">${c.icon}</div>
              <h3 class="text-section-title" style="margin:var(--space-1) 0 0 0;">${c.title}</h3>
            </div>
          </div>
          <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.7;flex:1;">${c.desc}</p>
        </div>
      `).join("")}
    </div>

    <div class="takeaway" style="flex-shrink:0;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2) var(--space-3);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;align-items:center;gap:var(--space-2);">
      <span style="width:40px;height:40px;border-radius:var(--radius-full);background:var(--color-primary);color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.25rem;">&#10003;</span>
      <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.6;">CI/CD mengubah rilis manual yang rawan error menjadi proses otomatis, terukur, dan dapat diandalkan untuk layanan web serta mobile.</p>
    </div>

    <div class="refs-card">
      <div class="refs-title">Referensi</div>
      <div class="refs-list">
        <div class="ref-source">
          <strong>IBM</strong>
          <a href="https://www.ibm.com/id-id/think/topics/ci-cd" target="_blank" rel="noopener">CI/CD overview</a>
        </div>
        <div class="ref-source">
          <strong>GitHub Docs</strong>
          <a href="https://docs.github.com/en/actions/tutorials/create-an-example-workflow" target="_blank" rel="noopener">Example workflow</a>
        </div>
      </div>
      <p class="refs-note">Contoh disusun dengan bantuan AI; verifikasi detail teknis pada dokumentasi resmi.</p>
    </div>
  </div>
`;

export const mount = (el) => {
  const observer = new IntersectionObserver(
    (ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );
  el.querySelectorAll(".reveal").forEach((c) => observer.observe(c));
};
