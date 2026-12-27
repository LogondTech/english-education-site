(() => {
  const cards = Array.from(document.querySelectorAll("[data-course-card]"));
  if (!cards.length) return;

  const search = document.querySelector("[data-course-search]");
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  const count = document.querySelector("[data-course-count]");
  const empty = document.querySelector("[data-course-empty]");
  const resetButton = document.querySelector("[data-reset-filters]");
  const requestedLevel = new URLSearchParams(window.location.search).get("level");
  let activeFilter = filters.some((button) => button.dataset.filter === requestedLevel) ? requestedLevel : "all";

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
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesFilter = activeFilter === "all" || card.dataset.level === activeFilter;
      const matchesQuery = !query || card.dataset.search.includes(query);
      const isVisible = matchesFilter && matchesQuery;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (count) count.textContent = `${visibleCount} kurs listeleniyor`;
    if (empty) empty.hidden = visibleCount !== 0;
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveFilter(button.dataset.filter);
      render();
    });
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
