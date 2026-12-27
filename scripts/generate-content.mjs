import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/data.js"), "utf8"), context);
const { courses } = context.window.LINGUA_DATA;

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#039;"
})[character]);

const artLetter = (course) => course.level === "Speaking" ? "S" : course.level === "Grammar" ? "G" : course.level;
const exampleCount = (course) => course.curriculum.reduce((total, item) => total + item.examples.length, 0);

const courseCard = (course) => {
  const searchable = [course.title, course.description, course.category, ...course.skills].join(" ").toLocaleLowerCase("tr-TR");
  const skills = course.skills.map((skill) => `<span class="tag">${escapeHTML(skill)}</span>`).join("");
  return `
          <article class="course-card" data-course-card data-level="${escapeHTML(course.level)}" data-search="${escapeHTML(searchable)}">
            <div class="course-art ${escapeHTML(course.color)}">
              <span class="level-badge">${escapeHTML(course.level)}</span>
              <span class="art-letter" aria-hidden="true">${escapeHTML(artLetter(course))}</span>
            </div>
            <div class="course-body">
              <div>
                <span class="tag">${escapeHTML(course.category)}</span>
                <h3>${escapeHTML(course.title)}</h3>
              </div>
              <p>${escapeHTML(course.description)}</p>
              <div class="meta">
                <span>${course.curriculum.length} ders</span>
                <span>${exampleCount(course)} örnek</span>
                <span>${escapeHTML(course.duration)}</span>
              </div>
              <div class="tags">${skills}</div>
              <div class="course-footer">
                <span class="tag">Ücretsiz</span>
                <a class="text-link" href="course.html#${encodeURIComponent(course.id)}">Kursu incele <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </article>`;
};

const lessonContent = (lesson) => `
          <details>
            <summary><span>${escapeHTML(lesson.title)} <span class="tag">${escapeHTML(lesson.duration)}</span></span></summary>
            <div class="lesson-content">
              <p>${escapeHTML(lesson.summary)}</p>
${lesson.examples.map((item) => `              <div class="example-box">
                <strong>Örnek cümle</strong>
                <p lang="en">${escapeHTML(item.en)}</p>
                <p lang="tr">${escapeHTML(item.tr)}</p>
              </div>`).join("")}
            </div>
          </details>`;

const courseSection = (course) => {
  const related = courses.filter((item) => item.id !== course.id).slice(0, 3);
  const outcomes = course.outcomes.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
  const skills = course.skills.map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join("");
  const relatedLinks = related.map((item) => `<a class="tag" href="#${encodeURIComponent(item.id)}">${escapeHTML(item.title)}</a>`).join("");
  return `
    <div class="course-detail" data-course-section id="${escapeHTML(course.id)}">
      <section class="course-detail-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Sayfa yolu">
            <a href="index.html">Ana sayfa</a><span aria-hidden="true">/</span><a href="courses.html">Kurslar</a><span aria-hidden="true">/</span><span>${escapeHTML(course.title)}</span>
          </nav>
          <header class="course-detail-header">
            <span class="eyebrow">${escapeHTML(course.level)} · ${escapeHTML(course.category)}</span>
            <h1>${escapeHTML(course.title)}</h1>
            <p>${escapeHTML(course.description)}</p>
            <div class="tags">${skills}</div>
            <div class="hero-actions">
              <a class="btn btn-primary" href="quiz.html">Quiz ile başla <span aria-hidden="true">→</span></a>
              <a class="btn btn-secondary" href="#${escapeHTML(course.id)}-curriculum">Dersleri gör</a>
            </div>
          </header>
        </div>
      </section>
      <section class="section-sm">
        <div class="container course-layout">
          <div class="course-main">
            <article class="content-card">
              <h2>Bu kursta neler öğreneceksin?</h2>
              <ul class="outcome-list">${outcomes}</ul>
            </article>
            <article class="content-card" id="${escapeHTML(course.id)}-curriculum">
              <h2>Ders içerikleri</h2>
              <p class="muted">${course.curriculum.length} ders · ${exampleCount(course)} örnek cümle</p>
              <div class="curriculum">${course.curriculum.map(lessonContent).join("")}</div>
            </article>
          </div>
          <aside class="sidebar-card" aria-label="Kurs özeti">
            <span class="tag">KURS ÖZETİ</span>
            <p class="price">Ücretsiz</p>
            <p class="muted">Tüm dersleri ve örnek cümleleri kayıt olmadan inceleyebilirsin.</p>
            <ul class="info-list">
              <li><span>Seviye</span><strong>${escapeHTML(course.level)}</strong></li>
              <li><span>Ders</span><strong>${course.curriculum.length} ders</strong></li>
              <li><span>Örnek</span><strong>${exampleCount(course)} cümle</strong></li>
              <li><span>Süre</span><strong>${escapeHTML(course.duration)}</strong></li>
              <li><span>Kategori</span><strong>${escapeHTML(course.category)}</strong></li>
            </ul>
            <div class="stack">
              <a class="btn btn-primary btn-block" href="quiz.html">Quiz ile başla</a>
              <a class="btn btn-secondary btn-block" href="courses.html">Tüm kurslar</a>
            </div>
          </aside>
        </div>
      </section>
      <section class="section-sm">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">DİĞER KURSLAR</span>
            <h2>Başka nereden başlamak istersin?</h2>
          </div>
          <div class="tags">${relatedLinks}</div>
        </div>
      </section>
    </div>`;
};

const coursesPath = path.join(root, "courses.html");
let coursesHtml = fs.readFileSync(coursesPath, "utf8");
const cards = courses.map(courseCard).join("\n");
const grid = `<div class="course-grid" data-course-grid>\n${cards}\n        </div>`;
const emptyGrid = '<div class="course-grid" data-course-grid></div>';
const gridPattern = /<div class="course-grid" data-course-grid>[\s\S]*?\n        <\/div>/;
if (coursesHtml.includes(emptyGrid)) {
  coursesHtml = coursesHtml.replace(emptyGrid, grid);
} else if (gridPattern.test(coursesHtml)) {
  coursesHtml = coursesHtml.replace(gridPattern, grid);
} else {
  throw new Error("Kurs kartı alanı bulunamadı");
}
coursesHtml = coursesHtml.replace('  <script src="assets/js/data.js" defer></script>\n', "");
fs.writeFileSync(coursesPath, coursesHtml);

const coursePath = path.join(root, "course.html");
let courseHtml = fs.readFileSync(coursePath, "utf8");
const main = `<main>\n    <div data-course-page>\n${courses.map(courseSection).join("\n")}\n    </div>\n  </main>`;
const mainPattern = /<main>[\s\S]*?<\/main>/;
if (!mainPattern.test(courseHtml)) throw new Error("Kurs sayfası main alanı bulunamadı");
courseHtml = courseHtml.replace(mainPattern, main);
courseHtml = courseHtml.replace('  <script src="assets/js/data.js" defer></script>\n', "");
courseHtml = courseHtml.replace(/<title>.*?<\/title>/, "<title>Kurs içerikleri | LinguaLeap</title>");
courseHtml = courseHtml.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="72 ders ve 216 örnek cümleyle tüm İngilizce kurs içeriklerini incele.">');
fs.writeFileSync(coursePath, courseHtml);

console.log(`Statik içerik üretildi: ${courses.length} kurs, ${courses.reduce((total, course) => total + course.curriculum.length, 0)} ders, ${courses.reduce((total, course) => total + exampleCount(course), 0)} örnek.`);
