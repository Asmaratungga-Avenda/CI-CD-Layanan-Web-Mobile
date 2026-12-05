// Slide 08 — Build, Scan & Package (PRD SLIDE 08)
export const id = "build-scan-package";
export const order = 8;
export const title = "Build, Scan & Package";

const STEPS = [
  {
    key: "build",
    name: "Build Compilation",
    desc: "Mengubah kode sumber menjadi biner siap eksekusi.",
    input: "Kode sumber + file konfigurasi",
    output: "Binary / Docker image",
    use: "Siap dijalankan di lingkungan target tanpa kompilasi ulang.",
  },
  {
    key: "scan",
    name: "Security Scan",
    desc: "Memindai kerentanan pustaka pihak ketiga dan SAST.",
    input: "Dependency tree + source code",
    output: "Laporan kerentanan (vulnerability report)",
    use: "Memblokir rilis jika ditemukan celah kritis.",
  },
  {
    key: "package",
    name: "Package Artifact",
    desc: "Menyimpan versi terpadu ke Container atau Artifact Registry.",
    input: "Build output + metadata versi",
    output: "Artifact terversioned di registry",
    use: "Sumber tunggal kebenaran untuk deployment ke produksi.",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-2);">
    <div class="slide-head" style="flex-shrink:0;">
      <h2 class="text-slide-title">Build, Scan &amp; Package</h2>
      <p class="text-caption" style="color:var(--color-dark-muted);">Diagram proses produksi dengan tiga tahapan.</p>
    </div>

    <div class="process-flow" style="flex:1;min-height:0;display:grid;grid-template-rows:repeat(3,minmax(0,1fr));gap:8px;overflow:hidden;">
      ${STEPS.map((s, i) => `
        <div class="process-row card reveal" style="--stagger-delay:${i * 70}ms;display:flex;gap:10px;align-items:flex-start;min-height:0;padding:6px 10px;">
          <div class="step-badge" style="flex-shrink:0;width:36px;height:36px;border-radius:var(--radius-full);background:var(--color-primary);color:var(--color-white);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:800;font-size:0.95rem;">${i + 1}</div>
          <div style="flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;">
            <div style="display:flex;align-items:center;gap:var(--space-2);">
              <h3 class="text-section-title" style="margin:0;font-size:1.25rem;line-height:1.15;">${s.name}</h3>
              <span class="status-badge status-badge--success" style="font-size:0.7rem;padding:0.2rem 0.6rem;">Produksi</span>
            </div>
            <p class="text-body" style="margin:0;font-size:0.9rem;line-height:1.25;">${s.desc}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;">
              <div>
                <div class="text-caption" style="color:var(--color-dark-muted);font-size:0.74rem;">Contoh input</div>
                <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:0.35rem;border-radius:var(--radius-sm);font-size:0.75rem;">${s.input}</div>
              </div>
              <div>
                <div class="text-caption" style="color:var(--color-dark-muted);font-size:0.74rem;">Contoh output</div>
                <div class="text-tech-label" style="background:rgba(0,0,0,0.04);padding:0.35rem;border-radius:var(--radius-sm);font-size:0.75rem;">${s.output}</div>
              </div>
            </div>
            <p class="text-caption" style="margin-top:4px;color:var(--color-dark-muted);font-size:0.74rem;line-height:1.2;"><strong>Kegunaan:</strong> ${s.use}</p>
          </div>
        </div>
      `).join("")}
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

  // Hover emphasis on process rows
  el.querySelectorAll(".process-row").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      row.style.transform = "translateX(8px)";
      row.style.boxShadow = "var(--shadow-md)";
    });
    row.addEventListener("mouseleave", () => {
      row.style.transform = "translateX(0)";
      row.style.boxShadow = "none";
    });
  });
};