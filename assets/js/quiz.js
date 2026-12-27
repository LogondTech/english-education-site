(() => {
  const intro = document.querySelector("[data-quiz-intro]");
  const game = document.querySelector("[data-quiz-game]");
  const result = document.querySelector("[data-quiz-result]");
  const data = window.LINGUA_DATA;
  if (!intro || !game || !result || !data) return;

  const questions = data.quizQuestions;
  const form = game.querySelector("[data-quiz-form]");
  const options = game.querySelector("[data-quiz-options]");
  const feedback = game.querySelector("[data-quiz-feedback]");
  const nextButton = game.querySelector("[data-quiz-next]");
  const restartButton = game.querySelector("[data-quiz-restart]");
  const startButton = document.querySelector("[data-quiz-start]");
  const retryButton = result.querySelector("[data-quiz-retry]");
  const progressLabel = game.querySelector("[data-quiz-progress-label]");
  const scoreLabel = game.querySelector("[data-quiz-score]");
  const progressBar = game.querySelector("[data-quiz-progress-bar]");
  const questionText = game.querySelector("[data-quiz-question]");

  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let answers = [];

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);

  const renderQuestion = () => {
    const question = questions[currentIndex];
    answered = false;
    progressLabel.textContent = `Soru ${currentIndex + 1} / ${questions.length}`;
    scoreLabel.textContent = `Doğru: ${score}`;
    progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;
    questionText.textContent = question.question;
    options.innerHTML = question.options.map((option, index) => `
      <label class="option" data-option="${index}">
        <input type="radio" name="answer" value="${index}">
        <span>${escapeHTML(option)}</span>
      </label>
    `).join("");
    feedback.hidden = true;
    feedback.className = "feedback";
    feedback.textContent = "";
    nextButton.disabled = true;
    nextButton.textContent = "Cevabı kontrol et";
  };

  const startQuiz = () => {
    currentIndex = 0;
    score = 0;
    answers = [];
    intro.hidden = true;
    result.hidden = true;
    game.hidden = false;
    renderQuestion();
  };

  const showIntro = () => {
    game.hidden = true;
    result.hidden = true;
    intro.hidden = false;
  };

  const showResult = () => {
    game.hidden = true;
    result.hidden = false;
    const percentage = Math.round((score / questions.length) * 100);
    const scoreResult = result.querySelector("[data-quiz-score-result]");
    const scoreRing = result.querySelector("[data-score-ring]");
    const resultTitle = result.querySelector("[data-quiz-result-title]");
    const resultMessage = result.querySelector("[data-quiz-result-message]");
    const review = result.querySelector("[data-quiz-review]");

    scoreResult.textContent = `${score}/${questions.length}`;
    scoreRing.style.setProperty("--score", `${percentage}%`);

    if (score >= 8) {
      resultTitle.textContent = "İleri seviye yolundasın";
      resultMessage.textContent = `${questions.length} sorudan ${score} doğru. B2 kurslarıyla kendilerini geliştirmeye devam edebilirsin.`;
    } else if (score >= 5) {
      resultTitle.textContent = "Temelini güçlendirdin";
      resultMessage.textContent = `${questions.length} sorudan ${score} doğru. A2 ve B1 kurslarıyla düzenli pratik yapabilirsin.`;
    } else {
      resultTitle.textContent = "Başlangıç için güzel bir adım";
      resultMessage.textContent = `${questions.length} sorudan ${score} doğru. A1 kursuyla temelden başlayabilirsin.`;
    }

    review.innerHTML = answers.map((answer, index) => {
      const question = questions[answer.questionIndex];
      return `
        <div class="review-item">
          <strong>${index + 1}. ${escapeHTML(question.question)}</strong>
          <p>Senin cevabın: ${escapeHTML(question.options[answer.selectedIndex])} ${answer.isCorrect ? "✓" : "✗"}</p>
          <p>Doğru cevap: ${escapeHTML(question.options[question.answer])}</p>
          <p>${escapeHTML(question.explanation)}</p>
        </div>
      `;
    }).join("");

    result.scrollIntoView({ block: "start" });
  };

  if (startButton) startButton.addEventListener("click", startQuiz);
  if (retryButton) retryButton.addEventListener("click", startQuiz);
  if (restartButton) restartButton.addEventListener("click", showIntro);

  form.addEventListener("change", (event) => {
    if (event.target.name !== "answer" || answered) return;
    nextButton.disabled = false;
    options.querySelectorAll(".option").forEach((option) => {
      option.classList.toggle("selected", option.querySelector("input").checked);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = questions[currentIndex];

    if (!answered) {
      const selected = form.querySelector('input[name="answer"]:checked');
      if (!selected) return;

      answered = true;
      const selectedIndex = Number(selected.value);
      const isCorrect = selectedIndex === question.answer;
      if (isCorrect) score += 1;
      answers.push({ questionIndex: currentIndex, selectedIndex, isCorrect });

      form.querySelectorAll('input[name="answer"]').forEach((input) => {
        input.disabled = true;
      });

      options.querySelectorAll(".option").forEach((option) => {
        const optionIndex = Number(option.dataset.option);
        option.classList.remove("selected");
        if (optionIndex === question.answer) option.classList.add("correct");
        if (optionIndex === selectedIndex && !isCorrect) option.classList.add("wrong");
      });

      feedback.className = `feedback ${isCorrect ? "success" : "error"}`;
      feedback.innerHTML = `<strong>${isCorrect ? "Doğru!" : "Tekrar bakalım."}</strong> ${escapeHTML(question.explanation)}`;
      feedback.hidden = false;
      scoreLabel.textContent = `Doğru: ${score}`;
      progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
      nextButton.textContent = currentIndex === questions.length - 1 ? "Sonucu gör" : "Sonraki soru";
      return;
    }

    if (currentIndex < questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });
})();
