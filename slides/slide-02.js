// Slide 02 — Context & Problem (PRD SLIDE 02)
export const id = "context-problem";
export const order = 2;
export const title = "Mengapa Rilis Manual Gagal?";

const PROBLEMS = [
  {
    no: "01",
    name: "Integration Hell",
    desc: "Konflik kode menumpuk menjelang rilis, sulit digabungkan dan memicu waktu penanganan yang panjang.",
    illus: "Branch A → Main ← Branch B",
  },
  {
    no: "02",
    name: "Human Error Deployment",
    desc: "Kesalahan konfigurasi manual memicu downtime yang tidak disengaja pada produksi.",
    illus: "Klik salah → Server mati",
  },
  {
    no: "03",
    name: "Ketidaksinkronan Client",
    desc: "Versi API backend bentrok dengan aplikasi mobile, mengakibatkan gagal autentikasi dan data.",
    illus: "API v1 ≠ Mobile v2",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Masalah Rilis Manual</div>
      <h2 class="text-slide-title">Mengapa Rilis Manual Gagal?</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:640px;">Tiga permasalahan utama dalam rilis perangkat lunak secara manual.</p>
    </div>

    <div class="problem-grid" style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);">
      ${PROBLEMS.map((p, i) => `
        <div class="prob-card card reveal" style="--stagger-delay:${i * 90}ms;display:flex;flex-direction:column;gap:var(--space-3);">
          <div class="prob-head" style="display:flex;align-items:flex-start;gap:var(--space-2);">
            <div class="prob-num" style="font-family:var(--font-heading);font-weight:800;font-size:clamp(1.5rem,4vw,2.5rem);color:rgba(37,99,235,0.12);line-height:1;">${p.no}</div>
            <div class="prob-chip" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-full);background:rgba(37,99,235,0.08);color:var(--color-primary-dark);font-family:var(--font-heading);font-weight:700;font-size:0.75rem;text-transform:uppercase;">
              ${p.illus}
            </div>
          </div>
          <h3 class="text-section-title" style="margin:0;">${p.name}</h3>
          <p class="text-body" style="margin:0;color:var(--color-dark);">${p.desc}</p>
        </div>
      `).join("")}
    </div>

    <div class="slide-foot" style="flex-shrink:0;padding-top:var(--space-3);border-top:1px solid var(--color-surface-border);display:flex;justify-content:space-between;align-items:flex-start;gap:var(--space-4);">
      <div class="text-caption" style="color:var(--color-slate);font-weight:600;">Capaian pembelajaran</div>
      <div class="text-body" style="max-width:620px;color:var(--color-dark);line-height:1.7;">
        Merancang pipeline otomatis yang mampu membangun, menguji, memeriksa keamanan, dan mendistribusikan perubahan layanan web serta mobile secara terukur.
      </div>
    </div>
  </div>
`;

export const mount = (el) => {
  const cards = el.querySelectorAll(".prob-card");
  const observer = new IntersectionObserver(
    (ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );
  cards.forEach((c) => observer.observe(c));

  cards.forEach((c) => {
    c.addEventListener("mouseenter", () => {
      c.style.transform = "translateY(-4px)";
      c.style.boxShadow = "var(--shadow-md)";
      c.style.borderColor = "var(--color-primary)";
    });
    c.addEventListener("mouseleave", () => {
      c.style.transform = "translateY(0)";
      c.style.boxShadow = "var(--shadow-sm)";
      c.style.borderColor = "var(--color-surface-border)";
    });
  });
};
