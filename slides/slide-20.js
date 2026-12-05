// Slide 20 — Failure Scenario: Migrasi Skema API Rusak Lolos ke Produksi
// Simulasi kronologis berbasis state (createSim) dengan Start / Pause / Reset.
// Seluruhnya ILUSTRASI sisi klien, bukan insiden atau deployment nyata.
import { createSim } from "../js/sim.js";

export const id = "failure-scenario";
export const order = 20;
export const title = "Failure Scenario — Rollback";

// Tiap langkah menentukan: persentase traffic, status tiap versi, dan teks log
const STEPS = [
  { label: "Versi stabil berjalan", v1: 100, v2: 0, s1: "ok", s2: "idle", log: "V1 (stabil) melayani 100% lalu lintas.", tone: "ok", ms: 1300 },
  { label: "Versi baru di-deploy", v1: 0, v2: 100, s1: "idle", s2: "run", log: "V2 di-deploy ke produksi; lalu lintas beralih ke V2.", tone: "run", ms: 1400 },
  { label: "Health check: lonjakan HTTP 500", v1: 0, v2: 100, s1: "idle", s2: "bad", log: "Health check mendeteksi lonjakan HTTP 500 pada endpoint login.", tone: "bad", ms: 1500 },
  { label: "Deployment ditandai bermasalah", v1: 0, v2: 100, s1: "idle", s2: "bad", log: "Sistem menandai deployment V2 bermasalah; aplikasi mobile gagal autentikasi.", tone: "bad", ms: 1500 },
  { label: "Rollback ke image Docker stabil", v1: 100, v2: 0, s1: "run", s2: "off", log: "Pipeline melakukan rollback ke image Docker versi stabil.", tone: "run", ms: 1400 },
  { label: "Kembali ke versi sebelumnya", v1: 100, v2: 0, s1: "ok", s2: "off", log: "Sistem kembali memakai V1; login pulih.", tone: "ok", ms: 1000, final: true },
];
const S_TEXT = { ok: "Stabil", run: "Berjalan", bad: "HTTP 500", idle: "Standby", off: "Dinonaktifkan" };

export const render = () => `
  <div class="slide-content f20">
    <div class="slide-head">
      <h2 class="text-slide-title">Migrasi Skema API Rusak Lolos ke Produksi</h2>
      <p class="text-caption f20-sub">Endpoint login mengembalikan HTTP 500 sehingga aplikasi mobile gagal autentikasi. Simulasi sisi klien, bukan insiden nyata.</p>
    </div>

    <div class="f20-main">
      <div class="f20-stage" aria-label="Perpindahan lalu lintas antar versi">
        <div class="f20-ver" id="f20V1" data-s="ok"><b>V1</b><span>Image Docker stabil</span><em id="f20S1">Stabil</em></div>
        <div class="f20-traffic" aria-hidden="true">
          <div class="f20-bar"><i id="f20T1"></i><i id="f20T2"></i></div>
          <div class="f20-pct"><span id="f20P1">100%</span><span>lalu lintas</span><span id="f20P2">0%</span></div>
        </div>
        <div class="f20-ver" id="f20V2" data-s="idle"><b>V2</b><span>Migrasi skema rusak</span><em id="f20S2">Standby</em></div>
      </div>

      <ol class="f20-steps" id="f20Steps">
        ${STEPS.map((s, i) => `<li data-i="${i}" data-state="pending"><span>${i + 1}</span>${s.label}</li>`).join("")}
      </ol>

      <div class="f20-side">
        <div class="f20-log" id="f20Log" aria-live="polite"><div class="muted">Tekan Start Incident Simulation.</div></div>
        <div class="f20-prevent" id="f20Prevent" hidden>
          <b>Pencegahan permanen</b>
          <p>Contract Test API pada tahap Quality Gate, agar migrasi skema yang merusak endpoint tertahan sebelum produksi.</p>
        </div>
      </div>
    </div>

    <div class="f20-controls">
      <button class="btn btn-primary" id="f20Start" type="button">Start Incident Simulation</button>
      <button class="btn btn-secondary" id="f20Pause" type="button" disabled>Pause</button>
      <button class="btn btn-secondary" id="f20Reset" type="button">Reset</button>
    </div>
    <p class="text-caption f20-note">Catatan: rollback database harus mempertimbangkan kompatibilitas skema dan migrasi.</p>
  </div>
`;

export const mount = (el) => {
  const q = (s) => el.querySelector(s);
  const steps = [...el.querySelectorAll("#f20Steps li")];
  const [v1, v2] = [q("#f20V1"), q("#f20V2")];
  const btnStart = q("#f20Start"), btnPause = q("#f20Pause"), btnReset = q("#f20Reset");
  const logBox = q("#f20Log"), prevent = q("#f20Prevent");

  const show = (st) => {
    q("#f20T1").style.width = `${st.v1}%`;
    q("#f20T2").style.width = `${st.v2}%`;
    q("#f20P1").textContent = `${st.v1}%`;
    q("#f20P2").textContent = `${st.v2}%`;
    v1.dataset.s = st.s1; v2.dataset.s = st.s2;
    q("#f20S1").textContent = S_TEXT[st.s1];
    q("#f20S2").textContent = S_TEXT[st.s2];
  };
  const setButtons = (s) => {
    const busy = s === "running" || s === "paused";
    btnStart.disabled = busy;
    btnPause.disabled = !busy;
    btnPause.textContent = s === "paused" ? "Resume" : "Pause";
  };

  const sim = createSim({
    steps: STEPS,
    onStatus: setButtons,
    onStep: (s, i) => {
      steps.forEach((li, k) => { li.dataset.state = k < i ? "done" : k === i ? "active" : "pending"; });
      show(s);
      if (logBox.querySelector(".muted")) logBox.innerHTML = "";
      const p = document.createElement("div");
      p.className = s.tone;
      p.textContent = `${i + 1}. ${s.log}`;
      logBox.appendChild(p);
      logBox.scrollTop = logBox.scrollHeight;
      if (s.final) {
        steps[i].dataset.state = "done";
        prevent.hidden = false;
      }
    },
  });

  const reset = () => {
    sim.reset();
    steps.forEach((li) => (li.dataset.state = "pending"));
    show({ v1: 100, v2: 0, s1: "ok", s2: "idle" });
    logBox.innerHTML = `<div class="muted">Tekan Start Incident Simulation.</div>`;
    prevent.hidden = true;
  };

  btnStart.addEventListener("click", () => {
    if (sim.status === "done") reset();
    sim.start();
  });
  btnPause.addEventListener("click", () => sim.toggle());
  btnReset.addEventListener("click", reset);
  reset();
};
