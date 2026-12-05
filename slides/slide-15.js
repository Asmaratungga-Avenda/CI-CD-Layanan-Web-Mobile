// Slide 15 — Branch & Approval (PRD SLIDE 15)
// Flow: Feature Branch → Pull Request → CI Test → Peer Review → Approval → Merge Main.
import { createSim } from "../js/sim.js";

export const id = "branch-approval";
export const order = 15;
export const title = "Branch & Approval";

const STEPS = [
  { no: "01", name: "Buat feature branch", role: "Developer", desc: "Buat branch baru dari main, misalnya feature/login, lalu kerjakan perubahan di sana.", why: "Perubahan terisolasi dan tidak mengganggu versi utama." },
  { no: "02", name: "Buka Pull Request", role: "Kolaborasi", desc: "Ajukan Pull Request agar perubahan dan tujuannya dapat diperiksa sebelum digabung.", why: "Pull Request menjadi tempat diskusi dan pemeriksaan perubahan." },
  { no: "03", name: "Jalankan CI test", role: "Otomatis", desc: "CI menjalankan lint, test, dan build; hasilnya harus lulus sebelum proses lanjut.", why: "Pemeriksaan otomatis menangkap masalah lebih awal." },
  { no: "04", name: "Peer review", role: "Reviewer", desc: "Rekan tim membaca kode, memberi masukan, lalu menyetujui perubahan.", why: "Review memastikan perubahan dipahami dan layak digabung." },
  { no: "05", name: "Approval gate", role: "Aturan merge", desc: "Gate menahan merge sampai CI lulus dan reviewer memberi approval.", why: "Aturan ini mencegah perubahan yang belum diperiksa masuk ke main." },
  { no: "06", name: "Merge ke main", role: "Integrasi", desc: "Setelah semua pemeriksaan dan approval terpenuhi, gabungkan perubahan ke main.", why: "Branch utama tetap menjadi versi bersama yang stabil." },
];

const CI_CHECKS = [
  { name: "Lint", desc: "Aturan dan gaya kode" },
  { name: "Unit test", desc: "Fungsi utama aplikasi" },
  { name: "Build", desc: "Artifact dapat dibuat" },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-2);">
    <div class="slide-head" style="flex-shrink:0;">
      <div class="text-caption" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Tata Kelola</div>
      <h2 class="text-slide-title">Branch &amp; Approval</h2>
      <p class="text-caption" style="color:var(--color-slate);max-width:820px;">Jalur perubahan berjalan di feature branch; merge ke main tertahan sampai approval diberikan. Klik node untuk penjelasan.</p>
    </div>

    <div class="git-wrap" style="flex:1;min-height:0;display:grid;grid-template-columns:1fr;gap:var(--space-2);overflow:hidden;">
      <div class="git-diagram-panel">
        <div class="git-section-label"><span>1</span> Jalur perubahan: feature/* → main</div>
        <div class="git-diagram" id="gitDiagram" data-gate-open="false">
          <div class="git-feature-label"><code>feature/*</code><span>branch kerja</span></div>
          <svg class="git-route-svg" viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <marker id="gitArrowMain" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#CBD5E1"></path>
              </marker>
              <marker id="gitArrowFeature" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#2563EB"></path>
              </marker>
              <marker id="gitArrowMerge" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#22A06B"></path>
              </marker>
            </defs>
            <path class="git-route-main" d="M 0 210 H 985" marker-end="url(#gitArrowMain)"></path>
            <path class="git-route-feature" d="M 100 210 C 100 148 100 132 100 70 H 900" marker-end="url(#gitArrowFeature)"></path>
            <path class="git-route-flow" d="M 100 210 C 100 148 100 132 100 70 H 900"></path>
            <path class="git-route-gate" d="M 900 70 C 900 120 900 160 900 210" marker-end="url(#gitArrowMerge)"></path>
            <circle class="git-route-runner" r="6">
              <animateMotion dur="5s" repeatCount="indefinite" path="M 100 210 C 100 148 100 132 100 70 H 900"></animateMotion>
            </circle>
            <circle class="git-route-runner git-route-runner-merge" r="6">
              <animateMotion dur="1.5s" repeatCount="indefinite" path="M 900 70 C 900 120 900 160 900 210"></animateMotion>
            </circle>
          </svg>
          <div class="git-lane git-lane-feature" role="list" aria-label="Tahap pada feature branch">
            ${STEPS.slice(0, 5).map((s, i) => `
              <button class="git-node${i === 0 ? " is-selected" : ""}" id="gn-${s.no}" data-step="${s.no}" type="button" aria-pressed="${i === 0}">
                <span class="git-step-no">${s.no}</span>
                <span class="git-step-copy"><strong>${s.name}</strong><small>${s.role}</small></span>
              </button>
            `).join("")}
          </div>
          <div class="git-lane git-lane-main" role="list" aria-label="Tahap pada main branch">
            <button class="git-node is-locked" id="gn-06" data-step="06" data-locked="true" type="button" aria-pressed="false">
              <span class="git-step-no">06</span>
              <span class="git-step-copy"><strong>Merge ke main</strong><small>Integrasi</small></span>
              <span class="git-step-state">Terkunci</span>
            </button>
          </div>
          <div class="git-main-label"><code>main</code><span>branch utama</span></div>
        </div>
      </div>

      <div class="git-bottom">
        <div class="git-detail">
          <div class="git-detail-label">2. Fungsi tahap yang dipilih</div>
          <div id="detailContent">${stepHtml("01", false)}</div>
        </div>
        <div class="ci-checks">
          <div class="ci-title">3. Jalankan CI checks</div>
          <div class="ci-check-list" role="list" aria-label="Status pemeriksaan CI">
            ${CI_CHECKS.map((check, i) => `
              <div class="ci-check" id="ci-check-${i}" data-ci-state="pending" role="listitem">
                <span class="ci-check-number">${i + 1}</span>
                <span class="ci-check-copy"><strong>${check.name}</strong><small>${check.desc}</small></span>
                <span class="ci-check-result">Menunggu</span>
              </div>
            `).join("")}
          </div>
          <div class="ci-controls">
            <button class="btn btn-primary" id="btnRunChecks" type="button">Run tests</button>
            <button class="btn btn-secondary" id="btnFailChecks" type="button">Simulasi gagal</button>
            <button class="btn btn-secondary" id="btnPauseChecks" type="button" disabled>Pause</button>
            <button class="btn btn-secondary" id="btnResetChecks" type="button">Reset</button>
          </div>
          <div id="ciStatus" role="status" aria-live="polite">Siap menjalankan pemeriksaan.</div>
        </div>
        <div class="gate-control">
          <div class="gate-title">4. Gate approval</div>
          <p>Syarat merge: CI lulus dan reviewer memberi approval.</p>
          <button class="btn btn-primary" id="btnGate" type="button" aria-pressed="false">Berikan approval</button>
          <span id="gateState" role="status">Menunggu approval — merge diblokir.</span>
        </div>
      </div>
    </div>
  </div>
`;

const stepHtml = (no, gateOpen) => {
  const s = STEPS.find((x) => x.no === no);
  const gateMessage =
    no === "05"
      ? gateOpen
        ? "Approval sudah diberikan; gate kini mengizinkan merge."
        : "Gate masih menahan merge sampai approval diberikan."
      : no === "06"
        ? gateOpen
          ? "Status: approval tersedia; merge ke main diizinkan."
          : "Status: terkunci. Berikan approval untuk mengizinkan merge."
        : "";
  return `
    <div class="step-detail">
      <div class="detail-step-head">
        <div class="git-step-no">${s.no}</div>
        <div>
          <h3 class="text-section-title">${s.name}</h3>
          <span class="text-caption">${s.role}</span>
        </div>
      </div>
      <div class="step-detail-copy">
        <p class="text-body">${s.desc}</p>
        <div class="step-purpose">
          <div class="text-caption">Mengapa penting?</div>
          <p class="text-body">${s.why}</p>
        </div>
        ${gateMessage ? `<div class="gate-message" data-open="${gateOpen}">${gateMessage}</div>` : ""}
      </div>
    </div>
  `;
};

export const mount = (el) => {
  const content = el.querySelector("#detailContent");
  const nodes = [...el.querySelectorAll(".git-node")];
  const diagram = el.querySelector("#gitDiagram");
  const btnGate = el.querySelector("#btnGate");
  const gateState = el.querySelector("#gateState");
  const checkNodes = CI_CHECKS.map((_, i) => el.querySelector(`#ci-check-${i}`));
  const ciStatus = el.querySelector("#ciStatus");
  const btnRunChecks = el.querySelector("#btnRunChecks");
  const btnFailChecks = el.querySelector("#btnFailChecks");
  const btnPauseChecks = el.querySelector("#btnPauseChecks");
  const btnResetChecks = el.querySelector("#btnResetChecks");
  const checkState = CI_CHECKS.map(() => "pending");
  let gateOpen = false;
  let ciPassed = false;
  let failAt = null;
  let selectedStep = "01";
  let ciSim;

  const showStep = (no) => {
    selectedStep = no;
    nodes.forEach((node) => {
      const selected = node.dataset.step === no;
      node.setAttribute("aria-pressed", String(selected));
      node.classList.toggle("is-selected", selected);
    });
    content.innerHTML = stepHtml(no, gateOpen);
  };

  const paintChecks = () => {
    checkNodes.forEach((node, i) => {
      const state = checkState[i];
      node.dataset.ciState = state;
      node.querySelector(".ci-check-result").textContent =
        state === "running" ? "Berjalan" :
          state === "success" ? "Lulus" :
            state === "failed" ? "Gagal" :
              state === "skipped" ? "Dilewati" : "Menunggu";
    });
  };

  const updateGate = () => {
    const mergeNode = el.querySelector("#gn-06");
    const mergeState = mergeNode.querySelector(".git-step-state");
    btnGate.textContent = gateOpen ? "Cabut approval" : "Setujui & buka gate";
    btnGate.disabled = !ciPassed && !gateOpen;
    btnGate.title = ciPassed ? "" : "Jalankan CI checks sampai lulus terlebih dahulu.";
    btnGate.classList.toggle("btn-primary", !gateOpen);
    btnGate.classList.toggle("btn-secondary", gateOpen);
    btnGate.setAttribute("aria-pressed", String(gateOpen));
    gateState.textContent = gateOpen
      ? "CI lulus + approval diberikan — merge diizinkan."
      : checkState.includes("failed")
        ? "CI gagal — merge tetap diblokir."
        : ciPassed
          ? "CI lulus — menunggu approval reviewer."
          : "Menunggu CI lulus — merge diblokir.";
    gateState.style.color = gateOpen ? "var(--color-success-dark)" : "var(--color-danger)";
    diagram.classList.toggle("gate-open", gateOpen);
    diagram.dataset.gateOpen = String(gateOpen);
    mergeNode.dataset.locked = String(!gateOpen);
    mergeNode.classList.toggle("is-locked", !gateOpen);
    mergeState.textContent = gateOpen ? "Siap merge" : "Terkunci";
    if (selectedStep === "05" || selectedStep === "06") {
      content.innerHTML = stepHtml(selectedStep, gateOpen);
    }
  };

  const setSimButtons = (status) => {
    const busy = status === "running" || status === "paused";
    btnRunChecks.disabled = busy;
    btnFailChecks.disabled = busy;
    btnPauseChecks.disabled = !busy;
    btnPauseChecks.textContent = status === "paused" ? "Resume" : "Pause";
    btnResetChecks.disabled = busy;
  };

  const simSteps = CI_CHECKS.flatMap((_, i) => [
    { type: "run", i, ms: 500 },
    { type: "end", i, ms: 350 },
  ]);
  ciSim = createSim({
    steps: simSteps,
    onStatus: setSimButtons,
    onStep: (step) => {
      const check = CI_CHECKS[step.i];
      if (step.type === "run") {
        checkState[step.i] = "running";
        ciStatus.textContent = `Menjalankan ${check.name}…`;
        paintChecks();
        return;
      }
      if (failAt === step.i) {
        checkState[step.i] = "failed";
        for (let i = step.i + 1; i < checkState.length; i++) checkState[i] = "skipped";
        ciPassed = false;
        gateOpen = false;
        ciStatus.textContent = `${check.name} gagal. Pemeriksaan berikutnya dilewati.`;
        paintChecks();
        updateGate();
        return "halt";
      }
      checkState[step.i] = "success";
      ciStatus.textContent = `${check.name} lulus.`;
      paintChecks();
    },
    onDone: (haltStep) => {
      if (haltStep) return;
      ciPassed = true;
      gateOpen = false;
      ciStatus.textContent = "Semua CI checks lulus. Approval reviewer masih diperlukan.";
      updateGate();
    },
  });

  const startChecks = (failureIndex = null) => {
    failAt = failureIndex;
    ciPassed = false;
    gateOpen = false;
    checkState.fill("pending");
    ciStatus.textContent = "Menjalankan pemeriksaan CI…";
    paintChecks();
    updateGate();
    ciSim.start();
  };

  const resetChecks = () => {
    ciSim.reset();
    failAt = null;
    ciPassed = false;
    gateOpen = false;
    checkState.fill("pending");
    ciStatus.textContent = "Siap menjalankan pemeriksaan.";
    paintChecks();
    updateGate();
  };

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      showStep(node.dataset.step);
    });
  });

  btnGate.addEventListener("click", () => {
    if (!ciPassed) return;
    gateOpen = !gateOpen;
    updateGate();
  });

  btnRunChecks.addEventListener("click", () => startChecks());
  btnFailChecks.addEventListener("click", () => startChecks(1));
  btnPauseChecks.addEventListener("click", () => {
    const resuming = ciSim.status === "paused";
    ciSim.toggle();
    ciStatus.textContent = resuming ? "CI checks dilanjutkan." : "CI checks dijeda.";
  });
  btnResetChecks.addEventListener("click", resetChecks);

  paintChecks();
  updateGate();
  showStep("01");
};
