// Slide 06 — Pipeline End-to-End
// Simulasi berbasis state (createSim): Pending → Running → Success/Failed/Skipped,
// konektor ikut progres, Pause/Resume/Reset, gagal di Scan menghentikan tahap berikutnya.
// Semua visual adalah ILUSTRASI EDUKATIF sisi klien, bukan eksekusi CI nyata.
import { createSim } from "../js/sim.js";

export const id = "pipeline-e2e";
export const order = 6;
export const title = "Pipeline End-to-End";

const STAGES = [
  { no: "01", name: "Push", desc: "Kirim kode Git ke repositori.",
    more: "Developer mengirim perubahan kode ke repositori Git. Inilah pemicu yang menggerakkan seluruh pipeline.",
    scene: ["Commit", "→", "Repo Git"], log: "kode diterima repositori Git" },
  { no: "02", name: "Lint/Test", desc: "Uji fungsi dan gaya kode otomatis.",
    more: "Gaya kode diperiksa (lint) dan pengujian otomatis dijalankan. Gagal lebih awal agar kesalahan tidak mengalir ke tahap berikutnya.",
    scene: ["Lint ✓", "Unit ✓", "Integration ✓"], log: "lint dan pengujian otomatis lulus" },
  { no: "03", name: "Build", desc: "Kompilasi aplikasi menjadi biner.",
    more: "Source code dikompilasi menjadi hasil build (biner) yang siap diperiksa dan dikemas.",
    scene: ["Source", "→", "Biner"], log: "source code dikompilasi menjadi biner" },
  { no: "04", name: "Scan", desc: "Audit celah keamanan (Quality Gate).",
    more: "Pemeriksaan keamanan berfungsi sebagai Quality Gate: bila gagal, tahap Package dan Deploy tidak dilanjutkan.",
    scene: ["Dependency", "SAST", "Quality Gate"], log: "pemeriksaan keamanan melewati Quality Gate" },
  { no: "05", name: "Package", desc: "Kemas artifact rilis.",
    more: "Hasil build dikemas menjadi artifact rilis, misalnya Docker Image atau AAB.",
    scene: ["Biner", "→", "Artifact"], log: "artifact rilis terbentuk" },
  { no: "06", name: "Deploy", desc: "Distribusikan layanan.",
    more: "Artifact didistribusikan ke layanan sebagai tahap akhir pipeline.",
    scene: ["Artifact", "→", "Layanan"], log: "artifact didistribusikan ke layanan" },
];

const STATUS_TEXT = { pending: "Pending", running: "Running", success: "Success", failed: "Failed", skipped: "Dilewati" };

export const render = () => `
  <div class="slide-content p6">
    <div class="slide-head">
      <h2 class="text-slide-title">Pipeline End-to-End</h2>
      <p class="text-caption p6-sub">Enam tahap dari kode hingga distribusi. Hover atau klik tahap untuk detail. Semuanya simulasi sisi klien, bukan eksekusi CI nyata.</p>
    </div>

    <div class="p6-track" role="list" aria-label="Tahap pipeline">
      ${STAGES.map((s, i) => `
        <button type="button" role="listitem" class="p6-node" data-idx="${i}" data-status="pending" aria-label="Tahap ${s.no} ${s.name}: ${s.desc}">
          <span class="p6-no">${s.no}</span>
          <span class="p6-name">${s.name}</span>
          <span class="p6-status">Pending</span>
          <span class="p6-tip" role="tooltip">${s.desc}</span>
        </button>
        ${i < STAGES.length - 1 ? `<span class="p6-link" data-link="${i}" aria-hidden="true"><i></i></span>` : ""}
      `).join("")}
    </div>

    <div class="p6-lower">
      <div class="p6-detail" id="p6Detail" aria-live="polite"></div>
      <div class="p6-log" id="p6Log" aria-label="Log simulasi">
        <div class="p6-log-title">Log (ILUSTRASI simulasi)</div>
        <ul id="p6LogList"><li class="muted">Tekan Run Pipeline untuk memulai.</li></ul>
        <div class="p6-result" id="p6Result" hidden></div>
      </div>
    </div>

    <div class="p6-controls">
      <button class="btn btn-primary" id="p6Run" type="button">Run Pipeline</button>
      <button class="btn btn-secondary" id="p6Fail" type="button">Run dengan Gagal di Scan</button>
      <button class="btn btn-secondary" id="p6Pause" type="button" disabled>Pause</button>
      <button class="btn btn-secondary" id="p6Reset" type="button">Reset Simulation</button>
    </div>
  </div>
`;

export const mount = (el) => {
  const nodes = [...el.querySelectorAll(".p6-node")];
  const links = [...el.querySelectorAll(".p6-link")];
  const detail = el.querySelector("#p6Detail");
  const logList = el.querySelector("#p6LogList");
  const result = el.querySelector("#p6Result");
  const btnRun = el.querySelector("#p6Run");
  const btnFail = el.querySelector("#p6Fail");
  const btnPause = el.querySelector("#p6Pause");
  const btnReset = el.querySelector("#p6Reset");

  // State tunggal: sumber kebenaran untuk semua tampilan
  const state = { statuses: STAGES.map(() => "pending"), selected: 0, failAt: null };

  const showDetail = (i) => {
    state.selected = i;
    const s = STAGES[i];
    nodes.forEach((n, k) => n.classList.toggle("is-selected", k === i));
    detail.innerHTML = `
      <div class="p6-d-head"><span class="p6-d-no">${s.no}</span><h3>${s.name}</h3>
        <span class="p6-d-st" data-status="${state.statuses[i]}">${STATUS_TEXT[state.statuses[i]]}</span></div>
      <p>${s.more}</p>
      <div class="p6-scene" data-status="${state.statuses[i]}" aria-label="Ilustrasi tahap">
        ${s.scene.map((t) => `<span class="p6-chip">${t}</span>`).join("")}
      </div>
      <div class="p6-note">Ilustrasi edukatif, bukan hasil eksekusi nyata.</div>`;
  };

  const paint = () => {
    nodes.forEach((n, i) => {
      n.dataset.status = state.statuses[i];
      n.querySelector(".p6-status").textContent = STATUS_TEXT[state.statuses[i]];
    });
    links.forEach((l, i) => {
      const done = state.statuses[i] === "success";
      l.classList.toggle("is-filled", done);
      l.classList.toggle("is-running", state.statuses[i + 1] === "running" && done);
      l.classList.toggle("is-blocked", state.statuses[i] === "failed" || state.statuses[i + 1] === "skipped");
    });
    showDetail(state.selected);
  };

  const log = (text, cls = "") => {
    if (logList.querySelector(".muted")) logList.innerHTML = "";
    const li = document.createElement("li");
    li.className = cls;
    li.textContent = text;
    logList.appendChild(li);
    logList.parentElement.scrollTop = logList.parentElement.scrollHeight;
  };

  const setButtons = (st) => {
    const busy = st === "running" || st === "paused";
    btnRun.disabled = busy;
    btnFail.disabled = busy;
    btnPause.disabled = !busy;
    btnPause.textContent = st === "paused" ? "Resume" : "Pause";
  };

  // Tiap tahap = 2 langkah: Running lalu hasil (Success/Failed)
  const buildSteps = () => STAGES.flatMap((s, i) => [
    { type: "run", i, ms: 700 },
    { type: "end", i, ms: 350 },
  ]);

  let sim = null;
  const startSim = (failAt) => {
    resetAll(false);
    state.failAt = failAt;
    sim = createSim({
      steps: buildSteps(),
      onStatus: setButtons,
      onStep: (step) => {
        const s = STAGES[step.i];
        if (step.type === "run") {
          state.statuses[step.i] = "running";
          state.selected = step.i;
          log(`[${s.no}] ${s.name}: berjalan…`);
          paint();
          return;
        }
        if (state.failAt === s.no) {
          state.statuses[step.i] = "failed";
          for (let k = step.i + 1; k < STAGES.length; k++) state.statuses[k] = "skipped";
          log(`[${s.no}] ${s.name}: GAGAL — Quality Gate tidak terpenuhi`, "bad");
          log("Tahap berikutnya dilewati (pipeline dihentikan).", "bad");
          paint();
          showResult(false);
          return "halt";
        }
        state.statuses[step.i] = "success";
        log(`[${s.no}] ${s.name}: ${s.log}`, "ok");
        paint();
      },
      onDone: (haltStep) => {
        if (!haltStep) showResult(true);
      },
    });
    sim.start();
  };

  const showResult = (ok) => {
    result.hidden = false;
    result.dataset.ok = ok ? "1" : "0";
    result.textContent = ok
      ? "Hasil simulasi: seluruh tahap sukses, artifact terdistribusi (ilustrasi)."
      : "Hasil simulasi: pipeline berhenti di Scan. Package dan Deploy tidak berjalan.";
  };

  const resetAll = (clearSelection = true) => {
    if (sim) sim.dispose();
    sim = null;
    state.statuses = STAGES.map(() => "pending");
    state.failAt = null;
    if (clearSelection) state.selected = 0;
    logList.innerHTML = `<li class="muted">Tekan Run Pipeline untuk memulai.</li>`;
    result.hidden = true;
    setButtons("idle");
    paint();
  };

  nodes.forEach((n, i) => {
    n.addEventListener("click", () => showDetail(i));
    n.addEventListener("mouseenter", () => showDetail(i));
    n.addEventListener("focus", () => showDetail(i));
  });
  btnRun.addEventListener("click", () => startSim(null));
  btnFail.addEventListener("click", () => startSim("04"));
  btnPause.addEventListener("click", () => sim && sim.toggle());
  btnReset.addEventListener("click", () => resetAll());

  resetAll();
};
