(() => {
  const sections = Array.from(document.querySelectorAll("[data-lesson-section]"));
  if (!sections.length) return;

  const storageKey = "lingualeap-progress";
  const readProgress = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch (error) {
      return {};
    }
  };
  const writeProgress = (progress) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (error) {
      return;
    }
  };
  const completedForCourse = (courseId) => {
    const progress = readProgress();
    return Object.keys(progress).filter((id) => id.startsWith(`${courseId}-ders-`) && progress[id]).length;
  };
  const updateProgress = () => {
    document.querySelectorAll("[data-lesson-progress]").forEach((container) => {
      const total = Number(container.dataset.progressTotal);
      const completed = completedForCourse(container.dataset.courseId);
      const isComplete = total > 0 && completed >= total;
      const bar = container.querySelector("[data-lesson-progress-bar]");
      const text = container.querySelector("[data-lesson-progress-text]");
      if (bar) bar.style.width = `${total ? (completed / total) * 100 : 0}%`;
      if (text) text.textContent = isComplete ? `Kurs tamamlandı: ${completed} / ${total} ders` : `${completed} / ${total} ders tamamlandı`;
    });
  };
  const showFromHash = () => {
    const targetId = window.location.hash.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    const currentSection = target?.closest("[data-lesson-section]") || sections[0];
    sections.forEach((section) => {
      section.hidden = section !== currentSection;
    });
    updateProgress();
  };

  window.addEventListener("hashchange", showFromHash);
  window.addEventListener("storage", updateProgress);
  showFromHash();

  const speakButtons = document.querySelectorAll("[data-speak]");
  if (!("speechSynthesis" in window)) {
    speakButtons.forEach((button) => {
      button.hidden = true;
    });
  } else {
    speakButtons.forEach((button) => {
      button.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
        utterance.lang = "en-US";
        window.speechSynthesis.speak(utterance);
      });
    });
  }

  document.querySelectorAll("[data-lesson-exercise]").forEach((form) => {
    const feedback = form.querySelector("[data-exercise-feedback]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = form.querySelector('input[type="radio"]:checked');
      if (!selected) {
        feedback.className = "feedback error";
        feedback.textContent = "Önce bir cevap seç.";
        feedback.hidden = false;
        return;
      }

      const correctIndex = Number(form.dataset.correct);
      const selectedIndex = Number(selected.value);
      const isCorrect = selectedIndex === correctIndex;
      form.querySelectorAll(".option").forEach((option) => {
        const optionIndex = Number(option.dataset.option);
        option.classList.toggle("correct", optionIndex === correctIndex);
        option.classList.toggle("wrong", optionIndex === selectedIndex && !isCorrect);
      });
      feedback.className = `feedback ${isCorrect ? "success" : "error"}`;
      feedback.textContent = isCorrect
        ? "Doğru! Bu cümleyi tamamladın."
        : `Doğru cevap: ${form.querySelector(`[data-option="${correctIndex}"] span`).textContent}`;
      feedback.hidden = false;
    });
  });

  document.querySelectorAll("[data-complete-lesson]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const progress = readProgress();
      progress[link.dataset.lessonId] = true;
      writeProgress(progress);
      updateProgress();
      window.location.href = link.href;
    });
  });
})();
