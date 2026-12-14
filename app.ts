// =========================================================
// ГолосКадр — TypeScript-логіка блогу команди дубляжу
// =========================================================

type TabId = "news" | "projects" | "team" | "glossary" | "contact";
type NewsCategory = "all" | "release" | "backstage" | "announcement";
type ProjectStatus = "all" | "recording" | "mixing" | "done";

interface NewsItem {
  id: string;
  title: string;
  category: Exclude<NewsCategory, "all">;
  categoryLabel: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string[];
  likes: number;
}

interface DubProject {
  id: string;
  title: string;
  type: string;
  episodeInfo: string;
  status: Exclude<ProjectStatus, "all">;
  statusLabel: string;
  progress: number;
}

interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  voiceRange: string;
  bio: string;
  sampleFreq: number;
}

interface GlossaryItem {
  term: string;
  definition: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// Демо-дані для скелету блогу
const NEWS_DATA: NewsItem[] = [
  {
    id: "n1",
    title: "Прем'єра 1-ї серії «Нічного кур'єра» вже доступна!",
    category: "release",
    categoryLabel: "Реліз",
    date: "10 грудня 2026",
    author: "Максим Орлов",
    readTime: "3 хв",
    excerpt: "Повний багатоголосий дубляж із локалізованими написами та оригінальним саунд-дизайном уже на сайті.",
    content: [
      "Ми раді представити нашу нову роботу, над якою команда трудилася останні півтора місяця. У першій серії задіяно 8 акторів озвучення.",
      "Особливу увагу приділили адаптації жартів та збереженню темпу діалогів, щоб глядач не відчував мовного бар'єра.",
      "Дякуємо всім підписникам за підтримку — наступна серія вийде за тиждень!"
    ],
    likes: 42
  },
  {
    id: "n2",
    title: "Як ми записували сцену під дощем у домашній студії",
    category: "backstage",
    categoryLabel: "За лаштунками",
    date: "5 грудня 2026",
    author: "Ірина Савченко",
    readTime: "4 хв",
    excerpt: "Ділимося лайфхаками акустичної обробки, вибором поп-фільтрів та роботою з динамікою голосу.",
    content: [
      "Для сцен із сильним фоновим шумом важливо, щоб голос актора звучав природно напруженим, але без перевантаження мікрофона.",
      "Ми використали подвійний поп-фільтр і записали два шари: основну репліку та легке дихання для реалістичності при зведенні."
    ],
    likes: 31
  },
  {
    id: "n3",
    title: "Зимовий кастинг: шукаємо баритон та сопрано",
    category: "announcement",
    categoryLabel: "Анонс",
    date: "1 грудня 2026",
    author: "Команда ГолосКадр",
    readTime: "2 хв",
    excerpt: "Відкриваємо набір на два нових повнометражних проєкти, старт записів заплановано на січень.",
    content: [
      "Якщо ви давно хотіли спробувати себе у дубляжі — зараз найкращий час. Переходьте у вкладку «Кастинг» та залишайте контакти.",
      "Досвід у професійних студіях не обов'язковий: головне — чиста вимова, акторська гнучкість та відповідальне ставлення до дедлайнів."
    ],
    likes: 58
  }
];

const PROJECTS_DATA: DubProject[] = [
  {
    id: "p1",
    title: "Нічний кур'єр (Сезон 1)",
    type: "Аніме-серіал",
    episodeInfo: "Серія 2 з 12",
    status: "recording",
    statusLabel: "Озвучення",
    progress: 65
  },
  {
    id: "p2",
    title: "Місто паперових ліхтарів",
    type: "Повнометражний фільм",
    episodeInfo: "Фінальний мастеринг",
    status: "mixing",
    statusLabel: "Зведення звуку",
    progress: 90
  },
  {
    id: "p3",
    title: "Хроніки старого маяка",
    type: "Короткий метр",
    episodeInfo: "Завершено",
    status: "done",
    statusLabel: "Готово",
    progress: 100
  }
];

const TEAM_DATA: TeamMember[] = [
  {
    id: "t1",
    initials: "МО",
    name: "Кріс Зайцев",
    role: "Лідер команди", "Режисер дубляжу", "Актор дубляжу", 
    voiceRange: "Низький, впевнений",
    bio: "Керує процесом запису та озвучує харизматичних антагоністів і наставників.",
    sampleFreq: 196
  },
  {
    id: "t2",
    initials: "ІС",
    name: "Ірина Савченко",
    role: "Акторка озвучення / Адаптатор",
    voiceRange: "Мецо-сопрано",
    bio: "Спеціалізується на емоційних діалогах та літературній адаптації сценаріїв.",
    sampleFreq: 330
  },
  {
    id: "t3",
    initials: "ДК",
    name: "Дмитро Кравець",
    role: "Звукорежисер",
    voiceRange: "Саунд-дизайн",
    bio: "Відповідає за чистку шуму, баланс M&E-доріжки та просторові ефекти.",
    sampleFreq: 262
  },
  {
    id: "t4",
    initials: "АБ",
    name: "Аліна Бондар",
    role: "Акторка озвучення",
    voiceRange: "Дзвінке сопрано",
    bio: "Голос юних героїнь, енергійних напарників та комедійних персонажів.",
    sampleFreq: 440
  }
];

const GLOSSARY_DATA: GlossaryItem[] = [
  {
    term: "Ліпсинк (Lip-sync)",
    definition: "Точне підлаштування перекладеної репліки під артикуляцію губ персонажа в кадрі."
  },
  {
    term: "M&E (Music & Effects)",
    definition: "Оригінальна аудіодоріжка з музикою та шумами без голосів акторів, на яку накладається дубляж."
  },
  {
    term: "Таймінг (Укладання)",
    definition: "Розмітка початку та кінця кожної фрази за таймкодами відео."
  },
  {
    term: "Закадровий переклад vs Дубляж",
    definition: "У закадрі чутно тихий оригінал на фоні, а в повному дубляжі оригінальні голоси повністю замінюються."
  }
];

const FAQ_DATA: FaqItem[] = [
  {
    question: "Скільки часу займає озвучення однієї серії?",
    answer: "У середньому від 5 до 10 днів: 2 дні на переклад та укладання тексту, 3–4 дні на запис акторів і ще кілька днів на зведення та перевірку."
  },
  {
    question: "Чи можна запропонувати фільм або аніме для озвучення?",
    answer: "Так! Напишіть свою пропозицію через форму у вкладці «Кастинг» або в коментарях до наших релізів."
  },
  {
    question: "Яке обладнання потрібне новачку?",
    answer: "Достатньо конденсаторного або якісного USB-мікрофона та тихого приміщення (наприклад, шафи з одягом або кімнати зі шторами)."
  }
];

// Стан додатку
interface AppState {
  activeTab: TabId;
  newsCategory: NewsCategory;
  newsQuery: string;
  projectStatus: ProjectStatus;
  likedIds: Set<string>;
  currentArticleId: string | null;
}

const state: AppState = {
  activeTab: "news",
  newsCategory: "all",
  newsQuery: "",
  projectStatus: "all",
  likedIds: new Set<string>(),
  currentArticleId: null
};

// Безпечна робота з localStorage
function loadTheme(): "dark" | "light" {
  try {
    const saved = localStorage.getItem("goloskadr_theme");
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function saveTheme(theme: "dark" | "light"): void {
  try {
    localStorage.setItem("goloskadr_theme", theme);
  } catch {
    // Ігноруємо обмеження середовища
  }
}

function showToast(message: string): void {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function switchTab(tabId: TabId): void {
  state.activeTab = tabId;

  document.querySelectorAll<HTMLElement>(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  document.querySelectorAll<HTMLElement>(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === tabId);
  });

  const nav = document.getElementById("main-nav");
  nav?.classList.remove("open");

  if (window.location.hash !== `#${tabId}`) {
    history.replaceState(null, "", `#${tabId}`);
  }
}

function renderNews(): void {
  const grid = document.getElementById("news-grid");
  if (!grid) return;

  const query = state.newsQuery.trim().toLowerCase();
  const filtered = NEWS_DATA.filter((item) => {
    const matchCat = state.newsCategory === "all" || item.category === state.newsCategory;
    const matchQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>За вашим запитом новин не знайдено.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card news-card" data-article-id="${item.id}" tabindex="0" role="button">
        <div>
          <div class="news-card-top">
            <span class="badge badge-accent">${item.categoryLabel}</span>
            <span>${item.date}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.excerpt}</p>
        </div>
        <div class="news-card-footer">
          <span>${item.author} · ${item.readTime}</span>
          <span>♥ ${item.likes + (state.likedIds.has(item.id) ? 1 : 0)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function renderProjects(): void {
  const list = document.getElementById("projects-list");
  if (!list) return;

  const filtered = PROJECTS_DATA.filter(
    (p) => state.projectStatus === "all" || p.status === state.projectStatus
  );

  list.innerHTML = filtered
    .map(
      (p) => `
      <div class="card project-card">
        <div>
          <div class="project-meta">
            <span class="badge">${p.type}</span>
            <span class="badge badge-accent">${p.statusLabel}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.episodeInfo}</p>
        </div>
        <div class="progress-wrap">
          <div class="progress-label">
            <span>Готовність</span>
            <strong>${p.progress}%</strong>
          </div>
          <div class="progress-bar">
            <div class="progress-fill ${p.progress === 100 ? "done" : ""}" style="width: ${p.progress}%"></div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function playVoiceTone(freq: number, name: string): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
    showToast(`Відтворено тестовий тон голосу: ${name}`);
  } catch {
    showToast(`Семпл голосу: ${name}`);
  }
}

function renderTeam(): void {
  const grid = document.getElementById("team-grid");
  if (!grid) return;

  grid.innerHTML = TEAM_DATA.map(
    (m) => `
      <div class="card team-card">
        <div class="avatar">${m.initials}</div>
        <div>
          <h3>${m.name}</h3>
          <div class="team-role">${m.role}</div>
          <span class="badge" style="margin-top:6px;">${m.voiceRange}</span>
        </div>
        <p class="team-bio">${m.bio}</p>
        <button class="btn btn-ghost sample-btn" type="button" data-freq="${m.sampleFreq}" data-name="${m.name}">
          ▶ Прослухати семпл
        </button>
      </div>
    `
  ).join("");
}

function renderKnowledge(): void {
  const glossary = document.getElementById("glossary-grid");
  const faq = document.getElementById("faq-accordion");

  if (glossary) {
    glossary.innerHTML = GLOSSARY_DATA.map(
      (g) => `
      <div class="card glossary-item">
        <h4>${g.term}</h4>
        <p>${g.definition}</p>
      </div>
    `
    ).join("");
  }

  if (faq) {
    faq.innerHTML = FAQ_DATA.map(
      (f, idx) => `
      <div class="accordion-item ${idx === 0 ? "open" : ""}">
        <button class="accordion-trigger" type="button">
          <span>${f.question}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="accordion-content">${f.answer}</div>
      </div>
    `
    ).join("");
  }
}

function openArticleModal(articleId: string): void {
  const article = NEWS_DATA.find((n) => n.id === articleId);
  const modal = document.getElementById("article-modal");
  if (!article || !modal) return;

  state.currentArticleId = articleId;
  (document.getElementById("modal-category") as HTMLElement).textContent = article.categoryLabel;
  (document.getElementById("modal-date") as HTMLElement).textContent = article.date;
  (document.getElementById("modal-title") as HTMLElement).textContent = article.title;
  (document.getElementById("modal-author") as HTMLElement).textContent = `${article.author} · ${article.readTime} читання`;
  (document.getElementById("modal-body") as HTMLElement).innerHTML = article.content
    .map((p) => `<p>${p}</p>`)
    .join("");
  (document.getElementById("modal-likes-count") as HTMLElement).textContent = String(
    article.likes + (state.likedIds.has(article.id) ? 1 : 0)
  );

  modal.hidden = false;
}

function closeArticleModal(): void {
  const modal = document.getElementById("article-modal");
  if (modal) modal.hidden = true;
  state.currentArticleId = null;
}

function initApp(): void {
  // Тема
  document.documentElement.setAttribute("data-theme", loadTheme());
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    saveTheme(next);
  });

  // Мобільне меню
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("main-nav");
  mobileBtn?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  // Навігація по вкладках
  document.querySelectorAll<HTMLElement>("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab as TabId;
      if (tab) switchTab(tab);
    });
  });

  document.querySelectorAll<HTMLElement>("[data-goto-tab], [data-tab-link]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = (el.dataset.gotoTab || el.dataset.tabLink) as TabId;
      if (target) switchTab(target);
    });
  });

  // Фільтри новин
  document.getElementById("news-filters")?.addEventListener("click", (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-category]");
    if (!target) return;
    state.newsCategory = (target.dataset.category as NewsCategory) || "all";
    document.querySelectorAll("#news-filters .pill").forEach((p) => p.classList.remove("active"));
    target.classList.add("active");
    renderNews();
  });

  document.getElementById("news-search")?.addEventListener("input", (e) => {
    state.newsQuery = (e.target as HTMLInputElement).value;
    renderNews();
  });

  // Фільтри проєктів
  document.getElementById("project-filters")?.addEventListener("click", (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-status]");
    if (!target) return;
    state.projectStatus = (target.dataset.status as ProjectStatus) || "all";
    document.querySelectorAll("#project-filters .pill").forEach((p) => p.classList.remove("active"));
    target.classList.add("active");
    renderProjects();
  });

  // Відкриття статті
  document.getElementById("news-grid")?.addEventListener("click", (e) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-article-id]");
    if (card?.dataset.articleId) openArticleModal(card.dataset.articleId);
  });

  document.getElementById("modal-close")?.addEventListener("click", closeArticleModal);
  document.getElementById("article-modal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeArticleModal();
  });

  document.getElementById("modal-like-btn")?.addEventListener("click", () => {
    if (!state.currentArticleId) return;
    if (state.likedIds.has(state.currentArticleId)) {
      state.likedIds.delete(state.currentArticleId);
    } else {
      state.likedIds.add(state.currentArticleId);
    }
    openArticleModal(state.currentArticleId);
    renderNews();
  });

  // Семпли команди
  document.getElementById("team-grid")?.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>(".sample-btn");
    if (!btn) return;
    playVoiceTone(Number(btn.dataset.freq || 262), btn.dataset.name || "Актор");
  });

  // Акордеон FAQ
  document.getElementById("faq-accordion")?.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>(".accordion-trigger");
    if (!trigger) return;
    const item = trigger.parentElement;
    if (!item) return;
    const isOpen = item.classList.toggle("open");
    const sign = trigger.querySelector("span:last-child");
    if (sign) sign.textContent = isOpen ? "−" : "+";
  });


  // Форма кастингу
  document.getElementById("casting-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.currentTarget as HTMLFormElement;
    const nameInput = document.getElementById("applicant-name") as HTMLInputElement | null;
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;

    const formData = new FormData(form);
    formData.append("access_key", "0cd9e13d-5a0c-4def-aba8-5e167a83ef96");

    const originalText = submitBtn?.textContent ?? "";
    if (submitBtn) {
      submitBtn.textContent = "Надсилаємо...";
      submitBtn.disabled = true;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const applicantName = nameInput?.value.trim() ?? "";
        showToast(`Дякуємо${applicantName ? `, ${applicantName}` : ""}! Заявку успішно надіслано.`);
        form.reset();
      } else {
        showToast(data.message || "Помилка при відправці. Спробуйте ще раз.");
      }
    } catch (error) {
      console.error("Form submit error:", error);
      showToast("Помилка мережі. Перевірте підключення.");
    } finally {
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }
  });

  // Початковий рендер і хеш-роутинг
  renderNews();
  renderProjects();
  renderTeam();
  renderKnowledge();

  const initialHash = window.location.hash.replace("#", "") as TabId;
  if (["news", "projects", "team", "glossary", "contact"].includes(initialHash)) {
    switchTab(initialHash);
  }
}

document.addEventListener("DOMContentLoaded", initApp);
