/* Sim — mesin simulasi bersama: timeline berbasis state, Pause/Resume/Reset,
   dan pembersihan otomatis saat presenter pindah slide. Semua hanya simulasi sisi klien. */

const active = new Set();

export const disposeAllSims = () => {
  active.forEach((s) => s.dispose());
  active.clear();
};

/* createSim({ steps, onStep, onDone, onReset })
   steps: [{ ms, ...data }] — ms = lama tahap sebelum lanjut.
   status: idle | running | paused | done */
export const createSim = ({ steps, onStep, onDone, onReset, onStatus }) => {
  let status = "idle";
  let index = -1;
  let timer = null;
  let remaining = 0;
  let startedAt = 0;

  const setStatus = (s) => {
    status = s;
    if (onStatus) onStatus(s);
  };
  const clear = () => {
    clearTimeout(timer);
    timer = null;
  };
  const schedule = (ms) => {
    clear();
    remaining = ms;
    startedAt = performance.now();
    timer = setTimeout(advance, ms);
  };
  const advance = () => {
    if (status !== "running") return;
    index++;
    if (index >= steps.length) {
      setStatus("done");
      if (onDone) onDone();
      return;
    }
    const step = steps[index];
    const result = onStep(step, index);
    if (result === "halt") {
      setStatus("done");
      if (onDone) onDone(step, index);
      return;
    }
    schedule(step.ms ?? 900);
  };

  const sim = {
    get status() { return status; },
    get index() { return index; },
    start() {
      if (status === "running" || status === "paused") return false; // cegah jalan ganda
      index = -1;
      setStatus("running");
      advance();
      return true;
    },
    pause() {
      if (status !== "running") return;
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
      clear();
      setStatus("paused");
    },
    resume() {
      if (status !== "paused") return;
      setStatus("running");
      schedule(remaining);
    },
    toggle() {
      if (status === "running") sim.pause();
      else if (status === "paused") sim.resume();
    },
    reset() {
      clear();
      index = -1;
      setStatus("idle");
      if (onReset) onReset();
    },
    dispose() {
      clear();
      status = "idle";
    },
  };
  active.add(sim);
  return sim;
};
