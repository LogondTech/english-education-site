(() => {
  const sections = Array.from(document.querySelectorAll("[data-course-section]"));
  if (!sections.length) return;

  const storageKey = "lingualeap-progress";
  const readProgress = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch (error) {
      return {};
    }
  };
  const updateCourseProgress = () => {
    const progress = readProgress();
    document.querySelectorAll("[data-course-progress]").forEach((container) => {
      const courseId = container.dataset.courseProgress;
      const total = Number(container.dataset.progressTotal);
      const completed = Object.keys(progress).filter((id) => id.startsWith(`${courseId}-ders-`) && progress[id]).length;
      const bar = container.querySelector("[data-course-progress-bar]");
      const text = container.querySelector("[data-course-progress-text]");
      if (bar) bar.style.width = `${total ? (completed / total) * 100 : 0}%`;
      if (text) text.textContent = `${completed} / ${total} ders tamamlandı`;
    });
  };
  const showFromHash = () => {
    const requestedCourse = new URLSearchParams(window.location.search).get("course");
    const targetId = window.location.hash.slice(1) || requestedCourse;
    const target = targetId ? document.getElementById(targetId) : null;
    const currentSection = target?.closest("[data-course-section]") || sections[0];
    sections.forEach((section) => {
      section.hidden = section !== currentSection;
    });
  };

  window.addEventListener("hashchange", showFromHash);
  window.addEventListener("storage", updateCourseProgress);
  showFromHash();
  updateCourseProgress();
})();
