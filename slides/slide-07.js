// Slide 07 — Push, Lint & Test (PRD SLIDE 07)
// Educational code example — NOT a quote from the source PowerPoint.
import { copyText } from "../js/utilities.js";

export const id = "push-lint-test";
export const order = 7;
export const title = "Push, Lint & Test";

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-3);">
    <div class="slide-head" style="flex-shrink:0;">
      <h2 class="text-slide-title">Push, Lint &amp; Test</h2>
      <p class="text-caption" style="color:var(--color-dark-muted);">Statis linting dan pengujian otomatis setelah kode dipush.</p>
    </div>

    <div class="split-wrap" style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);height:68%;overflow-y:auto;">
      <div class="code-card" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-3);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-3);">
        <div class="code-header" style="display:flex;justify-content:space-between;align-items:center;">
          <div class="text-caption" style="color:var(--color-dark-muted);">contoh.js &mdash; demonstrasi edukatif</div>
          <button class="btn-icon" id="btnCopy" type="button" title="Salin kode">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          </button>
        </div>
        <pre class="code-block" style="flex:1;overflow:auto;background:#0b1021;border-radius:var(--radius-md);padding:var(--space-3);"><code class="lang-js"><span class="kwd">function</span> <span class="fn">calculateTotal</span>(<span class="prm">price</span>, <span class="prm">quantity</span>) {
    <span class="kwd">return</span> price * quantity;
}

<span class="kwd">console</span><span class="op">.</span><span class="fn">assert</span>(
    calculateTotal(10000, 2) === 20000,
    <span class="str">"Test failed"</span>
);

<span class="kwd">console</span><span class="op">.</span><span class="fn">log</span>(<span class="str">"Test completed"</span>);
</code></pre>
        <p class="text-caption" style="color:var(--color-dark-muted);font-size:0.85rem;">Kode di atas adalah contoh edukatif tambahan, bukan kutipan dari PowerPoint sumber.</p>
      </div>

      <div class="output-card" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-3);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2);overflow-y:auto;">
        <div class="text-caption" style="color:var(--color-dark-muted);">Output ilustrasi</div>
        <div class="term" style="flex:1;background:#0d1117;border-radius:var(--radius-md);padding:var(--space-3);color:var(--color-white);font-family:var(--font-tech);font-size:0.85rem;line-height:1.6;overflow-y:auto;">
          <div class="term-line"><span style="color:#569cd6">PASS:</span> calculateTotal(10000, 2)</div>
          <div class="term-line"><span style="color:#569cd6">Expected:</span> 20000</div>
          <div class="term-line"><span style="color:#569cd6">Received:</span> 20000</div>
          <div class="term-line" style="margin-top:var(--space-2);color:var(--color-grass);"><span class="status-dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:currentColor;margin-right:6px;"></span>Status: TEST PASSED.</div>
        </div>
      </div>
    </div>

    <div class="explain-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:var(--space-3);margin-top:auto;">
      <div class="expl-item card reveal">
        <div class="text-caption" style="color:var(--color-dark-muted);">Fungsi &amp; Input</div>
        <p class="text-body" style="margin-top:8px;">Fungsi <code>calculateTotal</code> mengalikan harga dengan kuantitas. Input: <code>price</code> dan <code>quantity</code>.</p>
      </div>
      <div class="expl-item card reveal" style="--stagger-delay:100ms;">
        <div class="text-caption" style="color:var(--color-dark-muted);">Proses &amp; Output</div>
        <p class="text-body" style="margin-top:8px;">Proses perkalian sederhana. Expected output: <code>20000</code>, Actual output: <code>20000</code> &mdash; cocok.</p>
      </div>
    </div>

    <p class="text-caption" style="margin-top:auto;color:var(--color-dark-muted);">Pengujian dalam pipeline mencegah kode cacat melanjutkan ke tahap build dan deploy.</p>
  </div>
`;

export const mount = (el) => {
  const btn = el.querySelector("#btnCopy");
  const code = el.querySelector(".code-block code");
  btn.addEventListener("click", async () => {
    const orig = btn.innerHTML;
    try {
      await copyText(code.textContent);
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      btn.classList.add("btn-primary");
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.classList.remove("btn-primary");
      }, 1400);
    } catch (error) {
      console.error("Gagal menyalin kode:", error);
      btn.title = "Clipboard tidak tersedia";
    }
  });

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