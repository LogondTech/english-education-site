(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const storageKey = "lingualeap-theme";

  const readTheme = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      return;
    }
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeToggle) {
      const label = theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  };

  const preferredTheme = readTheme() || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(preferredTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  const closeNav = () => {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.dataset.open = "false";
    document.body.classList.remove("nav-open");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.dataset.open = String(!isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
      if (event.matches) closeNav();
    });
  }

  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const status = document.querySelector("[data-contact-status]");
    const fallback = document.querySelector("[data-contact-fallback]");
    const fallbackWrap = document.querySelector("[data-contact-fallback-wrap]");

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const topic = String(data.get("topic") || "Genel soru").trim();
      const message = String(data.get("message") || "").trim();
      const subject = `[LinguaLeap] ${topic}: ${name}`;
      const body = `Ad: ${name}\nE-posta: ${email}\nKonu: ${topic}\n\n${message}`;
      const mailto = `mailto:merhaba@lingualeap.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = "Mesajın hazır. E-posta uygulamanız açılıyor; açılmazsa aşağıdaki bağlantıyı kullanabilirsiniz.";
        status.hidden = false;
      }
      if (fallback) fallback.href = mailto;
      if (fallbackWrap) fallbackWrap.hidden = false;
      window.location.href = mailto;
    });
  }
})();
