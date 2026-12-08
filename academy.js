(() => {
  const KEY = "jsu_academy_v1";
  const empty = () => ({ lessons: {}, challenges: {}, saved: [] });
  const read = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!stored || typeof stored !== "object" || Array.isArray(stored)) return empty();
      return {
        lessons: stored.lessons && typeof stored.lessons === "object" && !Array.isArray(stored.lessons) ? stored.lessons : {},
        challenges: stored.challenges && typeof stored.challenges === "object" && !Array.isArray(stored.challenges) ? stored.challenges : {},
        saved: Array.isArray(stored.saved) ? stored.saved.filter(item => item && typeof item === "object" && typeof item.code === "string") : []
      };
    } catch { return empty(); }
  };
  const write = data => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} };
  const lessonNames = ["Programming basics","Variables","Data types","Operators","Conditionals","Loops","Functions","Arrays","Objects","DOM","Events","Strings","Numbers & Math: calculate without chaos","Type conversion: why zero is false and arrays are true","Error handling: stop JavaScript from exploding","Numbers & the Math Object: calculate without chaos","Strings & Text Processing: teach JavaScript to read words","Scope, Hoisting & the Temporal Dead Zone","Closures: how JavaScript remembers","Callbacks & Higher-Order Functions","Asynchronous JavaScript: timers, the call stack & event loop","Promises: future results without callback hell","Async/Await: make asynchronous code readable","JavaScript Modules: import, export & organize applications","Error Handling & Debugging: find and fix bugs","Object-Oriented Programming: build objects that do things","Prototypes & the Prototype Chain: how objects share features","The this Keyword, call(), apply() & bind()","Error Handling & Debugging: stop JavaScript from collapsing","JSON & Browser Storage: teach JavaScript to remember","Fetch API & REST APIs: make JavaScript talk to servers","Node.js: JavaScript escapes the browser","Express.js: build professional backend APIs","Databases & SQL: teach JavaScript to remember","PostgreSQL: professional backend database development","Database Design: build a complete hospital database","Database Transactions, ACID & Concurrency","Authentication & Authorization: build a real login system","Frontend Development: build the hospital dashboard","React.js from zero: components, JSX, props and state","React Router: build a multi-page hospital application","React Forms, Validation & Patient Registration","React State Management & API Caching","React Performance Optimization & Virtualization","TypeScript From Zero: Stop Accepting Potatoes","Advanced TypeScript: Build a Type Factory","Testing JavaScript, TypeScript & React","Advanced Backend Development with Express.js + TypeScript","Database Integration with Prisma ORM + PostgreSQL + TypeScript","Advanced Database Design: Hospital Database Architecture","Advanced SQL: Hospital Reporting","Database Transactions & Concurrency","Database Security & Disaster Recovery","REST APIs & Hospital Backend Design","Advanced API Engineering: Background Jobs & Real-Time Systems","System Design From Zero to Advanced: Build a Hospital System That Can Scale","Advanced Database Engineering: PostgreSQL Performance Optimization","Advanced Backend Architecture: Caching, Queues & Real-Time Systems","Advanced API Security & Production Engineering","Advanced Software Architecture & Design Patterns","Advanced Event-Driven Architecture","Advanced Cloud-Native Engineering","Advanced CI/CD & DevOps Engineering","Advanced Software Testing & Quality Engineering","Advanced Observability & Production Monitoring","Advanced Performance Engineering & Optimization","Advanced System Design & High-Scale Software Architecture","Advanced Database Engineering: PostgreSQL Internals & Operations","Advanced Database Security & Data Governance","Advanced Application & API Security Engineering","Advanced Frontend Security & Browser Engineering","Advanced Frontend Architecture & Scalable React Engineering","Advanced Frontend Data Engineering & Offline-First Applications","Advanced Frontend Testing, Automation & Quality Engineering","Advanced Frontend Accessibility, Design Systems & Universal Responsive Engineering","Advanced Frontend Data Engineering, State Synchronization & Offline-First Applications","Advanced Frontend Performance Engineering, Web Workers, Memory Management & Browser Runtime Optimization","Advanced Frontend Architecture: Modular Applications, Micro-Frontends, Module Federation & Large-Scale Engineering","Advanced Frontend State Management, Server State, Caching, Data Synchronization & Real-Time Applications","Advanced Frontend Accessibility, Internationalization, Responsive Design & Universal User Experience","Advanced Frontend Form Engineering: Complex Validation, File Uploads & Multi-Step Workflows", "Advanced Frontend Data Visualization, Analytics Dashboards & Statistical Engineering", "Advanced Frontend State Management: Redux Toolkit, Zustand, Server State, Caching & Application Synchronization", "Advanced Frontend Real-Time Engineering: WebSockets, Server-Sent Events, Live Notifications, Presence & Collaborative Applications", "Advanced Frontend Data Visualization, Analytics Dashboards, Charts & Statistical Engineering", "Advanced Backend Analytics Engineering: Data Warehousing, ETL Pipelines, OLAP, Materialized Views & Business Intelligence","Advanced Data Engineering & Stream Processing: Kafka, Redis Streams, Event Time, Windowing, Watermarks & Real-Time Analytics","Machine Learning Fundamentals with JavaScript: Linear Regression, Classification, Gradient Descent & Model Evaluation","AI Integration & Large Language Model Engineering: Tokens, Context Windows, Prompt Engineering, Function Calling & Embeddings", "Advanced AI Agents & Autonomous Workflow Engineering: Agent Loops, Tool Orchestration, State Management, Planning, Memory, Multi-Agent Systems, Human Approval, Retries & Durable Execution","Advanced Search Engines, Embeddings & Retrieval-Augmented Generation (RAG): Vector Databases, Semantic Search, Chunking, Hybrid Search, Reranking, Document Ingestion, Retrieval Pipelines & Knowledge Systems","Advanced Full-Stack System Architecture: Clean Architecture, SOLID, Domain-Driven Design, CQRS, Microservices & Distributed Systems","Advanced Production Security & Reliability Engineering: Zero Trust, Threat Modeling, Encryption, Circuit Breakers & Disaster Recovery","Advanced Cloud Infrastructure & Scaling Engineering: Docker, Kubernetes, Load Balancing, Auto-Scaling, CDN, Edge Computing, Multi-Region Architecture & Infrastructure as Code","Complete Hospital Management System Engineering: React, Node.js, Express, PostgreSQL, Patient Records, Appointments, Billing, Pharmacy, Laboratory & Security", "Advanced Mathematics & Computer Science for Software Engineers","Advanced Algorithms & Data Structures Mastery","Advanced Software Engineering & Production Testing","Complete Real-World Project Integration: Build a Hospital Management System","The Final Capstone: Build, Deploy & Master a Complete Production Application"];
  const lessonFiles = ["lessons/lesson-001.html", "lessons/lesson-002.html", "lessons/lesson-003.html", "lessons/lesson-004.html", "lessons/lesson-005.html", "lessons/lesson-006.html", "lessons/lesson-007.html", "lessons/lesson-008.html", "lessons/lesson-009.html", "lessons/lesson-010.html", "lessons/lesson-011.html", "lessons/lesson-012.html", "lessons/lesson-013.html", "lessons/lesson-014.html", "lessons/lesson-015.html", "lessons/lesson-016.html", "lessons/lesson-017.html", "lessons/lesson-018.html", "lessons/lesson-019.html", "lessons/lesson-020.html", "lessons/lesson-021.html", "lessons/lesson-022.html", "lessons/lesson-023.html", "lessons/lesson-024.html", "lessons/lesson-025.html", "lessons/lesson-026.html", "lessons/lesson-027.html", "lessons/lesson-028.html", "lessons/lesson-029.html", "lessons/lesson-030.html", "lessons/lesson-031.html", "lessons/lesson-032.html", "lessons/lesson-033.html", "lessons/lesson-034.html", "lessons/lesson-035.html", "lessons/lesson-036.html", "lessons/lesson-037.html", "lessons/lesson-038.html", "lessons/lesson-039.html", "lessons/lesson-040.html", "lessons/lesson-041.html", "lessons/lesson-042.html", "lessons/lesson-043.html", "lessons/lesson-044.html", "lessons/lesson-045.html", "lessons/lesson-046.html", "lessons/lesson-047.html", "lessons/lesson-048.html", "lessons/lesson-049.html", "lessons/lesson-050.html", "lessons/lesson-051.html", "lessons/lesson-052.html", "lessons/lesson-053.html", "lessons/lesson-054.html", "lessons/lesson-055.html", "lessons/lesson-056.html", "lessons/lesson-057.html", "lessons/lesson-058.html", "lessons/lesson-059.html", "lessons/lesson-060.html", "lessons/lesson-061.html", "lessons/lesson-062.html", "lessons/lesson-063.html", "lessons/lesson-064.html", "lessons/lesson-065.html", "lessons/lesson-066.html", "lessons/lesson-067.html", "lessons/lesson-068.html","lessons/lesson-069.html","lessons/lesson-070.html","lessons/lesson-071.html","lessons/lesson-072.html","lessons/lesson-073.html","lessons/lesson-074.html","lessons/lesson-075.html", "lessons/lesson-076.html","lessons/lesson-077.html","lessons/lesson-078.html","lessons/lesson-079.html","lessons/lesson-080.html", "lessons/lesson-081.html", "lessons/lesson-082.html", "lessons/lesson-083.html", "lessons/lesson-084.html", "lessons/lesson-085.html", "lessons/lesson-086.html", "lessons/lesson-087.html", "lessons/lesson-088.html", "lessons/lesson-089.html", "lessons/lesson-090.html", "lessons/lesson-091.html", "lessons/lesson-092.html", "lessons/lesson-093.html", "lessons/lesson-094.html", "lessons/lesson-095.html", "lessons/lesson-096.html", "lessons/lesson-097.html", "lessons/lesson-098.html", "lessons/lesson-099.html", "lessons/lesson-100.html"];
  const data = read();
  const doneCount = lessonFiles.filter((_, i) => data.lessons[String(i + 1)]?.done).length;
  const challengeCount = Object.values(data.challenges || {}).filter(Boolean).length;
  const percent = Math.round(doneCount / lessonFiles.length * 100);
  const dashboard = document.querySelector("[data-academy-dashboard]");
  const progressMarkup = () => '<div class="academy-progress-card"><div class="academy-progress-head"><div><span class="academy-kicker">YOUR LEARNING RECORD</span><h2>Progress that sticks.</h2><p>Lessons and coding challenges completed on this browser.</p></div><strong class="academy-percent">' + percent + '%</strong></div><div class="academy-track"><span style="width:' + percent + '%"></span></div><div class="academy-progress-stats"><span><b>' + doneCount + '</b> / ' + lessonFiles.length + ' lessons</span><span><b>' + challengeCount + '</b> / 5 challenges</span><span>Saved exercises: <b>' + (data.saved || []).length + '</b></span></div><div class="academy-lesson-status">' + lessonNames.map((name, i) => '<a href="' + lessonFiles[i] + '" class="' + (data.lessons[String(i + 1)]?.done ? 'is-done' : '') + '"><span>LESSON ' + String(i + 1).padStart(3, '0') + '</span>' + name + (data.lessons[String(i + 1)]?.done ? ' ✓' : '') + '</a>').join('') + '</div></div>';
  if (dashboard) dashboard.innerHTML = progressMarkup();
  // Load lesson titles from the canonical registry. The local array above remains
  // a fallback for older/offline deployments until the cached registry is available.
  const curriculumUrl = location.pathname.includes("/lessons/") ? "../curriculum.json" : "curriculum.json";
  fetch(curriculumUrl)
    .then(response => {
      if (!response.ok) throw new Error("Curriculum registry request failed: " + response.status);
      return response.json();
    })
    .then(curriculum => {
      if (!Array.isArray(curriculum.lessons) || curriculum.lessons.length !== lessonFiles.length) {
        throw new Error("Curriculum registry does not match the lesson tracker.");
      }
      lessonNames.splice(0, lessonNames.length, ...curriculum.lessons.map(lesson => lesson.title));
      if (dashboard) dashboard.innerHTML = progressMarkup();
    })
    .catch(error => console.warn("Using built-in lesson titles; registry unavailable.", error));
  const match = location.pathname.match(/lesson-(\d{3})\.html$/);
  if (match) {
    const id = String(Number(match[1]));
    const hero = document.querySelector("main .hero");
    if (hero && !document.querySelector(".lesson-progress-widget")) {
      const widget = document.createElement("section");
      widget.className = "lesson-progress-widget";
      widget.innerHTML = '<div><span class="academy-kicker">YOUR COURSE PROGRESS</span><b id="lessonProgressState"></b><small>Pass the lesson exam with at least 70%, or mark this lesson complete after studying it.</small></div><button type="button" id="markLessonDone">Mark lesson complete ✓</button>';
      hero.insertAdjacentElement("afterend", widget);
      const update = () => { const done = read().lessons[id]?.done; widget.classList.toggle("completed", !!done); widget.querySelector("#lessonProgressState").textContent = done ? "Lesson " + id + " completed" : "Lesson " + id + " in progress"; widget.querySelector("button").textContent = done ? "Completed ✓" : "Mark lesson complete ✓"; };
      widget.querySelector("button").addEventListener("click", () => { const current = read(); current.lessons[id] = { done: true, at: new Date().toISOString(), source: "manual" }; write(current); update(); });
      update();
    }
    document.addEventListener("submit", event => {
      if (!event.target || event.target.id !== "examForm") return;
      const questions = [...event.target.querySelectorAll(".question")];
      if (!questions.length) return;
      let score = 0;
      questions.forEach(q => { const selected = q.querySelector("input:checked"); if (selected && selected.value === q.dataset.answer) score++; });
      if (score / questions.length >= .7) {
        const current = read(); current.lessons[id] = { done: true, score, total: questions.length, at: new Date().toISOString(), source: "exam" }; write(current);
        const state = document.getElementById("lessonProgressState"); if (state) state.textContent = "Lesson " + id + " completed · exam passed (" + score + "/" + questions.length + ")";
        const widget = document.querySelector(".lesson-progress-widget"); if (widget) { widget.classList.add("completed"); widget.querySelector("button").textContent = "Completed ✓"; }
      }
    });
  }
  // Curriculum finder: search every lesson card without changing the lesson content.
  const lessonSearch = document.getElementById("lessonSearch");
  const lessonCategory = document.getElementById("lessonCategory");
  const lessonResultCount = document.getElementById("lessonResultCount");
  const lessonEmpty = document.getElementById("lessonEmpty");
  const lessonFilterReset = document.getElementById("lessonFilterReset");
  const lessonGrid = document.querySelector(".curriculum .lesson-grid");
  if (lessonSearch && lessonCategory && lessonGrid) {
    const lessonCards = [...lessonGrid.querySelectorAll(".lesson-card")];
    const categoryFor = card => {
      const number = Number(card.querySelector(".lesson-number")?.textContent.trim().slice(-3) || 0);
      if (number <= 9) return "foundation";
      if (number <= 20) return "core";
      if (number <= 31) return "advanced";
      if (number <= 60) return "fullstack";
      return "frontend";
    };
    const filterLessons = () => {
      const query = lessonSearch.value.trim().toLocaleLowerCase();
      const category = lessonCategory.value;
      let visible = 0;
      lessonCards.forEach(card => {
        const matchesText = !query || card.textContent.toLocaleLowerCase().includes(query);
        const matchesCategory = category === "all" || categoryFor(card) === category;
        const show = matchesText && matchesCategory;
        card.hidden = !show;
        if (show) visible++;
      });
      if (lessonResultCount) lessonResultCount.textContent = "Showing " + visible + " of " + lessonCards.length + (lessonCards.length === 1 ? " lesson" : " lessons");
      if (lessonEmpty) lessonEmpty.hidden = visible !== 0;
      if (lessonFilterReset) lessonFilterReset.disabled = !query && category === "all";
    };
    lessonSearch.addEventListener("input", filterLessons);
    lessonCategory.addEventListener("change", filterLessons);
    lessonFilterReset?.addEventListener("click", () => {
      lessonSearch.value = "";
      lessonCategory.value = "all";
      filterLessons();
      lessonSearch.focus();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        lessonSearch.focus();
      }
      if (event.key === "Escape" && document.activeElement === lessonSearch) {
        lessonSearch.value = "";
        filterLessons();
        lessonSearch.blur();
      }
    });
    filterLessons();
  }
  window.AcademyProgress = {
    markChallenge(id) { const current = read(); current.challenges[String(id)] = true; write(current); },
    markLesson(id, details = {}) { const current = read(); current.lessons[String(id)] = { done: true, ...details, at: new Date().toISOString(), source: "exam" }; write(current); },
    get() { return read(); },
    saveExercise(title, code) { const current = read(); current.saved = current.saved || []; current.saved.unshift({ id: Date.now().toString(36), title: title || "My exercise", code, updated: new Date().toISOString() }); current.saved = current.saved.slice(0, 50); write(current); return current.saved; },
    deleteExercise(id) { const current = read(); current.saved = (current.saved || []).filter(item => item.id !== id); write(current); return current.saved; }
  };
  const quest = document.createElement("script");
  quest.src = location.pathname.includes("/lessons/") ? "../campus-quest.js?v=launcher-2" : "campus-quest.js?v=launcher-2";
  quest.async = true;
  document.head.append(quest);
})();