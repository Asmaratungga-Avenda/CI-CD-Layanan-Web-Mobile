// Slide 18 — GitHub Actions Workflow (PRD SLIDE 18)
// YAML + penjelasan + simulasi workflow dengan animasi flow yang menarik.
import { copyText } from "../js/utilities.js";

export const id = "github-actions";
export const order = 18;
export const title = "GitHub Actions Workflow";

const YAML_LINES = [
  { text: "name: Pipeline Aplikasi Kelompok", cls: "kwd", explain: "name" },
  { text: "", cls: "blank", explain: null },
  { text: "on:", cls: "kwd", explain: "on" },
  { text: "  push:", cls: "kwd", explain: "on" },
  { text: "    branches: [main]", cls: "str", explain: "on" },
  { text: "", cls: "blank", explain: null },
  { text: "jobs:", cls: "kwd", explain: "jobs" },
  { text: "  build-and-deploy:", cls: "kwd", explain: "jobs" },
  { text: "    runs-on: ubuntu-latest", cls: "str", explain: "jobs" },
  { text: "", cls: "blank", explain: null },
  { text: "    steps:", cls: "kwd", explain: "steps" },
  { text: "      - uses: actions/checkout@v4", cls: "str", explain: "steps" },
  { text: "", cls: "blank", explain: null },
  { text: "      - name: Install, Lint and Test", cls: "str", explain: "steps" },
  { text: "        run: npm ci && npm run lint && npm test", cls: "str", explain: "steps" },
  { text: "", cls: "blank", explain: null },
  { text: "      - name: Build", cls: "str", explain: "steps" },
  { text: "        run: npm run build", cls: "str", explain: "steps" },
  { text: "", cls: "blank", explain: null },
  { text: "      - name: Deploy", cls: "str", explain: "steps" },
  { text: "        run: ./deploy.sh", cls: "str", explain: "steps" },
  { text: "        env:", cls: "kwd", explain: "secrets" },
  { text: "          API_TOKEN: ${{ secrets.DEPLOY_TOKEN }}", cls: "str", explain: "secrets" },
];

const EXPLAIN = {
  name: "Nama workflow yang ditampilkan di tab Actions GitHub. Membantu tim mengidentifikasi pipeline mana yang sedang berjalan.",
  on: "Menentukan kapan workflow dimulai — di sini otomatis terpicu saat ada push ke branch <code>main</code>.",
  jobs: "Definisi pekerjaan yang dijalankan di runner VM (<code>ubuntu-latest</code>). Setiap job berjalan secara terisolasi.",
  steps: "Urutan aksi yang dijalankan secara berurutan — checkout, install/lint/test, build, dan deploy.",
  secrets: "Variabel rahasia yang melindungi kredensial server dan signing key tanpa disimpan langsung di Git.",
};

const SIM_STEPS = [
  { label: "Checkout", desc: "Ambil kode", icon: "⬇️" },
  { label: "Install", desc: "Pasang paket", icon: "📦" },
  { label: "Lint & Test", desc: "Periksa kode", icon: "🧪" },
  { label: "Build", desc: "Buat artifact", icon: "🏗️" },
  { label: "Deploy", desc: "Kirim rilis", icon: "🚀" },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-4);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Implementasi</div>
      <h2 class="text-slide-title">GitHub Actions Workflow</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:720px;">File: <code>.github/workflows/ci-cd.yml</code> — simulasi sisi klien, bukan eksekusi GitHub Actions nyata.</p>
    </div>

    <div class="work-wrap" style="flex:1;min-height:0;display:grid;grid-template-columns:1.15fr 1fr;gap:var(--space-3);overflow:hidden;">
      <!-- Left: Code editor -->
      <div class="editor-card" style="border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);display:flex;flex-direction:column;background:#0b1021;box-shadow:var(--shadow-sm);height:100%;overflow:hidden;">
        <div class="editor-header" style="display:flex;align-items:center;gap:var(--space-2);padding:var(--space-2);border-bottom:1px solid #1c2333;flex-shrink:0;">
          <div class="text-caption" style="color:#8b949e;font-size:0.75rem;">.github/workflows/ci-cd.yml</div>
          <div class="text-caption" style="color:#8b949e;font-size:0.75rem;margin-left:auto;">Read-only</div>
          <button class="btn-icon" id="btnCopyYaml" type="button" title="Salin kode" style="padding:4px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          </button>
        </div>
        <pre class="yaml-block" style="flex:1;overflow:auto;padding:var(--space-3);font-family:var(--font-tech);font-size:0.82rem;line-height:1.7;color:#c9d1d9;">
${YAML_LINES.map((l, i) => {
  if (l.cls === "blank") return `<div class="yl-blank" style="height:1.2em;"></div>`;
  const esc = (s) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const color = l.cls === "kwd" ? "color:#ff7b72;" : l.cls === "str" ? "color:#a5d6ff;" : "";
  return `<div class="yl-line" data-explain="${l.explain || ''}" data-idx="${i}" style="${color}">${esc(l.text)}</div>`;
}).join("")}
        </pre>
      </div>

      <!-- Right: Explanation + Simulation -->
      <div class="right-side" style="display:flex;flex-direction:column;gap:var(--space-2);height:100%;min-height:0;overflow:hidden;">
        <!-- Explanation -->
        <div class="expl-card" style="flex:0 0 148px;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2);overflow:hidden;">
          <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Penjelasan Sintaks</div>
          <div id="yamlExpl" style="flex:1;display:flex;flex-direction:column;gap:var(--space-2);overflow:hidden;">
            ${explHtml("name")}
          </div>
          <p class="text-caption" style="flex-shrink:0;color:var(--color-slate);font-size:0.72rem;line-height:1.25;">Contoh ini perlu script npm, runner, deploy.sh, dan secret yang telah dikonfigurasi.</p>
        </div>

        <!-- Simulation -->
        <div class="wf-sim" style="flex:1;min-height:0;border:1px solid var(--color-surface-border);border-radius:var(--radius-lg);padding:var(--space-2);background:var(--color-white);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:var(--space-2);overflow:hidden;">
          <div class="wf-sim-head">
            <div class="text-caption" style="color:var(--color-slate);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Alur Workflow</div>
            <span>Push ke <code>main</code> → deploy</span>
          </div>
          <div class="wf-flow" id="wfFlow" role="list" aria-label="Tahapan simulasi workflow" style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;overflow:visible;">
            ${SIM_STEPS.map((s, i) => simStep(s.label, s.desc, s.icon, i, "pending")).join("")}
          </div>
          <div class="wf-status" id="wfStatus" style="flex-shrink:0;font-family:var(--font-heading);font-weight:700;font-size:0.875rem;color:var(--color-dark);">Siap menjalankan workflow.</div>
          <div class="wf-controls" style="flex-shrink:0;display:flex;gap:var(--space-2);">
            <button class="btn btn-primary" id="btnRunWf" type="button" style="flex:1;">Jalankan Simulasi Sukses</button>
            <button class="btn btn-secondary" id="btnFailWf" type="button" style="flex:1;">Skenario Gagal</button>
            <button class="btn btn-secondary" id="btnResetWf" type="button">Reset</button>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

const explHtml = (key) => `
  <div class="expl-item" id="expl-${key}" style="display:flex;flex-direction:column;gap:6px;padding:var(--space-2);border:1px solid var(--color-surface-border);border-radius:var(--radius-md);background:var(--color-surface-bg);opacity:1;transition:opacity var(--duration-base) var(--ease-standard),transform var(--duration-base) var(--ease-standard);">
    <div class="text-body">${EXPLAIN[key]}</div>
  </div>
`;

const simStep = (label, desc, icon, idx, state) => {
  return `
    <div class="wf-step" id="wf-step-${idx}" data-state="${state}" role="listitem" aria-label="${label}: ${desc}">
      <div class="wf-step-icon">${icon}</div>
      <div class="wf-step-name">${label}</div>
      <div class="wf-step-desc">${desc}</div>
      ${idx < SIM_STEPS.length - 1 ? `<div class="wf-arrow" aria-hidden="true">&#8594;</div>` : ""}
    </div>
  `;
};

export const mount = (el) => {
  const btnCopy = el.querySelector("#btnCopyYaml");
  const lines = el.querySelectorAll(".yl-line");
  const expl = el.querySelector("#yamlExpl");
  const status = el.querySelector("#wfStatus");
  const btnRun = el.querySelector("#btnRunWf");
  const btnFail = el.querySelector("#btnFailWf");
  const btnReset = el.querySelector("#btnResetWf");
  let running = false;
  let simulationRun = 0;
  let simTimer = null;

  let activeExplainKey = "name";
  const switchExplain = (key) => {
    if (!key || !EXPLAIN[key]) return;
    const old = expl.querySelector("#expl-" + activeExplainKey);
    const neu = expl.querySelector("#expl-" + key);
    if (!neu) return;
    old.style.opacity = "0";
    old.style.transform = "translateX(-8px)";
    setTimeout(() => {
      old.remove();
      const t = document.createElement("template");
      t.innerHTML = explHtml(key).trim();
      expl.appendChild(t.content.firstElementChild);
      const newEl = expl.querySelector("#expl-" + key);
      newEl.style.opacity = "0";
      newEl.style.transform = "translateX(8px)";
      requestAnimationFrame(() => {
        newEl.style.opacity = "1";
        newEl.style.transform = "translateX(0)";
      });
      activeExplainKey = key;
    }, 120);
  };

  lines.forEach((line) => {
    const key = line.dataset.explain;
    line.addEventListener("mouseenter", () => {
      lines.forEach((l) => l.style.opacity = "0.45");
      line.style.opacity = "1";
      line.style.filter = "brightness(1.2)";
      line.style.background = "rgba(37,99,235,0.12)";
      line.style.borderRadius = "var(--radius-sm)";
      line.style.paddingInlineStart = "var(--space-2)";
      if (key) switchExplain(key);
    });
    line.addEventListener("mouseleave", () => {
      lines.forEach((l) => l.style.opacity = "1");
      line.style.filter = "";
      line.style.background = "";
      line.style.paddingInlineStart = "";
    });
  });

  btnCopy.addEventListener("click", async () => {
    const orig = btnCopy.innerHTML;
    try {
      await copyText(YAML_LINES.map((l) => l.text).join("\n"));
      btnCopy.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      setTimeout(() => (btnCopy.innerHTML = orig), 1400);
    } catch (error) {
      console.error("Gagal menyalin YAML:", error);
      btnCopy.title = "Clipboard tidak tersedia";
    }
  });

  const setStatus = (txt, color) => {
    status.textContent = txt;
    status.style.color = color || "var(--color-dark)";
  };

  const resetSteps = () => {
    SIM_STEPS.forEach((_, i) => {
      const step = el.querySelector(`#wf-step-${i}`);
      if (!step) return;
      const icon = step.querySelector(".wf-step-icon");
      step.dataset.state = "pending";
      icon.textContent = SIM_STEPS[i].icon;
      step.style.borderColor = "var(--color-surface-border)";
      step.style.background = "var(--color-white)";
      const arrow = step.querySelector(".wf-arrow");
      if (arrow) {
        arrow.classList.remove("is-filled");
        arrow.style.color = "var(--color-slate)";
      }
    });
  };

  const animateStep = (idx, state) => {
    const step = el.querySelector(`#wf-step-${idx}`);
    if (!step) return;
    const icon = step.querySelector(".wf-step-icon");
    step.dataset.state = state;
    const arrow = step.querySelector(".wf-arrow");
    if (state === "ok") {
      icon.textContent = "✅";
      if (arrow) {
        arrow.classList.add("is-filled");
        arrow.style.color = "var(--color-success-dark)";
      }
    } else if (state === "fail") {
      icon.textContent = "❌";
      if (arrow) arrow.style.color = "var(--color-danger)";
    } else if (state === "running") {
      icon.textContent = "↻";
      if (arrow) arrow.classList.remove("is-filled");
    } else if (state === "skipped") {
      icon.textContent = "—";
      if (arrow) arrow.style.color = "var(--color-slate)";
    }
  };

  const runWf = (failAt = null) => {
    if (running) return;
    running = true;
    const runId = ++simulationRun;
    clearTimeout(simTimer);
    btnRun.disabled = true;
    btnFail.disabled = true;
    btnReset.disabled = true;
    resetSteps();
    setStatus("Sedang berjalan...", "var(--color-primary-dark)");

    let i = 0;
    const step = () => {
      if (!running || runId !== simulationRun) return;
      if (i >= SIM_STEPS.length) {
        setStatus("Workflow selesai dengan kode keluar 0.", "var(--color-success-dark)");
        running = false;
        btnRun.disabled = false;
        btnFail.disabled = false;
        btnReset.disabled = false;
        return;
      }
      const s = SIM_STEPS[i];
      animateStep(i, "running");
      setStatus("Berjalan: " + s.label + "…", "var(--color-primary-dark)");
      simTimer = setTimeout(() => {
        if (!running || runId !== simulationRun) return;
        if (failAt && s.label.includes(failAt)) {
          animateStep(i, "fail");
          setStatus("Workflow gagal pada: " + s.label, "var(--color-danger)");
          for (let j = i + 1; j < SIM_STEPS.length; j++) animateStep(j, "skipped");
          running = false;
          btnRun.disabled = false;
          btnFail.disabled = false;
          btnReset.disabled = false;
          return;
        }
        animateStep(i, "ok");
        setStatus(s.label + " selesai.", "var(--color-success-dark)");
        i++;
        simTimer = setTimeout(step, 300);
      }, 650);
    };
    step();
  };

  btnRun.addEventListener("click", () => runWf());
  btnFail.addEventListener("click", () => runWf("Test"));
  btnReset.addEventListener("click", () => {
    simulationRun++;
    running = false;
    clearTimeout(simTimer);
    simTimer = null;
    resetSteps();
    setStatus("Siap menjalankan workflow.", "var(--color-dark)");
    btnRun.disabled = false;
    btnFail.disabled = false;
    btnReset.disabled = false;
  });
};
