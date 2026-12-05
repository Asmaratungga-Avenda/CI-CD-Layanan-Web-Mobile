// Slide 12 — Web vs Mobile Comparison (PRD SLIDE 12)
// Detailed matrix comparison between web and mobile distribution.
export const id = "web-vs-mobile";
export const order = 12;
export const title = "Web vs Mobile Comparison";

const ROWS = [
  { aspect: "Hasil build", web: "Docker image atau bundle aset web", mobile: "AAB / IPA yang sudah ditandatangani" },
  { aspect: "Identitas & signing", web: "Digest image; sertifikat TLS untuk HTTPS", mobile: "Keystore Android; profile dan sertifikat iOS" },
  { aspect: "Distribusi", web: "Deploy ke server, cloud, Kubernetes, atau CDN", mobile: "Kirim ke Play Console atau App Store Connect" },
  { aspect: "Jika rilis bermasalah", web: "Alihkan server ke image versi stabil", mobile: "Hentikan rollout; siapkan update pemulihan" },
  { aspect: "Kecepatan rilis", web: "Deploy saat pemeriksaan lulus dan tim siap", mobile: "Ada proses review toko dan adopsi update pengguna" },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Matriks Perbandingan</div>
      <h2 class="text-slide-title">Web/Backend vs Aplikasi Mobile</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Bandingkan hasil build, cara distribusi, dan pemulihan agar alasan pemisahan pipeline terlihat jelas.</p>
    </div>

    <div class="table-wrap" style="flex:1;overflow:hidden;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);">
      <table class="cmp-table" style="width:100%;border-collapse:separate;border-spacing:0;">
        <thead>
          <tr>
            <th style="text-align:left;padding:var(--space-3) var(--space-4);background:var(--color-dark);border-bottom:2px solid var(--color-primary);font-family:var(--font-heading);font-weight:700;color:var(--color-white);font-size:0.85rem;text-transform:uppercase;letter-spacing:0.05em;">Aspek</th>
            <th style="text-align:left;padding:var(--space-3) var(--space-4);background:var(--color-dark);border-bottom:2px solid var(--color-primary);font-family:var(--font-heading);font-weight:700;color:var(--color-white);font-size:0.85rem;text-transform:uppercase;letter-spacing:0.05em;">Backend &amp; Web</th>
            <th style="text-align:left;padding:var(--space-3) var(--space-4);background:var(--color-dark);border-bottom:2px solid var(--color-primary);font-family:var(--font-heading);font-weight:700;color:var(--color-white);font-size:0.85rem;text-transform:uppercase;letter-spacing:0.05em;">Mobile</th>
          </tr>
        </thead>
        <tbody>
          ${ROWS.map((r, i) => `
            <tr style="border-bottom:1px solid var(--color-surface-border);" class="table-row">
              <td style="padding:var(--space-3) var(--space-4);font-weight:600;color:var(--color-dark);font-family:var(--font-heading);font-size:0.9rem;background:rgba(37,99,235,0.03);">${r.aspect}</td>
              <td style="padding:var(--space-3) var(--space-4);font-size:0.9rem;color:var(--color-dark);background:rgba(37,99,235,0.03);">${r.web}</td>
              <td style="padding:var(--space-3) var(--space-4);font-size:0.9rem;color:var(--color-dark);background:rgba(34,160,107,0.03);">${r.mobile}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <div class="takeaway" style="flex-shrink:0;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;align-items:center;gap:var(--space-3);">
      <span style="width:36px;height:36px;border-radius:var(--radius-full);background:var(--color-primary);color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;">&#10003;</span>
      <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.6;">Setiap platform memiliki siklus distribusi sendiri yang membutuhkan pipeline terpisah.</p>
    </div>
  </div>
`;

export const mount = (el) => {
  el.querySelectorAll(".table-row").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      row.style.background = "rgba(37,99,235,0.08)";
    });
    row.addEventListener("mouseleave", () => {
      row.style.background = "";
    });
  });
};
