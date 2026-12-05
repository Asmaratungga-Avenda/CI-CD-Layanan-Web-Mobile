// Slide 24 — Penutup (PRD SLIDE 24)
// Elegant Technology Closing — asymmetrical, large typography, tech visual elements.
export const id = "closing";
export const order = 24;
export const title = "Closing — Thank You";

const MEMBERS = [
  "Yudhistira Empi",
  "Asmaratungga Avenga Darma Putra",
  "Eka Yuvita sari Diningrum",
  "Hikmah Nutriana",
  "M. Adzhahabi Putra Darmawan",
  "Moh Farhan Ali",
  "Fera Adelia",
];

export const render = () => `
  <div class="slide-content reveal visible" style="--stagger-base: 60ms;">
    <div class="closing-body" style="display:flex;flex-direction:column;height:100%;width:100%;position:relative;overflow:hidden;">
      <!-- Decorative element top-right -->
      <div class="closing-decoration" style="position:absolute;top:-80px;right:-80px;width:480px;height:480px;overflow:hidden;pointer-events:none;opacity:0.25;">
        <svg width="480" height="480" style="display:block;">
          <defs>
            <pattern id="g2" width="48" height="48" patternType="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="var(--color-primary)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g2)"/>
          <circle cx="240" cy="240" r="180" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-dasharray="120 120"/>
        </svg>
      </div>

      <!-- Left: large typography -->
      <div class="closing-main" style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:var(--space-8) var(--space-8) var(--space-8) var(--space-10);max-width:720px;z-index:2;">
        <div class="closing-kicker" style="font-family:var(--font-heading);font-weight:700;font-size:clamp(0.9rem,1.2vw,1.1rem);letter-spacing:0.15em;text-transform:uppercase;color:var(--color-primary);margin-bottom:var(--space-3);">
          Akhir dari Presentasi
        </div>

        <h1 class="text-display" style="color:var(--color-dark);max-width:640px;line-height:1.05;letter-spacing:-0.02em;">
          Terima Kasih.
        </h1>

        <p class="text-section-title" style="color:var(--color-slate);font-size:clamp(1.1rem,1.6vw,1.375rem);max-width:520px;margin-top:var(--space-2);line-height:1.6;">
          CI/CD for Web &amp; Mobile Services
        </p>

        <div class="closing-divider" style="width:48px;height:3px;background:var(--color-primary);margin-top:var(--space-4);border-radius:2px;"></div>
      </div>

      <!-- Right: tech visual + member list -->
      <div class="closing-visual" style="flex:1;display:flex;align-items:center;justify-content:center;padding:var(--space-6);z-index:2;position:relative;">
        <div class="closing-node-map" style="position:relative;width:340px;height:320px;">
          <div class="closing-node" style="--x:15%;--y:25%;">
            <div class="closing-node-dot" style="background:var(--color-primary);"></div>
            <div class="closing-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Commit</div>
          </div>
          <div class="closing-node" style="--x:50%;--y:12%;">
            <div class="closing-node-dot" style="background:var(--color-primary);"></div>
            <div class="closing-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Build</div>
          </div>
          <div class="closing-node" style="--x:85%;--y:40%;">
            <div class="closing-node-dot" style="background:var(--color-success);"></div>
            <div class="closing-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Test</div>
          </div>
          <div class="closing-node" style="--x:65%;--y:78%;">
            <div class="closing-node-dot" style="background:var(--color-primary);"></div>
            <div class="closing-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Deploy</div>
          </div>
          <div class="closing-node" style="--x:30%;--y:88%;">
            <div class="closing-node-dot" style="background:var(--color-success);"></div>
            <div class="closing-node-label" style="font-family:var(--font-tech);font-size:0.7rem;color:var(--color-slate);">Release</div>
          </div>
          <svg class="closing-node-links" style="position:absolute;inset:0;width:100%;height:100%;display:block;">
            <line x1="15%" y1="25%" x2="50%" y2="12%" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
            <line x1="50%" y1="12%" x2="85%" y2="40%" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
            <line x1="85%" y1="40%" x2="65%" y2="78%" stroke="var(--color-success)" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
            <line x1="65%" y1="78%" x2="30%" y2="88%" stroke="var(--color-success)" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
          </svg>
        </div>
      </div>

      <!-- Bottom bar: academic info + members -->
      <div class="closing-foot" style="flex-shrink:0;padding:var(--space-4) var(--space-10);display:flex;flex-direction:column;gap:var(--space-2);z-index:2;">
        <div class="closing-info" style="display:flex;gap:var(--space-4);justify-content:flex-start;flex-wrap:wrap;color:var(--color-slate);font-size:clamp(0.85rem,1vw,0.95rem);">
          <span>Kelompok 4</span>
          <span>&middot;</span>
          <span>Sistem Terdistribusi (3 SKS)</span>
          <span>&middot;</span>
          <span>Informatika — ITSK RS dr. Soepraoen Malang</span>
        </div>
        <div class="closing-members" style="display:flex;flex-direction:column;gap:4px;color:var(--color-dark-muted);font-size:clamp(0.8rem,0.9vw,0.9rem);">
          ${MEMBERS.map((m) => `<span style="padding-left:16px;">&#8226; ${m}</span>`).join("")}
        </div>
      </div>
    </div>
  </div>
`;

export const mount = () => {
  // Closing slide — no interactivity needed.
};
