(() => {
  const sections = Array.from(document.querySelectorAll("[data-course-section]"));
  if (!sections.length) return;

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
  showFromHash();
})();
