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
  <div class="slide-content quiz-slide-content" style="height:100%;display:flex;flex-direction:column;gap:var(--space-3);">
    <div class="slide-head" style="flex-shrink:0;">
      <h2 class="text-slide-title">Interactive Quiz</h2>
      <p class="text-caption" style="color:var(--color-dark-muted);">Lima soal CI/CD. Pilihan jawaban diacak dan pembahasan muncul setelah setiap jawaban.</p>
    </div>

    <div class="quiz-wrap" id="quizWrap" style="flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--space-3);overflow-y:auto;">
      <!-- Quiz start screen -->
      <div class="quiz-screen quiz-start" id="quizStart" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;">
        <div class="text-display" style="color:var(--color-primary);">Kuis CI/CD</div>
        <p class="text-body" style="margin-top:var(--space-3);max-width:560px;">Siap menguji pemahaman Anda tentang materi CI/CD? Jawablah lima soal berikut dan lihat skor Anda.</p>
        <button class="btn btn-primary" id="btnQuizStart" type="button" style="margin-top:var(--space-4);padding:0.9rem 2rem;">Mulai Kuis</button>
      </div>

      <!-- Question screen (built dynamically) -->
      <div class="quiz-screen quiz-question" id="quizQuestion" hidden style="display:flex;flex-direction:column;gap:var(--space-3);min-height:100%;overflow-y:auto;">
        <div class="quiz-progress-row" style="display:flex;justify-content:space-between;align-items:center;">
          <div class="text-caption" style="color:var(--color-dark-muted);">Soal <span id="qNum">1</span> dari <span id="qTotal">5</span></div>
          <div class="progress-wrap" style="width:140px;">
            <div class="progress-track">
              <div class="progress-bar" id="qProgress" style="background:var(--color-primary);width:0%;"></div>
            </div>
          </div>
        </div>
        <div class="q-card card reveal visible" style="padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-3);">
          <h3 class="text-slide-title" id="qText" style="margin:0;"></h3>
          <div id="qOptions" class="q-options" style="display:flex;flex-direction:column;gap:var(--space-2);"></div>
          <div class="q-feedback" id="qFeedback" hidden role="status" aria-live="polite">
            <div class="q-feedback-heading">
              <span id="qFeedbackIcon" class="q-feedback-icon" aria-hidden="true"></span>
              <strong id="qFeedbackStatus"></strong>
            </div>
            <div id="qFeedbackAnswer" class="q-feedback-answer"></div>
            <p id="qFeedbackText" class="text-body q-feedback-explanation"></p>
          </div>
          <button class="btn btn-primary" id="btnQNext" type="button" hidden>Berikutnya</button>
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
  let currentOptions = [];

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
  const qFeedbackStatus = el.querySelector("#qFeedbackStatus");
  const qFeedbackAnswer = el.querySelector("#qFeedbackAnswer");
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
    startScreen.hidden = true;
    qScreen.hidden = false;
    rScreen.hidden = true;
    renderQuestion();
  });

  btnRetry.addEventListener("click", () => {
    currentQ = 0;
    score = 0;
    answered = false;
    startScreen.hidden = false;
    qScreen.hidden = true;
    rScreen.hidden = true;
  });

  btnClose.addEventListener("click", () => {
    startScreen.hidden = false;
    qScreen.hidden = true;
    rScreen.hidden = true;
    currentQ = 0; score = 0; answered = false;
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
    currentOptions = q.options
      .map((text, index) => ({ text, isCorrect: index === q.answer }));
    for (let i = currentOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [currentOptions[i], currentOptions[j]] = [currentOptions[j], currentOptions[i]];
    }
    qNum.textContent = currentQ + 1;
    qTotal.textContent = QUESTIONS.length;
    qProgress.style.width = `${(currentQ / QUESTIONS.length) * 100}%`;
    qText.textContent = q.q;
    qOptions.innerHTML = "";
    qFeedback.hidden = true;
    answered = false;
    btnQNext.hidden = true;

    currentOptions.forEach((option, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary q-option";
      btn.setAttribute("aria-label", `Pilihan ${String.fromCharCode(65 + i)}: ${option.text}`);
      const letter = document.createElement("span");
      letter.className = "q-option-letter";
      letter.textContent = String.fromCharCode(65 + i);
      const text = document.createElement("span");
      text.className = "q-option-text";
      text.textContent = option.text;
      btn.append(letter, text);
      btn.addEventListener("click", () => selectOption(i));
      qOptions.appendChild(btn);
    });
  };

  const selectOption = (idx) => {
    if (answered) return;
    answered = true;
    const q = QUESTIONS[currentQ];
    const buttons = qOptions.querySelectorAll("button");
    const correctIndex = currentOptions.findIndex((option) => option.isCorrect);
    const isCorrect = currentOptions[idx].isCorrect;

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === correctIndex) b.classList.add("q-option-correct");
      if (i === idx && !isCorrect) b.classList.add("q-option-wrong");
    });

    if (isCorrect) score++;
    qFeedback.classList.toggle("is-correct", isCorrect);
    qFeedback.classList.toggle("is-incorrect", !isCorrect);
    qFeedbackIcon.textContent = isCorrect ? "✓" : "✕";
    qFeedbackStatus.textContent = isCorrect ? "Jawaban benar!" : "Jawaban belum tepat";
    qFeedbackAnswer.textContent = isCorrect
      ? `Jawaban Anda: ${currentOptions[idx].text}`
      : `Jawaban yang benar: ${currentOptions[correctIndex].text}`;
    qFeedbackText.textContent = q.feedback;
    qFeedback.hidden = false;
    btnQNext.hidden = false;
    btnQNext.textContent = currentQ < QUESTIONS.length - 1 ? "Berikutnya" : "Lihat Hasil";
  };

  const showResult = () => {
    qScreen.hidden = true;
    rScreen.hidden = false;
    const pct = (score / QUESTIONS.length) * 100;
    rIcon.textContent = pct >= 80 ? "✓" : pct >= 60 ? "✎" : "✕";
    rIcon.style.color = pct >= 80 ? "var(--color-forest)" : pct >= 60 ? "var(--color-primary-dark)" : "var(--color-danger)";
    rTitle.textContent = pct >= 80 ? "Hebat! Penguasaan baik." : pct >= 60 ? "Bagus, teruskan belajar." : "Terus belajar, Anda bisa!";
    rText.textContent = `Anda menjawab benar ${score} dari ${QUESTIONS.length} soal.`;
    rScore.textContent = `${score} / ${QUESTIONS.length}`;
  };
};