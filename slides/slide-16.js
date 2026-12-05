// Slide 16 — Security & Rollback (PRD SLIDE 16)
// 4 security concepts with before/after visualization.
export const id = "security-rollback";
export const order = 16;
export const title = "Security & Rollback";

const ITEMS = [
  {
    key: "secrets",
    name: "Secrets Vault",
    icon: "🔐",
    color: "var(--color-primary)",
    desc: "Simpan token dan kunci secara terenkripsi; workflow membacanya hanya saat dibutuhkan.",
    detail: "Secret diberikan ke job melalui pengaturan rahasia platform CI, bukan diambil dari file yang disimpan di repositori.",
    before: "Token API ditulis langsung di file konfigurasi atau kode.",
    after: "Token disimpan di secret store dan diinjeksi saat job berjalan.",
    risk: "Siapa pun yang dapat membaca repo berpotensi menyalin kredensial.",
    benefit: "Nilai rahasia tidak menjadi bagian dari commit dan riwayat Git.",
  },
  {
    key: "masking",
    name: "Penyamaran Log",
    icon: "🙈",
    color: "var(--color-success-dark)",
    desc: "Runner menyamarkan secret yang terdaftar jika nilainya muncul di output log.",
    detail: "Masking membantu mengurangi paparan tidak sengaja, tetapi bukan pengganti kebiasaan aman: jangan pernah mencetak secret dengan sengaja.",
    before: "Output job menampilkan nilai TOKEN=abc123.",
    after: "Output job menyamarkan nilai menjadi TOKEN=****.",
    risk: "Log tersimpan atau dibagikan dan mengungkap nilai rahasia.",
    benefit: "Paparan tak sengaja di log lebih sulit dibaca.",
  },
  {
    key: "bluegreen",
    name: "Blue-Green Deployment",
    icon: "🔄",
    color: "var(--color-success)",
    desc: "Jalankan versi baru berdampingan dengan versi stabil sebelum memindahkan traffic.",
    detail: "Blue melayani traffic saat ini; Green disiapkan untuk rilis baru. Setelah health check lulus, router memindahkan traffic ke Green.",
    before: "Traffic ada di Green, tetapi health check atau metrik memburuk.",
    after: "Alihkan traffic kembali ke Blue yang masih tersedia.",
    risk: "Mengganti versi langsung dapat memperpanjang gangguan saat rollback.",
    benefit: "Versi stabil tetap siap dipakai saat rilis baru bermasalah.",
  },
  {
    key: "canary",
    name: "Canary Release",
    icon: "🐤",
    color: "var(--color-warning)",
    desc: "Mulai dari sebagian kecil pengguna, pantau metrik, lalu naikkan bertahap.",
    detail: "Contoh: mulai dari 5%, lanjut ke 25%, lalu 100% jika error rate dan latency tetap sehat. Jika memburuk, hentikan rollout.",
    before: "Versi baru dikirim ke semua pengguna sekaligus.",
    after: "Naikkan paparan bertahap: 5% → 25% → 100% jika metrik sehat.",
    risk: "Gangguan versi baru langsung berdampak ke seluruh pengguna.",
    benefit: "Masalah awal terdeteksi dengan paparan pengguna yang lebih kecil.",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-5);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Keamanan &amp; Pemulihan</div>
      <h2 class="text-slide-title">Security &amp; Rollback</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Empat mekanisme keamanan dan pemulihan yang menjaga ketahanan layanan produksi. Simulasi sisi klien, bukan operasi produksi nyata.</p>
    </div>

    <div class="sec-wrap" style="flex:1;display:grid;grid-template-columns:1fr 1.3fr;gap:var(--space-4);overflow:hidden;">
      <!-- Left: Cards -->
      <div class="sec-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);">
        ${ITEMS.map((it, i) => `
          <div class="sec-card card" id="card-${it.key}" role="button" tabindex="0" aria-pressed="${i === 0}" style="display:flex;flex-direction:column;gap:var(--space-2.5);cursor:pointer;" data-key="${it.key}">
            <div style="display:flex;align-items:center;gap:var(--space-2);">
              <div style="width:36px;height:36px;border-radius:var(--radius-md);background:${it.color};color:var(--color-white);display:flex;align-items:center;justify-content:center;font-size:1.25rem;">${it.icon}</div>
              <div class="sec-chip" style="display:inline-flex;align-items:center;gap:6px;padding:0.3rem 0.8rem;border-radius:var(--radius-full);background:rgba(37,99,235,0.08);color:var(--color-primary-dark);font-family:var(--font-heading);font-weight:700;font-size:0.7rem;">
                ${it.key}
              </div>
            </div>
            <h3 class="text-section-title" style="margin:0;font-size:1rem;">${it.name}</h3>
            <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.6;font-size:0.875rem;">${it.desc}</p>
          </div>
        `).join("")}
      </div>

      <!-- Right: Detail panel -->
      <div class="sec-detail" id="secDetail" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-4);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2.5);height:100%;overflow:hidden;">
        <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Cara kerja dan hasil kontrol</div>
        <div id="detailContent" style="flex:1;display:flex;flex-direction:column;gap:var(--space-2.5);overflow:hidden;">
          ${detailHtml("secrets")}
        </div>
      </div>
    </div>
  </div>
`;

const detailHtml = (key) => {
  const d = DETAILS[key];
  return `
    <div class="sec-detail-content">
      <div class="sec-detail-heading">
        <div class="sec-detail-icon" style="background:${d.color};">${d.icon}</div>
        <div>
          <span class="status-badge status-badge--running">${d.key.toUpperCase()}</span>
          <h3 class="text-section-title">${d.title}</h3>
          <p>${d.desc}</p>
        </div>
      </div>
      <div class="sec-before-after">
        <div class="sec-detail-label">Perubahan yang dilakukan</div>
        <div class="sec-compare-grid">
          <div class="sec-before"><strong>Sebelum</strong><p>${d.before}</p></div>
          <div class="sec-after"><strong>Sesudah</strong><p>${d.after}</p></div>
        </div>
      </div>
      <div class="sec-outcomes">
        <div><strong>Risiko yang dikurangi</strong><p>${d.risk}</p></div>
        <div><strong>Hasil yang diharapkan</strong><p>${d.benefit}</p></div>
      </div>
    </div>
  `;
};

const DETAILS = {
  secrets: {
    key: "secrets",
    title: "Secrets Vault",
    icon: "🔐",
    color: "var(--color-primary)",
    desc: "Workflow membaca secret dari penyimpanan rahasia saat job berjalan.",
    before: "Token API ditulis langsung di file konfigurasi atau kode.",
    after: "Token disimpan di secret store dan diinjeksi saat job berjalan.",
    risk: "Siapa pun yang dapat membaca repo berpotensi menyalin kredensial.",
    benefit: "Nilai rahasia tidak menjadi bagian dari commit dan riwayat Git.",
  },
  masking: {
    key: "masking",
    title: "Penyamaran Log",
    icon: "🙈",
    color: "var(--color-success-dark)",
    desc: "Runner menyamarkan secret terdaftar jika nilainya muncul di log; jangan cetak secret dengan sengaja.",
    before: "Output job menampilkan nilai TOKEN=abc123.",
    after: "Output job menyamarkan nilai menjadi TOKEN=****.",
    risk: "Log tersimpan atau dibagikan dan mengungkap nilai rahasia.",
    benefit: "Paparan tak sengaja di log lebih sulit dibaca.",
  },
  bluegreen: {
    key: "bluegreen",
    title: "Blue-Green Deployment",
    icon: "🔄",
    color: "var(--color-success)",
    desc: "Blue melayani traffic; Green menampung versi baru sampai health check lulus.",
    before: "Traffic ada di Green, tetapi health check atau metrik memburuk.",
    after: "Alihkan traffic kembali ke Blue yang masih tersedia.",
    risk: "Mengganti versi langsung dapat memperpanjang gangguan saat rollback.",
    benefit: "Versi stabil tetap siap dipakai saat rilis baru bermasalah.",
  },
  canary: {
    key: "canary",
    title: "Canary Release",
    icon: "🐤",
    color: "var(--color-warning)",
    desc: "Mulai dari sebagian kecil pengguna dan naikkan rollout hanya jika metrik sehat.",
    before: "Versi baru dikirim ke semua pengguna sekaligus.",
    after: "Naikkan paparan bertahap: 5% → 25% → 100% jika metrik sehat.",
    risk: "Gangguan versi baru langsung berdampak ke seluruh pengguna.",
    benefit: "Masalah awal terdeteksi dengan paparan pengguna yang lebih kecil.",
  },
};

export const mount = (el) => {
  const cards = el.querySelectorAll(".sec-card");
  const detailContent = el.querySelector("#detailContent");
  let activeKey = "secrets";

  const showDetail = (key) => {
    if (activeKey === key) return;
    activeKey = key;
    detailContent.style.opacity = "0";
    detailContent.style.transform = "translateY(8px)";
    setTimeout(() => {
      detailContent.innerHTML = detailHtml(key);
      detailContent.style.opacity = "1";
      detailContent.style.transform = "translateY(0)";
    }, 180);
  };

  const setCardActive = (key) => {
    cards.forEach((c) => {
      const isActive = c.dataset.key === key;
      c.classList.toggle("is-active", isActive);
      c.setAttribute("aria-pressed", String(isActive));
    });
  };

  cards.forEach((c) => {
    const key = c.dataset.key;
    c.addEventListener("click", () => {
      setCardActive(key);
      showDetail(key);
    });
    c.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setCardActive(key);
        showDetail(key);
      }
    });
  });

  setCardActive(activeKey);
};
