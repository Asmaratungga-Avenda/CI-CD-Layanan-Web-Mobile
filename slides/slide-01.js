// Slide 01 — Cover (PRD SLIDE 01)
// Modern Technology Editorial Cover — asymmetrical composition, abstract tech visualization.
export const id = "cover";
export const order = 1;
export const title = "Cover — CI/CD Layanan Web & Mobile";

const MEMBERS = [
  "Yudhistira Empi",
  "Asmaratungga Avenda Darma Putra",
  "Eka Yuvita sari Diningrum",
  "Hikmah Nutriana",
  "M. Adzhahabi Putra Darmawan",
  "Moh Farhan Ali",
  "Fera Adelia",
];

export const render = () => `
  <div class="slide-content reveal visible" style="--stagger-base: 60ms;">
    <div class="cover-body" style="display:grid;grid-template-columns:minmax(0,1.15fr) minmax(280px,0.85fr);grid-template-rows:minmax(0,1fr) auto;height:100%;width:100%;position:relative;overflow:hidden;">
      <!-- Decorative tech grid lines (top-right abstract element) -->
      <div class="cover-decoration" style="position:absolute;top:-60px;right:-60px;width:420px;height:420px;overflow:hidden;pointer-events:none;opacity:0.35;">
        <svg width="420" height="420" style="display:block;">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-primary)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
          <circle cx="210" cy="210" r="140" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-dasharray="100 100"/>
          <circle cx="210" cy="210" r="80" fill="none" stroke="var(--color-slate)" stroke-width="1" stroke-dasharray="40 40"/>
        </svg>
      </div>

      <!-- Left: kicker + title + subtitle (asymmetrical, not centered) -->
      <div class="cover-main" style="grid-column:1;grid-row:1;display:flex;flex-direction:column;justify-content:center;padding:var(--space-3);width:100%;min-height:0;z-index:2;">
        <div class="cover-kicker" style="display:inline-flex;align-items:center;gap:var(--space-1);font-family:var(--font-heading);font-weight:700;font-size:clamp(0.85rem,1vw,1rem);letter-spacing:0.2em;text-transform:uppercase;color:var(--color-primary);margin-bottom:var(--space-3);">
          <span style="display:inline-block;width:24px;height:4px;background:var(--color-primary);border-radius:2px;"></span>
          Sistem Terdistribusi &middot; 3 SKS
        </div>

        <h1 class="text-display" style="color:var(--color-dark);max-width:600px;line-height:1.05;letter-spacing:-0.02em;">
          CI/CD Layanan Web &amp; Mobile
        </h1>

        <p class="text-body" style="color:var(--color-slate);font-size:clamp(1rem,1.2vw,1.125rem);max-width:520px;line-height:1.7;margin-top:var(--space-3);">
          Perancangan Pipeline Otomatis untuk Integrasi, Pengujian, dan Distribusi Layanan Terdistribusi.
        </p>

        <div class="cover-divider" style="width:48px;height:3px;background:var(--color-primary);margin-top:var(--space-4);border-radius:2px;"></div>
      </div>

      <!-- Right: tech node visualization (abstract pipeline) -->
      <div class="cover-visual" style="grid-column:2;grid-row:1;display:flex;align-items:center;justify-content:center;padding:var(--space-2);min-width:0;min-height:0;z-index:2;position:relative;">
        <div class="cover-node-map" style="position:relative;width:min(320px,100%);aspect-ratio:16 / 15;">
          <div class="cover-node" style="--x:20%;--y:30%;">
            <div class="cover-node-dot" style="background:var(--color-primary);"></div>
            <div class="cover-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Source</div>
          </div>
          <div class="cover-node" style="--x:50%;--y:15%;">
            <div class="cover-node-dot" style="background:var(--color-primary);"></div>
            <div class="cover-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Build</div>
          </div>
          <div class="cover-node" style="--x:80%;--y:45%;">
            <div class="cover-node-dot" style="background:var(--color-success);"></div>
            <div class="cover-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Test</div>
          </div>
          <div class="cover-node" style="--x:60%;--y:75%;">
            <div class="cover-node-dot" style="background:var(--color-primary);"></div>
            <div class="cover-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Deploy</div>
          </div>
          <div class="cover-node" style="--x:25%;--y:80%;">
            <div class="cover-node-dot" style="background:var(--color-success);"></div>
            <div class="cover-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Release</div>
          </div>
          <svg class="cover-node-links" style="position:absolute;inset:0;width:100%;height:100%;display:block;">
            <line x1="20%" y1="30%" x2="50%" y2="15%" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
            <line x1="50%" y1="15%" x2="80%" y2="45%" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
            <line x1="80%" y1="45%" x2="60%" y2="75%" stroke="var(--color-success)" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
            <line x1="60%" y1="75%" x2="25%" y2="80%" stroke="var(--color-success)" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <!-- Bottom bar: academic info + members -->
      <div class="cover-foot" style="grid-column:1 / -1;grid-row:2;padding:var(--space-2) var(--space-4);display:flex;flex-direction:column;gap:var(--space-1);z-index:2;">
        <div class="cover-info" style="display:flex;gap:12px;justify-content:flex-start;flex-wrap:wrap;color:var(--color-slate);font-size:clamp(0.75rem,0.9vw,0.9rem);">
          <span>Kelompok 4</span>
          <span>&middot;</span>
          <span>Pertemuan 12</span>
          <span>&middot;</span>
          <span>Informatika — ITSK RS dr. Soepraoen Malang</span>
        </div>
        <div class="cover-members" style="display:grid;grid-template-columns:repeat(4,minmax(0,max-content));gap:4px 16px;color:var(--color-dark-muted);font-size:clamp(0.7rem,0.8vw,0.82rem);">
          ${MEMBERS.map((m) => `<span style="padding-left:16px;">&#8226; ${m}</span>`).join("")}
        </div>
      </div>
    </div>
  </div>
`;

export const mount = () => {
  // Cover tidak lagi menjadi pop up pembuka; presentasi mulai langsung di slide berikutnya.
};
