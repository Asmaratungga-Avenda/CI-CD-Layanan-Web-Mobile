// Slide 11 — Alasan Pemisahan Pipeline (PRD SLIDE 11)
// Detailed comparison with clear explanations per point.
export const id = "pipeline-separation";
export const order = 11;
export const title = "Alasan Pemisahan Pipeline";

const COMPARISONS = [
  {
    label: "Deploy vs Review",
    icon: "⏱️",
    color: "var(--color-primary)",
    web: "Setelah build lulus, tim dapat deploy ke server atau CDN sesuai jadwalnya.",
    mobile: "Paket AAB/IPA ditandatangani lalu diajukan ke Play Store atau App Store.",
    note: "Sebelum versi mobile tersedia, toko aplikasi perlu menyelesaikan proses review.",
    impact: "Distribusi mobile memiliki tahap tunggu tambahan.",
  },
  {
    label: "Server vs Perangkat",
    icon: "📱",
    color: "var(--color-success-dark)",
    web: "Versi berjalan pada server atau cloud yang dikelola tim.",
    mobile: "Aplikasi dipasang pada beragam perangkat, versi OS, dan ukuran layar.",
    note: "Tim mengendalikan environment server, tetapi tidak seluruh perangkat pengguna.",
    impact: "Mobile perlu pengujian kompatibilitas yang lebih luas.",
  },
  {
    label: "Rollback vs Hentikan Rollout",
    icon: "🔄",
    color: "var(--color-danger)",
    web: "Alihkan traffic atau container kembali ke versi server yang stabil.",
    mobile: "Hentikan rollout bertahap; perangkat yang sudah update perlu menerima versi pemulihan.",
    note: "Server dapat dipulihkan dari sisi tim, sedangkan aplikasi di perangkat pulih melalui distribusi.",
    impact: "Pemulihan mobile perlu memperhitungkan waktu update pengguna.",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Perbandingan Platform</div>
      <h2 class="text-slide-title">Alasan Pemisahan Pipeline</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Tiga perbedaan ini menjelaskan mengapa rilis server web dan aplikasi mobile sebaiknya memakai langkah distribusi yang berbeda.</p>
    </div>

    <div class="comp-wrap" style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);overflow:hidden;">
      ${COMPARISONS.map((c, i) => `
        <div class="comp-card card reveal" style="--stagger-delay:${i * 100}ms;display:flex;flex-direction:column;gap:var(--space-3);border-top:4px solid ${c.color};">
          <div style="display:flex;align-items:center;gap:var(--space-2);">
            <div style="width:44px;height:44px;border-radius:var(--radius-lg);background:${c.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-size:1.5rem;">${c.icon}</div>
            <div class="comp-label" style="font-family:var(--font-heading);font-weight:800;font-size:clamp(1rem,1.5vw,1.25rem);color:var(--color-dark);letter-spacing:0.02em;">${c.label}</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2.5);margin-top:var(--space-2);">
            <div style="display:flex;flex-direction:column;gap:6px;">
              <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;">Backend &amp; Web</div>
              <div class="text-body" style="font-size:0.9rem;color:var(--color-dark);line-height:1.6;">${c.web}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;">Mobile</div>
              <div class="text-body" style="font-size:0.9rem;color:var(--color-dark);line-height:1.6;">${c.mobile}</div>
            </div>
          </div>
          <div style="margin-top:auto;padding-top:var(--space-3);border-top:1px solid var(--color-surface-border);display:flex;flex-direction:column;gap:var(--space-1);">
            <div class="text-caption" style="color:var(--color-slate);font-size:0.8rem;line-height:1.6;">${c.note}</div>
            <div style="font-family:var(--font-heading);font-weight:700;font-size:0.8rem;color:${c.color};text-transform:uppercase;letter-spacing:0.05em;">Dampak: ${c.impact}</div>
          </div>
        </div>
      `).join("")}
    </div>

    <p class="text-caption" style="flex-shrink:0;text-align:center;color:var(--color-slate);font-size:0.85rem;">Setiap platform memiliki siklus distribusi sendiri yang membutuhkan pipeline terpisah.</p>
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

  el.querySelectorAll(".comp-card").forEach((c) => {
    c.addEventListener("mouseenter", () => {
      c.style.boxShadow = "var(--shadow-md)";
      c.style.borderColor = "var(--color-primary)";
    });
    c.addEventListener("mouseleave", () => {
      c.style.boxShadow = "var(--shadow-sm)";
      c.style.borderColor = "var(--color-surface-border)";
    });
  });
};
