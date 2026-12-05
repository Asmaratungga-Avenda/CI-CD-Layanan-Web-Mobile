// Slide 21 — Trade-off & Synthesis (PRD SLIDE 21)
export const id = "trade-off";
export const order = 21;
export const title = "Trade-off & Synthesis";

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Analisis</div>
      <h2 class="text-slide-title">Trade-off &amp; Synthesis</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Manfaat, biaya, kompleksitas, dan benang merah dari Pertemuan 5 hingga Pertemuan 12.</p>
    </div>

    <div class="trade-wrap" style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);">
      <div class="trade-card card reveal visible" style="display:flex;flex-direction:column;gap:var(--space-2);border-top:4px solid var(--color-success);">
        <div class="text-caption" style="color:var(--color-success-dark);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Manfaat</div>
        <ul style="margin:0;padding-left:1.2rem;color:var(--color-dark);line-height:1.7;">
          <li>Rilis lebih cepat dan konsisten.</li>
          <li>Minimalkan kesalahan manusia.</li>
          <li>Kualitas kode terjamin sejak commit.</li>
        </ul>
      </div>
      <div class="trade-card card reveal" style="--stagger-delay:90ms;display:flex;flex-direction:column;gap:var(--space-2);border-top:4px solid var(--color-primary);">
        <div class="text-caption" style="color:var(--color-primary-dark);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Biaya &amp; Waktu</div>
        <ul style="margin:0;padding-left:1.2rem;color:var(--color-dark);line-height:1.7;">
          <li>Investasi awal untuk menulis skrip.</li>
          <li>Membuat dan memelihara pengujian otomatis.</li>
        </ul>
      </div>
      <div class="trade-card card reveal" style="--stagger-delay:180ms;display:flex;flex-direction:column;gap:var(--space-2);border-top:4px solid var(--color-danger);">
        <div class="text-caption" style="color:var(--color-danger);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Kompleksitas</div>
        <ul style="margin:0;padding-left:1.2rem;color:var(--color-dark);line-height:1.7;">
          <li>Pemeliharaan runner CI/CD.</li>
          <li>Manajemen secret dan enkripsi.</li>
        </ul>
      </div>
    </div>

    <div class="synthesis" style="flex-shrink:0;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2);">
      <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Benang Merah Pertemuan 5 dan 12</div>
      <div style="display:flex;gap:var(--space-4);margin-top:var(--space-2);">
        <div style="flex:1;border-right:1px solid var(--color-surface-border);padding-right:var(--space-4);">
          <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;">Pertemuan 5</div>
          <p class="text-body" style="margin-top:6px;font-size:0.9rem;color:var(--color-dark);">Sinkronisasi waktu melalui urutan log dan timestamp rilis antar node.</p>
        </div>
        <div style="flex:1;">
          <div class="text-caption" style="color:var(--color-slate);font-size:0.75rem;">Pertemuan 12</div>
          <p class="text-body" style="margin-top:6px;font-size:0.9rem;color:var(--color-dark);">Audit dan rollback melalui pelacakan versi dan pemulihan insiden yang deterministik.</p>
        </div>
      </div>
      <p class="text-body" style="margin-top:var(--space-3);font-size:0.95rem;color:var(--color-dark);"><strong>Dampak:</strong> State data web dan mobile selalu konsisten saat rilis.</p>
    </div>

    <p class="text-caption" style="flex-shrink:0;text-align:center;color:var(--color-slate);font-size:0.85rem;">Substansi pembahasan Pertemuan 5 tetap dipertahankan.</p>
  </div>
`;

export const mount = (el) => {
  el.querySelectorAll(".trade-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-4px)";
      card.style.boxShadow = "var(--shadow-md)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.boxShadow = "none";
    });
  });
};
