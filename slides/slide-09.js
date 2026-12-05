// Slide 09 — Deploy vs Release (PRD SLIDE 09)
// Deploy = peristiwa teknis; Release = keputusan bisnis.
// Left: process/simulation, Right: output+explanation.
export const id = "deploy-vs-release";
export const order = 9;
export const title = "Deploy vs Release";

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-2);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Implementasi</div>
      <h2 class="text-slide-title">Deploy vs Release</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">Deploy adalah peristiwa teknis; Release adalah keputusan bisnis. Simulasi sisi klien, bukan rilis nyata.</p>
    </div>

    <div class="cmp-wrap" style="flex:1;min-height:0;display:grid;grid-template-columns:1.15fr 1fr;gap:var(--space-2);overflow:hidden;">
      <!-- Left: Process / Simulation -->
      <div class="sim-side" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto minmax(0,1fr);gap:var(--space-1);min-height:0;">
        <div class="phase-card card reveal" style="display:flex;flex-direction:column;gap:var(--space-1);border-left:4px solid var(--color-primary);padding:var(--space-2);">
          <div style="display:flex;align-items:center;gap:var(--space-2);">
            <div class="step-badge" style="width:40px;height:40px;border-radius:var(--radius-full);background:var(--color-primary);color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;">1</div>
            <h3 class="text-section-title" style="margin:0;">Tahap 1 — Deploy</h3>
          </div>
          <p class="text-body" style="margin:0;">Versi baru terpasang di produksi, tetapi trafik masih menuju versi lama.</p>
        </div>

        <div class="phase-card card reveal" style="--stagger-delay:100ms;display:flex;flex-direction:column;gap:var(--space-1);border-left:4px solid var(--color-success);padding:var(--space-2);">
          <div style="display:flex;align-items:center;gap:var(--space-2);">
            <div class="step-badge" style="width:40px;height:40px;border-radius:var(--radius-full);background:var(--color-success);color:var(--color-white);display:flex;align-items:center;justify-content:center;font-weight:800;">2</div>
            <h3 class="text-section-title" style="margin:0;">Tahap 2 — Release</h3>
          </div>
          <p class="text-body" style="margin:0;">Feature flag diaktifkan agar fitur baru tersedia bagi pengguna.</p>
        </div>

        <div class="ff-sim card reveal" style="--stagger-delay:200ms;grid-column:1 / -1;display:flex;flex-direction:column;gap:var(--space-1);min-height:0;">
          <div class="text-caption" style="color:var(--color-slate);">Simulasi: aplikasi di-deploy, fitur belum diaktifkan</div>
          <div class="ff-app" style="flex:1;min-height:96px;border:1px solid #E2E8F0;border-radius:var(--radius-md);padding:var(--space-2);display:flex;align-items:center;justify-content:center;background:#F8FAFC;position:relative;overflow:hidden;">
            <div id="ffAppBefore" style="text-align:center;transition:opacity var(--duration-base) var(--ease-standard);">
              <div class="status-badge status-badge--pending" style="margin-bottom:var(--space-2);"><span class="status-dot"></span>Fitur Belum Dirilis</div>
              <div class="text-body">Aplikasi versi baru sudah di-deploy.</div>
              <div class="text-caption" style="color:var(--color-slate);">Tombol fitur baru tersembunyi bagi pengguna.</div>
            </div>
            <div id="ffAppAfter" style="position:absolute;inset:0;background:var(--color-white);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity var(--duration-base) var(--ease-standard);border-radius:var(--radius-md);border:1px solid var(--color-surface-border);">
              <div class="status-badge status-badge--success" style="margin-bottom:var(--space-2);"><span class="status-dot"></span>Fitur Dirilis</div>
              <div class="text-body" style="color:var(--color-dark);">Selamat datang! Fitur baru sekarang tersedia.</div>
              <div class="text-caption" style="color:var(--color-slate);">Feature flag diaktifkan — release ke pengguna akhir.</div>
            </div>
          </div>
          <div class="ff-controls" style="display:flex;gap:var(--space-1);">
            <button class="btn btn-primary" id="btnRelease" type="button" style="flex:1;">Aktifkan Fitur (Release)</button>
            <button class="btn btn-secondary" id="btnReset" type="button">Reset</button>
          </div>
          <div id="ffDeployStatus" style="margin-top:var(--space-1);display:flex;align-items:center;gap:var(--space-1);font-size:0.85rem;">
            <span class="status-dot" style="background:var(--color-success);"></span>
            <span style="color:var(--color-dark);font-weight:600;">Deploy: Selesai</span>
          </div>
        </div>
      </div>

      <!-- Right: Output + Explanation -->
      <div class="expl-side" style="display:flex;flex-direction:column;gap:var(--space-2);min-height:0;">
        <div class="expl-card card reveal" style="--stagger-delay:100ms;display:flex;flex-direction:column;gap:var(--space-1);border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2);background:var(--color-white);box-shadow:var(--shadow-sm);height:100%;">
          <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Output &amp; Penjelasan</div>
          <div id="explContent" style="flex:1;display:flex;flex-direction:column;gap:var(--space-2);overflow:hidden;">
            ${explHtml("deploy")}
          </div>
        </div>
      </div>
    </div>
  </div>
`;

const explHtml = (phase) => {
  if (phase === "release") {
    return `
      <div style="display:flex;flex-direction:column;gap:var(--space-2);">
        <div style="display:flex;align-items:center;gap:var(--space-2);">
          <span class="status-badge status-badge--success" style="font-size:0.75rem;"><span class="status-dot"></span>Status: Dirilis</span>
        </div>
        <h3 class="text-section-title" style="margin:0;">Apa yang terjadi saat Release?</h3>
        <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.7;">Feature flag diaktifkan. Fitur baru kini tersedia untuk semua pengguna akhir. Release adalah keputusan bisnis, bukan sekadar peristiwa teknis.</p>
        <div style="border:1px solid var(--color-surface-border);border-radius:var(--radius-md);padding:var(--space-2);background:rgba(34,160,107,0.06);">
          <div class="text-tech-label" style="display:block;margin-bottom:var(--space-1);">State: <span style="color:var(--color-success-dark);">Sudah dirilis</span></div>
          <div class="text-tech-label" style="display:block;">Trafik: 100% → Versi baru</div>
          <div class="text-tech-label" style="display:block;">Fitur: Terlihat semua pengguna</div>
        </div>
      </div>
    `;
  }
  return `
    <div style="display:flex;flex-direction:column;gap:var(--space-2);">
      <div style="display:flex;align-items:center;gap:var(--space-2);">
        <span class="status-badge status-badge--running" style="font-size:0.75rem;"><span class="status-dot"></span>Status: Di-deploy</span>
      </div>
      <h3 class="text-section-title" style="margin:0;">Apa yang terjadi saat Deploy?</h3>
      <p class="text-body" style="margin:0;color:var(--color-dark);line-height:1.7;">Artifact versi baru dipasang ke server produksi, tetapi trafik pengguna masih diarahkan ke versi yang stabil. Fitur baru belum terlihat oleh pengguna akhir.</p>
      <div style="border:1px solid var(--color-surface-border);border-radius:var(--radius-md);padding:var(--space-2);background:rgba(0,0,0,0.02);">
        <div class="text-tech-label" style="display:block;margin-bottom:var(--space-1);">State: <span style="color:var(--color-primary-dark);">Sudah di-deploy, belum dirilis</span></div>
        <div class="text-tech-label" style="display:block;">Trafik: 100% → Versi lama</div>
        <div class="text-tech-label" style="display:block;">Fitur: Tersembunyi (feature flag OFF)</div>
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const btnRelease = el.querySelector("#btnRelease");
  const btnReset = el.querySelector("#btnReset");
  const before = el.querySelector("#ffAppBefore");
  const after = el.querySelector("#ffAppAfter");
  const explContent = el.querySelector("#explContent");
  let released = false;

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01 }
  );
  el.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

  const setReleased = (on) => {
    released = on;
    if (on) {
      btnRelease.textContent = "Fitur Telah Dirilis";
      btnRelease.disabled = true;
      btnRelease.classList.replace("btn-primary", "btn-secondary");
      before.style.opacity = "0";
      before.style.pointerEvents = "none";
      after.style.opacity = "1";
      after.style.pointerEvents = "auto";
      explContent.innerHTML = explHtml("release");
    } else {
      btnRelease.textContent = "Aktifkan Fitur (Release)";
      btnRelease.disabled = false;
      btnRelease.classList.replace("btn-secondary", "btn-primary");
      before.style.opacity = "1";
      before.style.pointerEvents = "auto";
      after.style.opacity = "0";
      after.style.pointerEvents = "none";
      explContent.innerHTML = explHtml("deploy");
    }
  };

  btnRelease.addEventListener("click", () => setReleased(true));
  btnReset.addEventListener("click", () => setReleased(false));
};
