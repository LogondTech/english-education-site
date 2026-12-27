(() => {
  const grid = document.querySelector("[data-course-grid]");
  const data = window.LINGUA_DATA;
  if (!grid || !data) return;

  const search = document.querySelector("[data-course-search]");
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  const count = document.querySelector("[data-course-count]");
  const empty = document.querySelector("[data-course-empty]");
  const resetButton = document.querySelector("[data-reset-filters]");
  const params = new URLSearchParams(window.location.search);
  const requestedLevel = params.get("level");
  let activeFilter = filters.some((button) => button.dataset.filter === requestedLevel) ? requestedLevel : "all";

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);

  const courseCard = (course) => {
    const artLetter = course.level === "Speaking" ? "S" : course.level === "Grammar" ? "G" : course.level;
    const skills = course.skills.map((skill) => `<span class="tag">${escapeHTML(skill)}</span>`).join("");
    return `
      <article class="course-card">
        <div class="course-art ${escapeHTML(course.color)}">
          <span class="level-badge">${escapeHTML(course.level)}</span>
          <span class="art-letter" aria-hidden="true">${escapeHTML(artLetter)}</span>
        </div>
        <div class="course-body">
          <div>
            <span class="tag">${escapeHTML(course.category)}</span>
            <h3>${escapeHTML(course.title)}</h3>
          </div>
          <p>${escapeHTML(course.description)}</p>
          <div class="meta">
            <span>${course.curriculum.length} ders</span>
            <span>${escapeHTML(course.duration)}</span>
          </div>
          <div class="tags">${skills}</div>
          <div class="course-footer">
            <span class="tag">Ücretsiz</span>
            <a class="text-link" href="course.html?course=${encodeURIComponent(course.id)}">Kursu incele <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
    `;
  };

  const setActiveFilter = (filter) => {
    activeFilter = filter;
    filters.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  const render = () => {
    const query = search ? search.value.trim().toLocaleLowerCase("tr-TR") : "";
    const filteredCourses = data.courses.filter((course) => {
      const matchesFilter = activeFilter === "all" || course.level === activeFilter;
      const searchable = [course.title, course.description, course.category, ...course.skills].join(" ").toLocaleLowerCase("tr-TR");
      return matchesFilter && (!query || searchable.includes(query));
    });

    grid.innerHTML = filteredCourses.map(courseCard).join("");
    grid.hidden = filteredCourses.length === 0;
    if (empty) empty.hidden = filteredCourses.length !== 0;
    if (count) count.textContent = `${filteredCourses.length} kurs listeleniyor`;
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => setActiveFilter(button.dataset.filter));
  });

  if (search) search.addEventListener("input", render);

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      if (search) search.value = "";
      setActiveFilter("all");
      render();
    });
  }

  setActiveFilter(activeFilter);
  render();
})();
