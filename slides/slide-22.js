// Slide 22 — Interactive Quiz (PRD SLIDE 22)
// Kunci jawaban tidak ditampilkan sebelum pengguna menjawab.
export const id = "quiz";
export const order = 22;
export const title = "Interactive Quiz";

const QUESTIONS = [
  {
    q: "Apa perbedaan utama antara Continuous Delivery dan Continuous Deployment?",
    options: [
      "Delivery membutuhkan approval manual ke produksi; Deployment otomatis penuh.",
      "Delivery hanya untuk mobile, Deployment hanya untuk web.",
      "Delivery tidak memerlukan pengujian, Deployment memerlukan pengujian.",
      "Delivery dan Deployment memiliki arti yang sama.",
    ],
    answer: 0,
    feedback: "Continuous Delivery memerlukan persetujuan manual sebelum rilis ke produksi, sedangkan Continuous Deployment otomatis me-release setiap perubahan yang lolos quality gate secara penuh.",
  },
  {
    q: "Mengapa tahap Quality Gate wajib dijalankan sebelum paket dikemas menjadi artifact?",
    options: [
      "Agar proses build berjalan lebih cepat.",
      "Mencegah kode cacat atau rentan keamanan menjadi artifact siap rilis.",
      "Untuk menggantikan tahap deploy.",
      "Hanya untuk dokumentasi, tidak memengaruhi rilis.",
    ],
    answer: 1,
    feedback: "Quality Gate berfungsi sebagai filter kualitas agar kode yang cacat atau memiliki celah keamanan tidak melanjutkan ke tahap packaging dan rilis.",
  },
  {
    q: "Mengapa kredensial database tidak boleh ditulis langsung pada berkas workflow YAML?",
    options: [
      "Agar file YAML lebih ringkas.",
      "Mencegah kebocoran secret pada riwayat repositori.",
      "Karena YAML tidak mendukung penulisan kredensial.",
      "Agar proses build lebih cepat.",
    ],
    answer: 1,
    feedback: "Berkas YAML biasanya tersimpan di repositori Git. Menulis kredensial langsung akan membuatnya bocor dalam riwayat commit. Gunakan secrets terenkripsi sebagai gantinya.",
  },
  {
    q: "Tim memperbaiki bug kecil pada endpoint backend saat aplikasi Android sedang direview Play Store. Bagaimana strategi pipeline yang tepat?",
    options: [
      "Tunggu review Android selesai baru jalankan backend.",
      "Jalankan pipeline backend secara independen tanpa menunggu proses review mobile.",
      "Hentikan semua pipeline sampai review selesai.",
      "Mengupload ulang aplikasi Android secara paksa.",
    ],
    answer: 1,
    feedback: "Karena pipeline backend dan mobile terpisah, perubahan backend dapat di-deploy segera tanpa menunggu tinjauan App Store yang memakan waktu lama.",
  },
  {
    q: "Setelah deploy otomatis berhasil, pengguna gagal login akibat error HTTP 500. Langkah pemulihan tercepat apa yang harus dilakukan pipeline?",
    options: [
      "Menunggu pengembang memperbaiki kode dan push ulang.",
      "Rollback otomatis ke container image versi stabil sebelumnya, kemudian perbaiki melalui branch terpisah.",
      "Mengganti database produksi.",
      "Mengabaikan error karena hanya sementara.",
    ],
    answer: 1,
    feedback: "Pemulihan tercepat adalah rollback otomatis ke container image versi stabil sebelumnya, lalu perbaikan dilakukan melalui branch terpisah tanpa mengganggu pengguna.",
  },
];

export const render = () => `
  <div class="slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-3);">
    <div class="slide-head" style="flex-shrink:0;">
      <h2 class="text-slide-title">Interactive Quiz</h2>
      <p class="text-caption" style="color:var(--color-dark-muted);">Lima soal sesuai materi sumber. Jawaban dan kunci ditampilkan setelah Anda menjawab.</p>
    </div>

    <div class="quiz-wrap" id="quizWrap" style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);overflow-y:auto;">
      <!-- Quiz start screen -->
      <div class="quiz-screen" id="quizStart" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;">
        <div class="text-display" style="color:var(--color-primary);">Kuis CI/CD</div>
        <p class="text-body" style="margin-top:var(--space-3);max-width:560px;">Siap menguji pemahaman Anda tentang materi CI/CD? Jawablah lima soal berikut dan lihat skor Anda.</p>
        <button class="btn btn-primary" id="btnQuizStart" type="button" style="margin-top:var(--space-4);padding:0.9rem 2rem;">Mulai Kuis</button>
      </div>

      <!-- Question screen (built dynamically) -->
      <div class="quiz-screen" id="quizQuestion" hidden style="display:flex;flex-direction:column;gap:var(--space-3);height:100%;overflow-y:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="text-caption" style="color:var(--color-dark-muted);">Soal <span id="qNum">1</span> dari <span id="qTotal">5</span></div>
          <div class="progress-wrap" style="width:140px;">
            <div class="progress-track">
              <div class="progress-bar" id="qProgress" style="background:var(--color-primary);width:0%;"></div>
            </div>
          </div>
        </div>
        <div class="q-card card reveal visible" style="flex:1;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-3);overflow-y:auto;">
          <h3 class="text-slide-title" id="qText" style="margin:0;"></h3>
          <div id="qOptions" style="display:flex;flex-direction:column;gap:var(--space-2);"></div>
        </div>
        <div class="q-feedback" id="qFeedback" hidden style="display:flex;flex-direction:column;gap:var(--space-2);">
          <div id="qFeedbackIcon" style="font-size:2rem;"></div>
          <div id="qFeedbackText" class="text-body"></div>
          <button class="btn btn-primary" id="btnQNext" type="button">Berikutnya</button>
        </div>
      </div>

      <!-- Result screen (built dynamically) -->
      <div class="quiz-screen" id="quizResult" hidden style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;">
        <div id="rIcon" style="font-size:3.5rem;margin-bottom:var(--space-3);"></div>
        <div class="text-display" id="rTitle" style="color:var(--color-dark);"></div>
        <div class="text-body" style="margin-top:var(--space-2);max-width:560px;" id="rText"></div>
        <div class="r-score" style="margin-top:var(--space-4);font-family:var(--font-heading);font-weight:800;font-size:clamp(2rem,5vw,3rem);color:var(--color-primary);" id="rScore">0 / 5</div>
        <div style="display:flex;gap:var(--space-2);margin-top:var(--space-4);">
          <button class="btn btn-primary" id="btnQuizRetry" type="button">Coba Lagi</button>
          <button class="btn btn-secondary" id="btnQuizClose" type="button">Selesai</button>
        </div>
      </div>
    </div>
  </div>
`;

export const mount = (el) => {
  let currentQ = 0;
  let score = 0;
  let answered = false;
  let userAnswers = [];

  const wrap = el.querySelector("#quizWrap");
  const startScreen = el.querySelector("#quizStart");
  const qScreen = el.querySelector("#quizQuestion");
  const rScreen = el.querySelector("#quizResult");

  const btnStart = el.querySelector("#btnQuizStart");
  const btnRetry = el.querySelector("#btnQuizRetry");
  const btnClose = el.querySelector("#btnQuizClose");

  const qNum = el.querySelector("#qNum");
  const qTotal = el.querySelector("#qTotal");
  const qProgress = el.querySelector("#qProgress");
  const qText = el.querySelector("#qText");
  const qOptions = el.querySelector("#qOptions");
  const qFeedback = el.querySelector("#qFeedback");
  const qFeedbackIcon = el.querySelector("#qFeedbackIcon");
  const qFeedbackText = el.querySelector("#qFeedbackText");
  const btnQNext = el.querySelector("#btnQNext");

  const rIcon = el.querySelector("#rIcon");
  const rTitle = el.querySelector("#rTitle");
  const rText = el.querySelector("#rText");
  const rScore = el.querySelector("#rScore");

  btnStart.addEventListener("click", () => {
    currentQ = 0;
    score = 0;
    answered = false;
    userAnswers = [];
    startScreen.hidden = true;
    qScreen.hidden = false;
    rScreen.hidden = true;
    renderQuestion();
  });

  btnRetry.addEventListener("click", () => {
    currentQ = 0;
    score = 0;
    answered = false;
    userAnswers = [];
    startScreen.hidden = false;
    qScreen.hidden = true;
    rScreen.hidden = true;
  });

  btnClose.addEventListener("click", () => {
    startScreen.hidden = false;
    qScreen.hidden = true;
    rScreen.hidden = true;
    currentQ = 0; score = 0; answered = false; userAnswers = [];
  });

  btnQNext.addEventListener("click", () => {
    if (answered) {
      currentQ++;
      answered = false;
      if (currentQ >= QUESTIONS.length) showResult();
      else renderQuestion();
    }
  });

  const renderQuestion = () => {
    const q = QUESTIONS[currentQ];
    qNum.textContent = currentQ + 1;
    qTotal.textContent = QUESTIONS.length;
    qProgress.style.width = `${(currentQ / QUESTIONS.length) * 100}%`;
    qText.textContent = q.q;
    qOptions.innerHTML = "";
    qFeedback.hidden = true;
    answered = false;
    btnQNext.hidden = true;

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary";
      btn.style.textAlign = "left";
      btn.style.width = "100%";
      btn.style.padding = "var(--space-3) var(--space-4)";
      btn.style.justifyContent = "flex-start";
      btn.innerHTML = `<span style="opacity:0.7;margin-right:var(--space-2);">${String.fromCharCode(65 + i)}.</span>${opt}`;
      btn.addEventListener("click", () => selectOption(btn, i));
      qOptions.appendChild(btn);
    });
  };

  const selectOption = (btn, idx) => {
    if (answered) return;
    answered = true;
    const q = QUESTIONS[currentQ];
    const correct = q.answer;
    const buttons = qOptions.querySelectorAll("button");
    userAnswers[currentQ] = idx;

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === correct) {
        b.classList.replace("btn-secondary", "btn-primary");
      } else if (i === idx && i !== correct) {
        b.classList.add("border-danger");
      }
    });

    const isCorrect = idx === correct;
    if (isCorrect) score++;
    qFeedbackIcon.textContent = isCorrect ? "&#10003;" : "&#10007;";
    qFeedbackIcon.style.color = isCorrect ? "var(--color-forest)" : "var(--color-danger)";
    qFeedbackText.textContent = q.feedback;
    qFeedback.hidden = false;
    btnQNext.hidden = false;
    btnQNext.textContent = currentQ < QUESTIONS.length - 1 ? "Berikutnya" : "Lihat Hasil";
  };

  const showResult = () => {
    qScreen.hidden = true;
    rScreen.hidden = false;
    const pct = (score / QUESTIONS.length) * 100;
    rIcon.textContent = pct >= 80 ? "&#10003;" : pct >= 60 ? "&#x270F;" : "&#10007;";
    rIcon.style.color = pct >= 80 ? "var(--color-forest)" : pct >= 60 ? "var(--color-primary-dark)" : "var(--color-danger)";
    rTitle.textContent = pct >= 80 ? "Hebat! Penguasaan baik." : pct >= 60 ? "Bagus, teruskan belajar." : "Terus belajar, Anda bisa!";
    rText.textContent = `Anda menjawab benar ${score} dari ${QUESTIONS.length} soal.`;
    rScore.textContent = `${score} / ${QUESTIONS.length}`;
  };
};