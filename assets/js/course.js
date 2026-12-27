(() => {
  const page = document.querySelector("[data-course-page]");
  const notFound = document.querySelector("[data-course-not-found]");
  const data = window.LINGUA_DATA;
  if (!page || !notFound || !data) return;

  const courseId = new URLSearchParams(window.location.search).get("course");
  const course = data.courses.find((item) => item.id === courseId);

  if (!course) {
    notFound.hidden = false;
    return;
  }

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);

  const setText = (selector, value) => {
    const element = page.querySelector(selector);
    if (element) element.textContent = value;
  };

  page.hidden = false;
  document.title = `${course.title} | LinguaLeap`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", course.description);

  setText("[data-course-breadcrumb]", course.title);
  setText("[data-course-level]", `${course.level} · ${course.category}`);
  setText("[data-course-title]", course.title);
  setText("[data-course-description]", course.description);
  setText("[data-course-detail-level]", course.level);
  setText("[data-course-detail-lessons]", `${course.curriculum.length} ders`);
  setText("[data-course-detail-duration]", course.duration);
  setText("[data-course-detail-category]", course.category);

  page.querySelectorAll("[data-course-start]").forEach((link) => {
    link.href = `quiz.html?course=${encodeURIComponent(course.id)}`;
  });

  const outcomes = page.querySelector("[data-course-outcomes]");
  if (outcomes) {
    outcomes.innerHTML = course.outcomes.map((outcome) => `<li>${escapeHTML(outcome)}</li>`).join("");
  }

  const skills = page.querySelector("[data-course-skills]");
  if (skills) {
    skills.innerHTML = course.skills.map((skill) => `<span class="tag">${escapeHTML(skill)}</span>`).join("");
  }

  const curriculum = page.querySelector("[data-course-curriculum]");
  if (curriculum) {
    curriculum.innerHTML = course.curriculum.map((lesson, index) => `
      <details${index === 0 ? " open" : ""}>
        <summary><span>${index + 1}. ${escapeHTML(lesson.title)} <span class="tag">${escapeHTML(lesson.duration)}</span></span></summary>
        <div class="lesson-content">
          <p>${escapeHTML(lesson.summary)}</p>
          <div class="example-box">
            <strong>Örnek cümle</strong>
            <p>${escapeHTML(lesson.example)}</p>
            <p>${escapeHTML(lesson.translation)}</p>
          </div>
        </div>
      </details>
    `).join("");
  }

  const relatedGrid = page.querySelector("[data-related-courses]");
  if (relatedGrid) {
    const relatedCourses = data.courses
      .filter((item) => item.id !== course.id)
      .sort((a, b) => Number(b.category === course.category) - Number(a.category === course.category))
      .slice(0, 3);

    relatedGrid.innerHTML = relatedCourses.map((item) => `
      <article class="course-card">
        <div class="course-art ${escapeHTML(item.color)}">
          <span class="level-badge">${escapeHTML(item.level)}</span>
          <span class="art-letter" aria-hidden="true">${escapeHTML(item.level === "Speaking" ? "S" : item.level === "Grammar" ? "G" : item.level)}</span>
        </div>
        <div class="course-body">
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <div class="meta"><span>${item.curriculum.length} ders</span><span>${escapeHTML(item.duration)}</span></div>
          <div class="course-footer">
            <a class="text-link" href="course.html?course=${encodeURIComponent(item.id)}">Kursu incele <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
    `).join("");
  }
})();
