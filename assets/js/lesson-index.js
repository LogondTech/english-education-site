(() => {
  const lessonId = window.location.hash.slice(1);
  if (!lessonId) return;

  const link = Array.from(document.querySelectorAll("[data-lesson-link]"))
    .find((item) => item.dataset.lessonLink === lessonId);
  if (link) window.location.replace(link.href);
})();
