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
const lessonId = (course, index) => `${course.id}-ders-${index + 1}`;

const getExercise = (course, lessonIndex, exampleIndex = 0) => {
  const lesson = course.curriculum[lessonIndex];
  const correct = lesson.examples[exampleIndex];
  const pool = course.curriculum.flatMap((item) => item.examples);
  const distractors = [];

  for (let offset = 1; distractors.length < 2 && offset < pool.length; offset += 1) {
    const candidate = pool[(lessonIndex * lesson.examples.length + exampleIndex + offset) % pool.length];
    if (candidate.en !== correct.en && !distractors.some((item) => item.en === candidate.en)) {
      distractors.push(candidate);
    }
  }

  const correctIndex = (lessonIndex + exampleIndex) % 3;
  const options = [];
  let distractorIndex = 0;
  for (let index = 0; index < 3; index += 1) {
    if (index === correctIndex) {
      options.push(correct);
    } else {
      options.push(distractors[distractorIndex]);
      distractorIndex += 1;
    }
  }

  return {
    prompt: `Aşağıdaki Türkçeye uygun İngilizce cümleyi seç: “${correct.tr}”`,
    options,
    correctIndex
  };
};

const getFillExercise = (course, lessonIndex) => {
  const lesson = course.curriculum[lessonIndex];
  const sentence = lesson.examples[2].en;
  const match = sentence.match(/^(.*\s)([A-Za-zÇĞİÖŞÜçğıöşü0-9']+)([.,!?;:]?)$/);
  if (!match) throw new Error(`Fill exercise could not be created: ${sentence}`);
  const [, prefix, correctWord, punctuation] = match;
  const pool = course.curriculum.flatMap((item) => item.examples);
  const distractors = [];

  for (let offset = 1; distractors.length < 2 && offset < pool.length; offset += 1) {
    const candidate = pool[(lessonIndex * lesson.examples.length + 2 + offset) % pool.length].en;
    const candidateMatch = candidate.match(/([A-Za-zÇĞİÖŞÜçğıöşü0-9']+)[.,!?;:]$/);
    if (!candidateMatch) continue;
    const word = candidateMatch[1];
    if (word !== correctWord && !distractors.includes(word)) distractors.push(word);
  }

  const correctIndex = (lessonIndex + 2) % 3;
  const words = [correctWord, ...distractors];
  const options = [];
  let distractorIndex = 0;
  for (let index = 0; index < 3; index += 1) {
    if (index === correctIndex) {
      options.push({ en: correctWord });
    } else {
      options.push({ en: words[distractorIndex + 1] });
      distractorIndex += 1;
    }
  }

  return {
    prompt: `Cümleyi tamamla: “${prefix}___${punctuation}”`,
    options,
    correctIndex
  };
};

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
                <h3><a href="course.html#${encodeURIComponent(course.id)}">${escapeHTML(course.title)}</a></h3>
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
                <a class="text-link" href="lessons/${encodeURIComponent(lessonId(course, 0))}.html">Derse başla <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </article>`;
};

const lessonRow = (course, lesson, index) => `
          <article class="lesson-row">
            <div class="lesson-row-number" aria-hidden="true">${index + 1}</div>
            <div class="lesson-row-body">
              <h3>${escapeHTML(lesson.title)}</h3>
              <p>${escapeHTML(lesson.summary)}</p>
              <div class="meta"><span>${escapeHTML(lesson.duration)}</span><span>${lesson.examples.length} örnek</span></div>
            </div>
            <a class="btn btn-secondary btn-sm" href="lessons/${encodeURIComponent(lessonId(course, index))}.html">Derse başla <span aria-hidden="true">→</span></a>
          </article>`;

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
              <a class="btn btn-primary" href="lessons/${encodeURIComponent(lessonId(course, 0))}.html">İlk derse başla <span aria-hidden="true">→</span></a>
              <a class="btn btn-secondary" href="#${escapeHTML(course.id)}-curriculum">Ders listesi</a>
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
              <h2>Dersler</h2>
              <p class="muted">${course.curriculum.length} ders · ${exampleCount(course)} örnek cümle · Her derste alıştırma</p>
              <div class="lesson-list">${course.curriculum.map((lesson, index) => lessonRow(course, lesson, index)).join("")}</div>
            </article>
          </div>
          <aside class="sidebar-card" aria-label="Kurs özeti">
            <span class="tag">KURS ÖZETİ</span>
            <p class="price">Ücretsiz</p>
            <p class="muted">Dersleri sırayla çalış, alıştırmaları çöz ve ilerlemeni kaydet.</p>
            <ul class="info-list">
              <li><span>Seviye</span><strong>${escapeHTML(course.level)}</strong></li>
              <li><span>Ders</span><strong>${course.curriculum.length} ders</strong></li>
              <li><span>Örnek</span><strong>${exampleCount(course)} cümle</strong></li>
              <li><span>Süre</span><strong>${escapeHTML(course.duration)}</strong></li>
              <li><span>Kategori</span><strong>${escapeHTML(course.category)}</strong></li>
            </ul>
            <div data-course-progress="${escapeHTML(course.id)}" data-progress-total="${course.curriculum.length}">
              <div class="progress"><span data-course-progress-bar style="width: 0%"></span></div>
              <p class="muted" data-course-progress-text aria-live="polite">0 / ${course.curriculum.length} ders tamamlandı</p>
            </div>
            <div class="stack">
              <a class="btn btn-primary btn-block" href="lessons/${encodeURIComponent(lessonId(course, 0))}.html">İlk derse başla</a>
              <a class="btn btn-secondary btn-block" href="courses.html">Tüm kurslar</a>
              <button class="btn btn-secondary btn-block" type="button" data-reset-course-progress="${escapeHTML(course.id)}">İlerlemeyi sıfırla</button>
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

const lessonSection = (course, lesson, index, standalone = false) => {
  const id = lessonId(course, index);
  const exercises = [getExercise(course, index, 0), getExercise(course, index, 1), getFillExercise(course, index)];
  const isLast = index === course.curriculum.length - 1;
  const nextHref = isLast
    ? (standalone ? `../course.html#${course.id}` : `course.html#${course.id}`)
    : (standalone ? `${lessonId(course, index + 1)}.html` : `#${lessonId(course, index + 1)}`);
  const previousLink = index > 0
    ? `              <a class="btn btn-secondary btn-sm" href="${standalone ? `${lessonId(course, index - 1)}.html` : `#${lessonId(course, index - 1)}`}">Önceki ders</a>\n`
    : "";
  const examples = lesson.examples.map((item, exampleIndex) => `
              <div class="example-box">
                <div class="example-top">
                  <strong>Örnek ${exampleIndex + 1}</strong>
                  <button class="btn btn-ghost btn-sm" type="button" data-speak="${escapeHTML(item.en)}">Dinle</button>
                </div>
                <p lang="en">${escapeHTML(item.en)}</p>
                <p lang="tr">${escapeHTML(item.tr)}</p>
              </div>`).join("");
  const exerciseContent = exercises.map((exercise, exerciseIndex) => {
    const options = exercise.options.map((option, optionIndex) => `
              <label class="option" data-option="${optionIndex}" for="${id}-exercise-${exerciseIndex + 1}-option-${optionIndex}">
                <input id="${id}-exercise-${exerciseIndex + 1}-option-${optionIndex}" type="radio" name="exercise-${id}-${exerciseIndex + 1}" value="${optionIndex}">
                <span>${escapeHTML(option.en)}</span>
              </label>`).join("");
    return `
            <article class="content-card" id="${escapeHTML(id)}-exercise-${exerciseIndex + 1}">
              <h2>Alıştırma ${exerciseIndex + 1}</h2>
              <form data-lesson-exercise data-correct="${exercise.correctIndex}">
                <p>${escapeHTML(exercise.prompt)}</p>
                <fieldset class="options">${options}</fieldset>
                <div class="quiz-actions">
                  <button class="btn btn-primary" type="submit">Cevabı kontrol et</button>
                </div>
                <div class="feedback" data-exercise-feedback role="status" hidden></div>
              </form>
            </article>`;
  }).join("");

  return `
    <div class="lesson-detail" data-lesson-section id="${escapeHTML(id)}">
      <section class="course-detail-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Sayfa yolu">
            <a href="index.html">Ana sayfa</a><span aria-hidden="true">/</span><a href="courses.html">Kurslar</a><span aria-hidden="true">/</span><a href="course.html#${escapeHTML(course.id)}">${escapeHTML(course.title)}</a><span aria-hidden="true">/</span><span>Ders ${index + 1}</span>
          </nav>
          <header class="course-detail-header">
            <span class="eyebrow">${escapeHTML(course.title)} · DERS ${index + 1}</span>
            <h1>${escapeHTML(lesson.title)}</h1>
            <p>${escapeHTML(lesson.summary)}</p>
            <div class="meta"><span>${escapeHTML(lesson.duration)}</span><span>${lesson.examples.length} örnek cümle</span><span>3 alıştırma</span></div>
            <div class="hero-actions">
${previousLink}              <a class="btn btn-secondary btn-sm" href="course.html#${escapeHTML(course.id)}">Kurs sayfası</a>
              <a class="btn btn-secondary btn-sm" href="#${escapeHTML(id)}-exercise-1">Alıştırmaya git</a>
            </div>
          </header>
        </div>
      </section>
      <section class="section-sm">
        <div class="container course-layout">
          <div class="course-main">
            <article class="content-card">
              <h2>Ders notu</h2>
              <p>${escapeHTML(lesson.summary)}</p>
              <p class="muted"><strong>İpucu:</strong> ${escapeHTML(course.tip)}</p>
              <p class="muted">Örnek cümleleri oku ve dinle, Türkçe anlamlarını karşılaştır; ardından üç alıştırmayı çöz.</p>
            </article>
            <article class="content-card">
              <h2>Örnek cümleler</h2>
              <div class="example-list">${examples}</div>
            </article>
${exerciseContent}
          </div>
          <aside class="sidebar-card" aria-label="Ders özeti">
            <span class="tag">${escapeHTML(course.title)} · ${index + 1} / ${course.curriculum.length}</span>
            <p class="price">${escapeHTML(lesson.duration)}</p>
            <ul class="info-list">
              <li><span>Kurs</span><strong>${escapeHTML(course.title)}</strong></li>
              <li><span>Örnek</span><strong>${lesson.examples.length} cümle</strong></li>
              <li><span>Alıştırma</span><strong>3 soru</strong></li>
            </ul>
            <div data-lesson-progress data-course-id="${escapeHTML(course.id)}" data-progress-total="${course.curriculum.length}">
              <div class="progress"><span data-lesson-progress-bar style="width: 0%"></span></div>
              <p class="muted" data-lesson-progress-text aria-live="polite">0 / ${course.curriculum.length} ders tamamlandı</p>
            </div>
            <div class="stack">
              <a class="btn btn-primary btn-block" data-complete-lesson data-lesson-id="${escapeHTML(id)}" href="${nextHref}">${isLast ? "Kursu tamamla" : "Dersi tamamla ve devam et"}</a>
              <a class="btn btn-secondary btn-block" href="course.html#${escapeHTML(course.id)}">Kurs sayfasına dön</a>
            </div>
          </aside>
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
courseHtml = courseHtml.replace(/<title>.*?<\/title>/, "<title>Kurslar | LinguaLeap</title>");
courseHtml = courseHtml.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="72 gerçek ders, 216 örnek cümle ve her derste alıştırma.">');
fs.writeFileSync(coursePath, courseHtml);

const prefixUrls = (html) => html
  .replaceAll('href="assets/', 'href="../assets/')
  .replaceAll('src="assets/', 'src="../assets/')
  .replaceAll('href="index.html', 'href="../index.html')
  .replaceAll('href="courses.html', 'href="../courses.html')
  .replaceAll('href="course.html', 'href="../course.html')
  .replaceAll('href="quiz.html', 'href="../quiz.html')
  .replaceAll('href="about.html', 'href="../about.html')
  .replaceAll('href="contact.html', 'href="../contact.html')
  .replaceAll('href="404.html', 'href="../404.html')
  .replaceAll('href="lesson.html', 'href="../lesson.html');

const lessonsDirectory = path.join(root, "lessons");
fs.mkdirSync(lessonsDirectory, { recursive: true });
for (const course of courses) {
  for (let index = 0; index < course.curriculum.length; index += 1) {
    const lesson = course.curriculum[index];
    const id = lessonId(course, index);
    let page = courseHtml.replace(mainPattern, `<main>\n    <div data-lesson-page>\n${lessonSection(course, lesson, index, true)}\n    </div>\n  </main>`);
    page = page.replace("assets/js/course.js", "assets/js/lesson.js");
    page = prefixUrls(page);
    page = page.replace(/<title>.*?<\/title>/, `<title>${escapeHTML(lesson.title)} | ${escapeHTML(course.title)} | LinguaLeap</title>`);
    page = page.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHTML(lesson.summary)}">`);
    fs.writeFileSync(path.join(lessonsDirectory, `${id}.html`), page);
  }
}

const lessonLinks = courses.flatMap((course) => course.curriculum.map((lesson, index) => {
  const id = lessonId(course, index);
  return `<a class="tag" data-lesson-link="${escapeHTML(id)}" href="lessons/${encodeURIComponent(id)}.html">${escapeHTML(course.title)} · Ders ${index + 1}</a>`;
})).join("");
const lessonIndexMain = `<main>\n    <div class="container section">\n      <span class="eyebrow">DERSLER</span>\n      <h1>Dersler</h1>\n      <p class="lead">72 gerçek ders, 216 örnek cümle ve 216 alıştırma. Bir ders seç veya eski bağlantını kullan.</p>\n      <div class="tags">${lessonLinks}</div>\n    </div>\n  </main>`;
let lessonHtml = courseHtml.replace(mainPattern, lessonIndexMain);
lessonHtml = lessonHtml.replace("assets/js/course.js", "assets/js/lesson-index.js");
lessonHtml = lessonHtml.replace(/<title>.*?<\/title>/, "<title>Dersler | LinguaLeap</title>");
lessonHtml = lessonHtml.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="72 gerçek dersin kompakt indeksi ve doğrudan ders bağlantıları.">');
fs.writeFileSync(path.join(root, "lesson.html"), lessonHtml);

console.log(`Statik içerik üretildi: ${courses.length} kurs, ${courses.reduce((total, course) => total + course.curriculum.length, 0)} ders, ${courses.reduce((total, course) => total + exampleCount(course), 0)} örnek, ${courses.reduce((total, course) => total + course.curriculum.length, 0)} ders ekranı.`);
