/* ============================================================
   Portfolio enhancements. Vanilla JS, no build step, no APIs.
   Everything editable lives in PORTFOLIO_DATA below:
   - availability: change status/label to update the hero pill.
   - resume: drop a resume.pdf next to index.html, then set
     available:true (path can be changed here too).
   - repos: manually maintained GitHub data, no live API.
   - techStack, timeline, caseStudies, assistant: local content
     taken from what is already on this page.
   ============================================================ */
(function () {
  "use strict";

  var PORTFOLIO_DATA = {
    availability: { status: "open", label: "Open to internships and entry-level roles" },
    resume: {
      available: true,
      roles: [
        { label: "Software Engineering", path: "resumes/Gladwin_Benjamin_Software_Engineering.pdf", blurb: "General software roles: backend services, full-stack products, tested code." },
        { label: "AI / ML Engineering", path: "resumes/Gladwin_Benjamin_AI_ML_Engineering.pdf", blurb: "LLM agents with guardrails, industrial diagnostics, explainable ML." },
        { label: "Full-Stack Development", path: "resumes/Gladwin_Benjamin_Full_Stack_Development.pdf", blurb: "React and Next.js frontends, FastAPI services, deployed products." },
        { label: "Cloud and DevOps", path: "resumes/Gladwin_Benjamin_Cloud_DevOps.pdf", blurb: "AWS certifications, CI/CD pipelines, containers, observability." },
        { label: "Data Analytics and Process Mining", path: "resumes/Gladwin_Benjamin_Data_Analytics.pdf", blurb: "Celonis process mining, Python and SQL data work at scale." },
        { label: "SAP and Enterprise Systems", path: "resumes/Gladwin_Benjamin_SAP_Enterprise.pdf", blurb: "ABAP Cloud and SAP Generative AI certifications, S/4HANA coursework." }
      ]
    },
    profile: {
      name: "Gladwin Benjamin",
      email: "gladwinben.3@gmail.com",
      github: "https://github.com/ayerna",
      linkedin: "https://www.linkedin.com/in/gladwinbenjamin/",
      location: "Chengalpattu, Tamil Nadu"
    },
    repos: [
      { name: "sketch-to-island", url: "https://github.com/ayerna/sketch-to-island", desc: "Draw an island, watch it come alive: a sketch becomes a procedural 3D island with biomes, weather, and a dawn-to-night sky. Live at sketch-to-island.vercel.app.", tags: ["Three.js", "JavaScript", "WebGL", "Procedural Generation"] },
      { name: "triage-agent", url: "https://github.com/ayerna/triage-agent", desc: "Incident Triage Agent with human approval: function calling, rule checks, LLM critic, audit trail.", tags: ["Python", "FastAPI", "PostgreSQL", "LangGraph"] },
      { name: "RNTBCI-POC-5-demo", url: "https://github.com/ayerna/RNTBCI-POC-5-demo", desc: "Hybrid LLM framework for EV battery diagnostics, built for the Renault (RNTBCI) industry project.", tags: ["Python", "Pandas", "Ollama", "LLMs"] },
      { name: "SkillBridge", url: "https://github.com/ayerna/SkillBridge", desc: "Peer-to-peer skill exchange platform with Firebase auth, SendGrid OTP, and an admin dashboard.", tags: ["Next.js", "React", "Firebase"] },
      { name: "Diabetes-Risk-Predictor", url: "https://github.com/ayerna/Diabetes-Risk-Predictor", desc: "Diabetes risk prediction with logistic regression and SHAP explanations in Streamlit.", tags: ["Python", "scikit-learn", "SHAP"] },
      { name: "Ameesha-Battle", url: "https://github.com/ayerna/Ameesha-Battle", desc: "Real-time 2-player browser fighting game where trivia answers trigger attacks.", tags: ["JavaScript", "Firebase"] },
      { name: "YouTubeDownloader", url: "https://github.com/ayerna/YouTubeDownloader", desc: "Python and Tkinter desktop app for downloading authorised videos and audio.", tags: ["Python", "Tkinter", "yt-dlp"] }
    ],
    /* Sample pattern only. Replace with hand-entered levels (0-4)
       if you ever want real, manually recorded activity here. */
    timeline: [
      { when: "Jan 2025", title: "CINTEL Student Association", detail: "Joined the Event Management Team. Organised 3+ hackathons and technical events with 200+ participants since Jan 2025." },
      { when: "Jan-May 2025", title: "SAP S/4HANA ERP course, 98/100", detail: "Introduction to ERP using GBI 3.30 on SAP S/4HANA through the university elective. Top performer, certificate received in person. Coursework exposure, not production ERP implementation." },
      { when: "Sep 2025", title: "AWS Certified Cloud Practitioner", detail: "First AWS certification, followed by AI Practitioner and Developer Associate." },
      { when: "Nov 2025", title: "AWS Certified AI Practitioner", detail: "AWS certification covering AI and ML services and responsible AI." },
      { when: "Feb 2026", title: "SAP Generative AI Developer", detail: "SAP certification in generative AI development." },
      { when: "Apr 2026", title: "AWS Certified Developer, Associate", detail: "AWS developer certification: building and deploying applications on AWS." },
      { when: "Sep 2026", title: "Flipkart GRiD 8.0 National Semi-Finalist", detail: "Prompt the Future track, SRM Chennai. Reached the semi-finals through the exam stages." },
      { when: "Sep 2026", title: "Celonis Process Intelligence Rising Star", detail: "Business track recognition from Celonis, alongside the WoodCorp Order-to-Cash process mining project." },
      { when: "Oct 2026", title: "Rank 1, AWS Jam Journey on Cloud Security", detail: "Hands-on cloud security challenge at SRMIST School of Computing, with AWS resource persons." },
      { when: "Nov 2026", title: "Incident Triage Agent", detail: "Newest build: an agent that proposes, deterministic checks and an LLM critic verify, and a human decides. 38/38 pytest passing." },
      { when: "Dec 2026", title: "Sketch-to-Island", detail: "Newest deployed build: draw an island and it rises from the sea as a living 3D world, with biomes, weather, and a dawn-to-night sky. Live at sketch-to-island.vercel.app." },
      { when: "2027", title: "B.Tech graduation (expected)", detail: "B.Tech Computer Science and Engineering, Software Engineering, SRMIST Kattankulathur. CGPA 9.27/10." }
    ],
    techStack: [
      { category: "Programming Languages", items: [
        ["C++", "Systems and competitive-style problem solving. Gladwin's strongest coding-round language.", []],
        ["Python", "AI pipelines, APIs, data work, and automation.", ["Incident Triage Agent with Human Approval", "Hybrid LLM Framework for Vehicle Diagnostics", "Diabetes Risk Predictor", "YouTube Downloader"]],
        ["JavaScript", "Browser apps, games, and full-stack features.", ["Sketch-to-Island", "Rooftops Between", "SkillBridge", "Ameesha Battle", "Lesson Creation Tool"]],
        ["TypeScript", "Typed frontend code for larger React apps.", ["Incident Triage Agent with Human Approval"]],
        ["SQL", "Relational queries and data modelling.", ["Lesson Creation Tool", "Incident Triage Agent with Human Approval"]],
        ["Bash", "Shell scripting on Linux.", ["Self-Healing Cloud Infrastructure"]]
      ]},
      { category: "Frontend", items: [
        ["React", "Component-based user interfaces.", ["Incident Triage Agent with Human Approval", "SkillBridge"]],
        ["Next.js", "Full-stack React framework with routing and server features.", ["SkillBridge"]],
        ["Three.js", "3D graphics in the browser with WebGL.", ["Sketch-to-Island", "Rooftops Between"]],
        ["Streamlit", "Fast data and ML demo apps in Python.", ["Diabetes Risk Predictor"]]
      ]},
      { category: "Backend", items: [
        ["Node.js", "JavaScript runtime for APIs and services.", ["SkillBridge"]],
        ["Express.js", "Minimal Node.js web framework for REST APIs.", []],
        ["FastAPI", "Typed, fast Python APIs.", ["Incident Triage Agent with Human Approval"]],
        ["REST APIs", "Designing and testing HTTP APIs.", ["Incident Triage Agent with Human Approval", "SkillBridge"]],
        ["Firebase", "Auth, Firestore database, and real-time sync.", ["SkillBridge", "Ameesha Battle"]],
        ["SendGrid", "Transactional email and OTP delivery.", ["SkillBridge"]]
      ]},
      { category: "Databases", items: [
        ["PostgreSQL", "Relational database with transactions and migrations.", ["Incident Triage Agent with Human Approval"]],
        ["MySQL", "Relational database used in coursework and projects.", []],
        ["MongoDB", "Document database for flexible schemas.", []],
        ["Firestore", "Real-time document database from Firebase.", ["SkillBridge", "Ameesha Battle"]]
      ]},
      { category: "AI / ML", items: [
        ["LLMs", "Large language models with checks around their output, not blind trust.", ["Hybrid LLM Framework for Vehicle Diagnostics", "Incident Triage Agent with Human Approval"]],
        ["Function calling", "Giving models real tools and feeding results back into the loop.", ["Incident Triage Agent with Human Approval"]],
        ["LangGraph", "Graph-based agent workflows.", ["Incident Triage Agent with Human Approval"]],
        ["Groq API", "Fast hosted LLM inference.", ["Incident Triage Agent with Human Approval"]],
        ["Ollama", "Running LLMs locally.", ["Hybrid LLM Framework for Vehicle Diagnostics"]],
        ["PyTorch", "Deep learning framework.", ["KYC Document Verification using Vision Language Models"]],
        ["Hugging Face", "Models and tooling for transformers.", ["KYC Document Verification using Vision Language Models"]],
        ["LoRA", "Parameter-efficient fine-tuning of large models.", ["KYC Document Verification using Vision Language Models"]],
        ["scikit-learn", "Classical machine learning.", ["Diabetes Risk Predictor"]],
        ["SHAP", "Explaining model predictions feature by feature.", ["Diabetes Risk Predictor"]],
        ["Pandas", "Data wrangling and analysis in Python.", ["Hybrid LLM Framework for Vehicle Diagnostics"]],
        ["Prompt engineering", "Designing prompts with checks around the output.", ["Incident Triage Agent with Human Approval", "Hybrid LLM Framework for Vehicle Diagnostics"]],
        ["Model evaluation", "Checking model output against expected results.", ["Incident Triage Agent with Human Approval"]],
        ["OpenCV", "Image preprocessing for document verification.", ["KYC Document Verification using Vision Language Models"]]
      ]},
      { category: "Cloud", items: [
        ["AWS", "Cloud infrastructure, security, and deployment. Three AWS certifications.", ["Self-Healing Cloud Infrastructure", "Multi-Tenant DevOps Pipeline"]],
        ["ECR", "Container image registry on AWS.", ["Multi-Tenant DevOps Pipeline"]]
      ]},
      { category: "DevOps", items: [
        ["Docker", "Containerising apps for consistent runs anywhere.", ["Incident Triage Agent with Human Approval", "Self-Healing Cloud Infrastructure", "Multi-Tenant DevOps Pipeline"]],
        ["Kubernetes", "Running containerised workloads.", ["Multi-Tenant DevOps Pipeline"]],
        ["Terraform", "Infrastructure as code.", ["Multi-Tenant DevOps Pipeline", "Self-Healing Cloud Infrastructure"]],
        ["Jenkins", "CI/CD automation.", ["Multi-Tenant DevOps Pipeline"]],
        ["Ansible", "Automating deployment configuration.", ["Multi-Tenant DevOps Pipeline"]],
        ["Traefik", "Routing traffic to containerised services.", ["Multi-Tenant DevOps Pipeline"]],
        ["Prometheus", "Metrics collection for service health.", ["Multi-Tenant DevOps Pipeline"]],
        ["Grafana", "Dashboards for latency, errors, and health.", ["Multi-Tenant DevOps Pipeline"]],
        ["Linux", "Servers, shell, and system administration basics.", ["Self-Healing Cloud Infrastructure"]]
      ]},
      { category: "Data Analytics", items: [
        ["Celonis", "Process mining: seeing how processes actually run.", ["WoodCorp Order-to-Cash Process Mining"]],
        ["PQL", "Celonis Process Query Language for process analysis.", ["WoodCorp Order-to-Cash Process Mining"]],
        ["Process Mining", "Finding bottlenecks and rework from event logs.", ["WoodCorp Order-to-Cash Process Mining"]]
      ]},
      { category: "Tools & Testing", items: [
        ["Git", "Version control with feature branches.", ["Incident Triage Agent with Human Approval", "SkillBridge"]],
        ["GitHub", "Code hosting, reviews, and collaboration.", ["SkillBridge", "Incident Triage Agent with Human Approval"]],
        ["pytest", "Python testing, including live API and rollback tests.", ["Incident Triage Agent with Human Approval"]],
        ["Vitest", "Fast unit testing for JavaScript and TypeScript.", ["SkillBridge"]],
        ["Postman", "API testing with assertions on status codes and JSON.", ["SkillBridge"]],
        ["Playwright", "End-to-end browser testing.", ["Incident Triage Agent with Human Approval", "SkillBridge"]],
        ["SonarQube", "Static analysis and code quality triage.", ["SkillBridge"]]
      ]}
    ],
    /* Case-study detail beyond the card text. Only facts already
       stated on this page; missing sections are omitted. */
    caseStudies: {
      "Sketch-to-Island": {
        problem: "Most portfolio projects need explaining before they impress. The goal: a deployed piece anyone understands in five seconds, technical or not, with real engineering underneath.",
        architecture: ["Draw land and mountains", "Sketch becomes a heightmap", "Procedural terrain, forest, village", "Animated water and sky", "Biomes, weather, dawn to night", "Share link or save a postcard"],
        decisions: ["One self-contained HTML file, Three.js inlined, no build step", "Deterministic seeding, so switching biomes keeps the same forest, village, and island name", "Depth-aware water shader with shoreline foam fed by the heightmap", "Instancing and adaptive quality so it stays smooth on phones", "Sketch, biome, and time of day encoded in the URL hash for sharing"],
        results: "Live at sketch-to-island.vercel.app, source at github.com/ayerna/sketch-to-island. Built iteratively in phases: core island, world richness (village, lighthouse, waterfall), atmosphere (weather, volcano, aurora), then features (click-to-plant, flythrough, ambient sound)."
      },
      "Incident Triage Agent with Human Approval": {
        problem: "Maintenance incident triage is slow and inconsistent, and letting an LLM decide alone is unsafe. The design goal: the agent proposes, deterministic checks verify, a human decides.",
        objectives: ["Search past incidents before proposing", "Validate every proposal before a human sees it", "Zero auto-approval, with an auditable decision record"],
        architecture: ["File incident (Open)", "Agent searches past incidents", "Structured proposal (JSON)", "Rule check + LLM critic", "Human approve / reject", "Decision stored in one transaction"],
        decisions: ["Real function calling with Groq (gpt-oss-20b), results fed back into the loop", "Framework-free agent loop plus a LangGraph version of the same loop", "PostgreSQL with a single JOIN list query and Alembic migrations", "JWT sign-in; feature branches merged on GitHub"],
        testing: "38/38 pytest passing, including a live Groq test and a transaction rollback test. 1/1 Playwright end-to-end flow.",
        results: "Every decision is stored with its proposal, so every decision is auditable. All 15 seed incidents are synthetic demo data, labelled as synthetic in the repo."
      },
      "Hybrid LLM Framework for Vehicle Diagnostics": {
        problem: "EV battery telemetry is a stream of sensor numbers. Turning it into a diagnosis a human can act on needs structure first, explanation second.",
        architecture: ["Battery sensor stream", "Sliding-window pipeline", "Structured JSON knowledge entries", "Deterministic severity rules", "Local LLM explanation"],
        testing: "Rule-engine check: 9/9 cases.",
        results: "Industry project for Renault (RNTBCI), built with Mayank Raj and Sarvesh Sathyanarayanan, with a research paper draft."
      },
      "SkillBridge": {
        problem: "Students who want to teach or learn a skill have no simple way to find each other, message, and build trust on campus.",
        architecture: ["Next.js app", "Firebase Auth + Firestore", "SendGrid OTP verification", "Messaging and profiles", "Admin dashboard with analytics"],
        testing: "Vitest 70/70, a 16-request Postman collection (22 assertions), and a 14/14 Playwright suite with request guards.",
        results: "Live at skbridgesrm.vercel.app. Built by a team of 3."
      },
      "WoodCorp Order-to-Cash Process Mining": {
        problem: "Orders were arriving late and nobody could see where the Order-to-Cash process actually lost time.",
        architecture: ["19,953 orders (event log)", "Celonis process model", "PQL analysis", "Root-cause findings", "Business case"],
        results: "64% on-time delivery against an 80% target. 11.82M euros in annual late-delivery cost, with 5.17M euros shown recoverable. Root cause: a 33-day pre-production wait and systematic overpromising.",
        decisions: ["Knowledge Models used for reusable process definitions", "Case study now extended into the major project with a new dataset"]
      },
      "SkillBridge Testing: Vitest, Postman, Playwright": {
        problem: "One platform, three layers to verify: units, API routes, and real browser flows, without ever sending a real OTP or writing to the database.",
        testing: "70-case Vitest suite, all passing. Postman: 16 requests, 22 assertions on JSON and 200/400/500 codes. Playwright: 14/14 in 7.9s with guards blocking any OTP, sign-in, or database write. SonarQube: 22 open issues triaged, Security A, Maintainability A."
      },
      "Lesson Creation Tool": {
        problem: "Building a timed lesson by hand is slow, and quality checks usually happen too late.",
        architecture: ["Title + objective", "Lesson draft (45 min)", "QC layer 1: factual accuracy", "QC layer 2: instructional quality", "Instructor review, edit, export"],
        results: "Both sample lessons (HTTP, SQL JOINs) run exactly 45 minutes."
      },
      "Rooftops Between": {
        architecture: ["Three-lane runner", "Jaipur rain", "Chennai coast", "Gulmarg snow", "Missions, daily route, saved runs"],
        decisions: ["Three.js and WebGL, runs in the browser", "Progress saved with localStorage", "Outfit shop, samosa collection, rare gulab jamuns"]
      },
      "Ameesha Battle": {
        architecture: ["Private room + join code", "Trivia question", "Correct answer triggers attack", "Firebase real-time sync", "Profiles and leaderboards"]
      },
      "Multi-Tenant DevOps Pipeline": {
        architecture: ["Code push", "Jenkins CI build", "Image to ECR", "Terraform infrastructure", "Kubernetes workloads", "Ansible config + Traefik routing", "Prometheus + Grafana monitoring"]
      },
      "Self-Healing Cloud Infrastructure": {
        architecture: ["Failure detection", "Automatic service restore", "Less manual intervention"]
      }
    }
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }
  function copyText(text, doneMsg) {
    function done() { toast(doneMsg || "Copied to clipboard"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { toast(text); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(text); }
      ta.remove();
    }
  }

  /* ---------- Scroll progress, header state, back to top ---------- */
  var progress = $("#scrollProgress"), header = $("header.site"), backTop = $("#backToTop");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (header) header.classList.toggle("scrolled", y > 8);
    if (backTop) backTop.classList.toggle("show", y > 600);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ---------- Active nav indicator ---------- */
  var navLinks = $$(".nav-links a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["work", "achievements", "skills", "terminal", "techstack", "journey", "education", "contact"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navIO.observe(s);
    });
  }

  /* ---------- Availability pill (from config) ---------- */
  var pill = $("#availabilityPill");
  if (pill) {
    pill.querySelector(".availability-label").textContent = PORTFOLIO_DATA.availability.label;
    pill.classList.toggle("unavailable", PORTFOLIO_DATA.availability.status === "unavailable");
  }

  /* ---------- Stats: staggered entrance + count-up ---------- */
  function countUp(el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^(.*?)(\d[\d,]*\.?\d*)(.*)$/);
    if (!m || reduced) return;
    var prefix = m[1], suffix = m[3];
    var target = parseFloat(m[2].replace(/,/g, ""));
    if (target <= 1) return; /* e.g. "Rank 1" should not count up from 0 */
    var decimals = (m[2].split(".")[1] || "").length;
    var comma = m[2].indexOf(",") > -1;
    var start = null, dur = 1100;
    function fmt(v) {
      var s = v.toFixed(decimals);
      if (comma) s = Number(s).toLocaleString("en-IN");
      return prefix + s + suffix;
    }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    requestAnimationFrame(step);
  }
  var stats = $$(".stat");
  if ("IntersectionObserver" in window) {
    var statIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = stats.indexOf(e.target);
        setTimeout(function () {
          e.target.classList.add("in");
          var b = e.target.querySelector("b");
          if (b) countUp(b);
        }, reduced ? 0 : i * 120);
        statIO.unobserve(e.target);
      });
    }, { threshold: 0.3 });
    stats.forEach(function (s) { statIO.observe(s); });
  } else {
    stats.forEach(function (s) { s.classList.add("in"); });
  }

  /* ---------- Portrait tilt (desktop, fine pointer only) ---------- */
  var portrait = $(".portrait");
  if (portrait && !reduced && window.matchMedia("(pointer: fine)").matches) {
    portrait.addEventListener("mousemove", function (ev) {
      var r = portrait.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      portrait.style.transform = "perspective(700px) rotate(1deg) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg)";
    });
    portrait.addEventListener("mouseleave", function () { portrait.style.transform = ""; });
  }

  /* ---------- Filter transition polish (existing logic untouched) ---------- */
  $$(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (reduced) return;
      $$("#projectGrid .card").filter(function (c) { return c.style.display !== "none"; })
        .forEach(function (card, i) {
          card.animate(
            [{ opacity: 0, transform: "translateY(10px) scale(.985)" }, { opacity: 1, transform: "none" }],
            { duration: 380, delay: i * 45, easing: "ease", fill: "backwards" }
          );
        });
    });
  });

  /* ---------- Copy helpers + toast on existing copy button ---------- */
  var copyBtn = $("#copyEmail");
  if (copyBtn) copyBtn.addEventListener("click", function () { toast("Email copied: " + PORTFOLIO_DATA.profile.email); });
  $$(".contact-lines a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var value = href.indexOf("mailto:") === 0 ? href.slice(7) : href.indexOf("tel:") === 0 ? a.textContent.trim() : null;
    if (!value) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "copy-mini"; b.textContent = "Copy";
    b.setAttribute("aria-label", "Copy " + value);
    b.addEventListener("click", function () { copyText(value, "Copied: " + value); });
    a.after(b);
  });

  /* ---------- Generic overlay handling ---------- */
  var lastFocus = null;
  function openOverlay(id) {
    var ov = document.getElementById(id);
    if (!ov) return;
    lastFocus = document.activeElement;
    ov.classList.add("open");
    document.body.style.overflow = "hidden";
    var focusable = ov.querySelector("input, button, a[href]");
    if (focusable) setTimeout(function () { focusable.focus(); }, 30);
  }
  function closeOverlay(ov) {
    ov.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$(".overlay").forEach(function (ov) {
    ov.addEventListener("click", function (ev) { if (ev.target === ov) closeOverlay(ov); });
    $$("[data-close]", ov).forEach(function (b) {
      b.addEventListener("click", function () { closeOverlay(ov); });
    });
    ov.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeOverlay(ov); return; }
      if (ev.key !== "Tab") return;
      var f = $$("a[href], button:not([disabled]), input", ov).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    });
  });

  /* ---------- Project case-study explorer ---------- */
  function projectCards() {
    var list = [];
    var feat = $(".featured");
    if (feat) list.push(feat);
    return list.concat($$("#projectGrid .card"));
  }
  function cardInfo(card) {
    var title = (card.querySelector("h3") || {}).textContent || "";
    var meta = (card.querySelector(".meta") || {}).textContent || "Featured project";
    var desc = "";
    $$("p", card).forEach(function (p) {
      if (!desc && !p.classList.contains("meta") && p.textContent.trim().length > 40) desc = p.textContent.trim();
    });
    var tags = $$(".tags li", card).map(function (li) { return li.textContent.trim(); });
    var links = $$(".card-links a", card).map(function (a) {
      return { label: a.textContent.trim(), href: a.getAttribute("href") };
    });
    var checks = $$(".checks li", card).map(function (li) { return li.textContent.trim(); });
    return { title: title.trim(), meta: meta.trim(), desc: desc, tags: tags, links: links, checks: checks };
  }
  function openCaseStudy(title) {
    var card = projectCards().filter(function (c) { return cardInfo(c).title === title; })[0];
    if (!card) return;
    var info = cardInfo(card);
    var cs = PORTFOLIO_DATA.caseStudies[title] || {};
    var html = '<p class="muted small" style="margin:0">' + esc(info.meta) + "</p>";
    html += "<h4>Overview</h4><p>" + esc(info.desc) + "</p>";
    if (cs.problem) html += "<h4>Problem</h4><p>" + esc(cs.problem) + "</p>";
    if (cs.objectives) html += "<h4>Objectives</h4><ul>" + cs.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>";
    if (cs.architecture) {
      html += '<h4>Architecture</h4><div class="arch-flow">' + cs.architecture.map(function (s, i) {
        return (i ? '<span class="arrow" aria-hidden="true">→</span>' : "") + '<span class="step">' + esc(s) + "</span>";
      }).join("") + "</div>";
    }
    if (info.tags.length) html += '<h4>Technology stack</h4><ul class="tags">' + info.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
    if (info.checks.length) html += "<h4>Implementation details</h4><ul>" + info.checks.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
    if (cs.decisions) html += "<h4>Key decisions</h4><ul>" + cs.decisions.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>";
    if (cs.testing) html += "<h4>Testing and validation</h4><p>" + esc(cs.testing) + "</p>";
    if (cs.results) html += "<h4>Results and outcomes</h4><p>" + esc(cs.results) + "</p>";
    if (info.links.length) {
      html += '<h4>Links</h4><div class="card-links">' + info.links.map(function (l) {
        return '<a href="' + esc(l.href) + '" target="_blank" rel="noreferrer">' + esc(l.label) + "</a>";
      }).join("") + "</div>";
    }
    $("#caseTitle").textContent = info.title;
    $("#caseBody").innerHTML = html;
    openOverlay("caseOverlay");
  }
  projectCards().forEach(function (card) {
    var info = cardInfo(card);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "case-btn";
    btn.textContent = "View case study";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.addEventListener("click", function () { openCaseStudy(info.title); });
    var links = card.querySelector(".card-links");
    if (links && card.classList.contains("card")) links.before(btn);
    else if (links) links.after(btn);
    else card.appendChild(btn);
  });

  /* ---------- Resume preview / download ---------- */
  function openResume() {
    var r = PORTFOLIO_DATA.resume;
    var body = $("#resumeBody"), actions = $("#resumeActions");
    if (r.available && r.roles && r.roles.length) {
      body.innerHTML =
        '<p style="margin-top:0">Pick the version that fits the role. Each is one page, tailored to that area.</p>' +
        '<div class="resume-roles" role="group" aria-label="Resume by role">' +
        r.roles.map(function (role, i) {
          return '<button type="button" class="chip" data-role="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(role.label) + "</button>";
        }).join("") + "</div>" +
        '<p class="small" id="resumeBlurb"></p>' +
        '<iframe class="resume-frame" id="resumeFrame" title="Resume preview"></iframe>';
      function selectRole(i) {
        var role = r.roles[i];
        $$(".resume-roles .chip", body).forEach(function (c, ci) {
          c.setAttribute("aria-pressed", ci === i ? "true" : "false");
        });
        $("#resumeBlurb").textContent = role.blurb;
        $("#resumeFrame").src = role.path;
        actions.innerHTML =
          '<a class="btn btn-primary" href="' + esc(role.path) + '" download>Download ' + esc(role.label) + ' resume</a>' +
          '<a class="btn btn-ghost" href="' + esc(role.path) + '" target="_blank" rel="noreferrer">Open in new tab</a>';
      }
      $$(".resume-roles .chip", body).forEach(function (c) {
        c.addEventListener("click", function () { selectRole(Number(c.getAttribute("data-role"))); });
      });
      selectRole(0);
    } else {
      body.innerHTML = "<p>The resume file is not uploaded to this site yet. Email Gladwin and he will send the latest version, tailored to the role.</p>";
      actions.innerHTML =
        '<a class="btn btn-primary" href="mailto:' + PORTFOLIO_DATA.profile.email + '?subject=Resume%20request">Request resume by email</a>';
    }
    openOverlay("resumeOverlay");
  }
  $$("[data-open-resume]").forEach(function (b) { b.addEventListener("click", openResume); });

  /* ---------- Command palette (Ctrl/Cmd + K) ---------- */
  function goTo(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  var paletteCommands = [
    { label: "Go to Projects", hint: "Section", run: function () { goTo("work"); } },
    { label: "Go to Achievements and Certifications", hint: "Section", run: function () { goTo("achievements"); } },
    { label: "Go to Skills", hint: "Section", run: function () { goTo("skills"); } },
    { label: "Go to Education and About", hint: "Section", run: function () { goTo("education"); } },
    { label: "Go to Contact", hint: "Section", run: function () { goTo("contact"); } },
    { label: "Open Terminal", hint: "Interactive", run: function () { goTo("terminal"); setTimeout(function () { var i = $("#termInput"); if (i) i.focus({ preventScroll: true }); }, 450); } },
    { label: "Open Tech Stack Map", hint: "Section", run: function () { goTo("techstack"); } },
    { label: "Open Journey Timeline", hint: "Section", run: function () { goTo("journey"); } },
    { label: "View Resume", hint: "Resume", run: openResume },
    { label: "Toggle Dark / Light Mode", hint: "Theme", run: function () { var t = $("#themeToggle"); if (t) t.click(); } },
    { label: "Copy Email Address", hint: PORTFOLIO_DATA.profile.email, run: function () { copyText(PORTFOLIO_DATA.profile.email, "Email copied"); } },
    { label: "Open GitHub Profile", hint: "ayerna", run: function () { window.open(PORTFOLIO_DATA.profile.github, "_blank", "noreferrer"); } },
    { label: "Open LinkedIn", hint: "gladwinbenjamin", run: function () { window.open(PORTFOLIO_DATA.profile.linkedin, "_blank", "noreferrer"); } },
    { label: "Ask the Portfolio Assistant", hint: "Offline helper", run: function () { toggleAssistant(true); } }
  ];
  projectCards().forEach(function (card) {
    var info = cardInfo(card);
    paletteCommands.push({
      label: "Case study: " + info.title, hint: "Project",
      run: function () { openCaseStudy(info.title); }
    });
  });
  var paletteInput = $("#paletteInput"), paletteList = $("#paletteList"), paletteSel = 0, paletteShown = [];
  function renderPalette() {
    var q = (paletteInput.value || "").toLowerCase().trim();
    paletteShown = paletteCommands.filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) > -1 || c.hint.toLowerCase().indexOf(q) > -1;
    });
    paletteSel = Math.min(paletteSel, Math.max(paletteShown.length - 1, 0));
    if (!paletteShown.length) {
      paletteList.innerHTML = '<li class="palette-empty">No matching command. Try "projects" or "resume".</li>';
      return;
    }
    paletteList.innerHTML = paletteShown.map(function (c, i) {
      return '<li role="option" data-i="' + i + '" aria-selected="' + (i === paletteSel) + '" class="' + (i === paletteSel ? "sel" : "") + '"><span>' + esc(c.label) + '</span><span class="hint">' + esc(c.hint) + "</span></li>";
    }).join("");
    $$("li[data-i]", paletteList).forEach(function (li) {
      li.addEventListener("click", function () { runPalette(Number(li.getAttribute("data-i"))); });
      li.addEventListener("mousemove", function () {
        paletteSel = Number(li.getAttribute("data-i"));
        $$("li[data-i]", paletteList).forEach(function (x, xi) { x.classList.toggle("sel", xi === paletteSel); });
      });
    });
  }
  function runPalette(i) {
    var cmd = paletteShown[i];
    if (!cmd) return;
    closeOverlay($("#paletteOverlay"));
    setTimeout(cmd.run, 40);
  }
  function openPalette() {
    paletteInput.value = "";
    paletteSel = 0;
    renderPalette();
    openOverlay("paletteOverlay");
  }
  if (paletteInput) {
    paletteInput.addEventListener("input", function () { paletteSel = 0; renderPalette(); });
    paletteInput.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); paletteSel = Math.min(paletteSel + 1, paletteShown.length - 1); renderPalette(); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); paletteSel = Math.max(paletteSel - 1, 0); renderPalette(); }
      else if (ev.key === "Enter") { ev.preventDefault(); runPalette(paletteSel); }
    });
  }
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if ($("#paletteOverlay").classList.contains("open")) closeOverlay($("#paletteOverlay"));
      else openPalette();
    }
  });
  $$("[data-open-palette]").forEach(function (b) { b.addEventListener("click", openPalette); });

  /* ---------- Interactive terminal ---------- */
  var termBody = $("#termBody"), termInput = $("#termInput");
  var termHistory = [], termHistIdx = -1;
  function termPrint(html) {
    var p = document.createElement("p");
    p.className = "term-line";
    p.innerHTML = html;
    termBody.appendChild(p);
    termBody.scrollTop = termBody.scrollHeight;
    return p;
  }
  function pageText(sel) { var el = $(sel); return el ? el.textContent.trim().replace(/\s+/g, " ") : ""; }
  var termCommands = {
    help: function () {
      return "Available commands:\n" +
        "  about          who Gladwin is\n" +
        "  skills         technical skills\n" +
        "  projects       list projects (try: open skillbridge)\n" +
        "  experience     achievements and activities\n" +
        "  education      education details\n" +
        "  certifications list certifications\n" +
        "  resume         resume preview / download\n" +
        "  contact        contact details\n" +
        "  github         GitHub profile and dashboard\n" +
        "  theme          toggle dark / light mode\n" +
        "  clear          clear the terminal\n" +
        "Tip: Tab autocompletes, Up/Down walks history.";
    },
    about: function () { return pageText(".hero p.lead"); },
    skills: function () {
      return $$(".skill-group").map(function (g) {
        return g.querySelector("h3").textContent.trim() + ": " +
          $$("li", g).map(function (li) { return li.textContent.trim(); }).join(", ");
      }).join("\n");
    },
    projects: function () {
      return projectCards().map(function (c, i) {
        var info = cardInfo(c);
        return (i + 1) + ". " + info.title + "  (" + info.meta + ")";
      }).join("\n") + '\nType "open <name>" for a case study, e.g. open triage.';
    },
    experience: function () {
      return $$(".achieve li").map(function (li) {
        return li.querySelector(".yr").textContent.trim() + "  " + li.querySelector("b").textContent.trim();
      }).join("\n") + "\nIndustry project: Renault (RNTBCI) vehicle diagnostics. Major project extends the WoodCorp Celonis case study with a new dataset, guide Dr G Senthil Kumar.";
    },
    education: function () {
      return $$(".edu li").map(function (li) {
        return li.querySelector("b").textContent.trim() + "\n  " + li.querySelector("span").textContent.trim();
      }).join("\n");
    },
    certifications: function () {
      return $$(".cert li").map(function (li) {
        return "- " + li.querySelector("b").textContent.trim() + " (" + li.querySelector("span").textContent.trim() + ")";
      }).join("\n");
    },
    contact: function () {
      var p = PORTFOLIO_DATA.profile;
      return "Email:    " + p.email + "\nGitHub:   " + p.github +
        "\nLinkedIn: " + p.linkedin + "\nLocation: " + p.location + "\nStatus:   " + PORTFOLIO_DATA.availability.label;
    },
    github: function () {
      return 'GitHub: <a href="' + PORTFOLIO_DATA.profile.github + '" target="_blank" rel="noreferrer">github.com/ayerna</a>.';
    },
    resume: function () {
      openResume();
      return PORTFOLIO_DATA.resume.available ? "Opening resume panel: six role-specific versions to preview and download." :
        "Resume file is not uploaded to this site yet. Opening the resume panel with an email request option.";
    },
    theme: function () {
      var t = $("#themeToggle"); if (t) t.click();
      return "Theme switched to " + document.documentElement.getAttribute("data-theme") + " mode.";
    },
    whoami: function () { return "gladwin-benjamin, final-year B.Tech CSE (Software Engineering), SRMIST '27."; },
    clear: function () { termBody.innerHTML = ""; return null; }
  };
  function runTerm(raw) {
    var input = raw.trim();
    termPrint('<span class="prompt">gladwin@portfolio:~$</span> <span class="cmd">' + esc(input) + "</span>");
    if (!input) return;
    termHistory.unshift(input);
    termHistIdx = -1;
    var lower = input.toLowerCase();
    if (lower.indexOf("open ") === 0) {
      var q = lower.slice(5).trim();
      var match = projectCards().filter(function (c) {
        return cardInfo(c).title.toLowerCase().indexOf(q) > -1;
      })[0];
      if (match) { openCaseStudy(cardInfo(match).title); termPrint("Opening case study: " + esc(cardInfo(match).title)); }
      else termPrint('No project matches "' + esc(q) + '". Type <span class="term-accent">projects</span> to list them.');
      return;
    }
    if (lower === "sudo hire gladwin") {
      termPrint('<span class="term-accent">Permission granted.</span> Next step: <a href="mailto:' + PORTFOLIO_DATA.profile.email + '">' + PORTFOLIO_DATA.profile.email + "</a>");
      return;
    }
    var fn = termCommands[lower];
    if (fn) {
      var out = fn();
      if (out) termPrint(esc(out).replace(/\n/g, "<br>").replace(/&lt;a href=&quot;(.*?)&quot; target=&quot;_blank&quot; rel=&quot;noreferrer&quot;&gt;(.*?)&lt;\/a&gt;/g, '<a href="$1" target="_blank" rel="noreferrer">$2</a>'));
    } else {
      termPrint('Command not found: ' + esc(input) + '. Type <span class="term-accent">help</span> for available commands.');
    }
  }
  if (termBody && termInput) {
    termPrint('<span class="term-accent">Gladwin Benjamin</span> <span class="term-dim">portfolio terminal v1.0</span>');
    termPrint('Type <span class="term-accent">help</span> to see commands. Everything here is local data from this page, no server involved.');
    termInput.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") { runTerm(termInput.value); termInput.value = ""; }
      else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (termHistIdx < termHistory.length - 1) termInput.value = termHistory[++termHistIdx] || "";
      } else if (ev.key === "ArrowDown") {
        ev.preventDefault();
        termInput.value = termHistIdx > 0 ? termHistory[--termHistIdx] : (termHistIdx = -1, "");
      } else if (ev.key === "Tab") {
        ev.preventDefault();
        var v = termInput.value.toLowerCase();
        var names = Object.keys(termCommands).concat(["open "]);
        var hits = names.filter(function (n) { return n.indexOf(v) === 0 && n !== v; });
        if (hits.length === 1) termInput.value = hits[0];
        else if (hits.length > 1) termPrint('<span class="term-dim">' + hits.join("   ") + "</span>");
      }
    });
    $$(".term-suggest .chip").forEach(function (chip) {
      chip.addEventListener("click", function () { runTerm(chip.textContent.trim()); termInput.focus(); });
    });
    $(".terminal").addEventListener("click", function (ev) {
      if (ev.target.tagName !== "A") termInput.focus();
    });
  }


  /* ---------- Engineering subway map ---------- */
  var smSvg = $("#subwayMap");
  if (smSvg) {
    var COLORS = ["#e8b400","#2563eb","#059669","#7c3aed","#db2777","#ea580c","#0891b2","#65a30d","#475569"];
    var cats = PORTFOLIO_DATA.techStack;
    var techs = [], projects = {};
    cats.forEach(function(c,ci){ c.items.forEach(function(it){ techs.push({name:it[0],desc:it[1],projects:it[2]||[],cat:c.category,ci:ci}); (it[2]||[]).forEach(function(p){ (projects[p]=projects[p]||[]).push(it[0]); }); }); });
    var projNames = Object.keys(projects);
    var NS = "http://www.w3.org/2000/svg";
    function el(tag, attrs, parent){ var e=document.createElementNS(NS,tag); for(var k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e; }
    var stationEls = {}, lineEls = [], hubEls = {}, connEls = [], pos = {};
    /* project hubs: destinations down the right side */
    var hubPos = {};
    projNames.forEach(function(p,i){
      var y = 70 + i*(760/Math.max(1,projNames.length-1));
      hubPos[p] = {x:1010, y:y};
    });
    /* category routes: gentle curves, length adapts to station count */
    cats.forEach(function(c,ci){
      var baseY = 62 + ci*92;
      var n = c.items.length;
      var x0 = 235, x1 = 235 + Math.min(660, 90 + n*58);
      var lab = el("text",{x:14,y:baseY+4,"class":"sm-cat"},smSvg);
      if(c.category==="Programming Languages"){ var t1=el("tspan",{x:14,dy:"-0.55em"},lab); t1.textContent="Programming"; var t2=el("tspan",{x:14,dy:"1.15em"},lab); t2.textContent="Languages"; }
      else lab.textContent = {"Data Analytics":"Data","Tools & Testing":"Tools / Testing"}[c.category] || c.category;
      var pts = c.items.map(function(it,i){
        var x = n===1 ? x0+80 : x0 + (x1-x0)*i/(n-1);
        var y = baseY + Math.sin(i*1.15 + ci)*17;
        pos[it[0]] = {x:x,y:y};
        return {x:x,y:y};
      });
      var d = "M"+(x0-28)+" "+baseY;
      pts.forEach(function(p,i){
        if(i===0) d += " Q"+(p.x-30)+" "+p.y+" "+p.x+" "+p.y;
        else { var prev=pts[i-1]; d += " Q"+((prev.x+p.x)/2)+" "+prev.y+" "+p.x+" "+p.y; }
      });
      d += " Q"+(x1+34)+" "+baseY+" "+(x1+58)+" "+baseY;
      var path = el("path",{d:d,stroke:COLORS[ci%COLORS.length],"class":"sm-line sm-draw"},smSvg);
      lineEls.push(path);
      c.items.forEach(function(it,i){
        var p = pts[i];
        var g = el("g",{"class":"sm-station",tabindex:"0",role:"button","aria-label":it[0]+", "+c.category},smSvg);
        el("circle",{cx:p.x,cy:p.y,r:8,stroke:COLORS[ci%COLORS.length]},g);
        var above = i%2===0;
        var tx = el("text",{x:p.x,y:above? p.y-17 : p.y+29,"text-anchor":"middle","class":"sm-label"},g);
        tx.textContent = it[0];
        stationEls[it[0]] = g;
        g.addEventListener("click",function(){ selectTech(it[0]); });
        g.addEventListener("keydown",function(ev){ if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();selectTech(it[0]);} });
      });
    });
    /* connectors: each technology curves to the projects it was used in */
    techs.forEach(function(t){
      t.projects.forEach(function(p){
        var a=pos[t.name], b=hubPos[p]; if(!a||!b) return;
        var bx=900;
        var path=el("path",{d:"M"+a.x+" "+a.y+" C"+(a.x+120)+" "+a.y+" "+(bx-140)+" "+b.y+" "+bx+" "+b.y+" L"+(b.x-16)+" "+b.y,stroke:COLORS[t.ci%COLORS.length],"class":"sm-conn"},smSvg);
        connEls.push({el:path,tech:t.name,project:p});
      });
    });
    /* hubs drawn last, on top */
    projNames.forEach(function(p){
      var h=hubPos[p];
      var g=el("g",{"class":"sm-hub",tabindex:"0",role:"button","aria-label":"Project "+p},smSvg);
      el("polygon",{points:h.x+","+(h.y-16)+" "+(h.x+16)+","+h.y+" "+h.x+","+(h.y+16)+" "+(h.x-16)+","+h.y},g);
      var words=p.replace(" with Human Approval","").replace(" using Vision Language Models","").replace(": Vitest, Postman, Playwright"," Testing").split(" ");
      var lines=[], cur="";
      words.forEach(function(w){ if((cur+" "+w).trim().length>20){lines.push(cur.trim());cur=w;} else cur+=" "+w; });
      if(cur.trim()) lines.push(cur.trim());
      lines.slice(0,3).forEach(function(ln,i){
        var tx=el("text",{x:h.x+24,y:h.y+4+(i-(Math.min(lines.length,3)-1)/2)*15},g);
        tx.textContent=ln;
      });
      hubEls[p]=g;
      g.addEventListener("click",function(){ selectProject(p); });
      g.addEventListener("keydown",function(ev){ if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();selectProject(p);} });
    });
    var info = $("#subwayInfo");
    function caseBtn(p){ return '<button type="button" class="case-link" data-case="'+esc(p)+'">Case study: '+esc(p)+'</button>'; }
    function wireCase(){ $$("[data-case]",info).forEach(function(a){ a.addEventListener("click",function(){ openCaseStudy(a.getAttribute("data-case")); }); }); }
    function applyDim(names, catIdx, proj, directTech){
      techs.forEach(function(t){ stationEls[t.name].classList.toggle("sm-dim", !!names && names.indexOf(t.name)<0); stationEls[t.name].classList.remove("sm-selected"); });
      lineEls.forEach(function(l,i){ l.classList.toggle("sm-dim", catIdx!=null && catIdx.indexOf(i)<0); });
      projNames.forEach(function(p){ hubEls[p].classList.toggle("sm-dim", (!!proj && p!==proj) || (!!directTech && projects[p].indexOf(directTech)<0)); hubEls[p].classList.toggle("sm-hub-on", p===proj || (!!directTech && projects[p].indexOf(directTech)>=0)); });
      $$(".sm-dot",smSvg).forEach(function(d){ d.remove(); });
      connEls.forEach(function(c){
        var on = !names && !proj ? true : (proj ? c.project===proj : (directTech ? c.tech===directTech : names.indexOf(c.tech)>=0));
        c.el.classList.toggle("sm-conn-on", !!on && (!!names || !!proj));
        if(on && (!!names || !!proj) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
          var dot=el("circle",{r:4,"class":"sm-dot"},smSvg);
          var am=el("animateMotion",{dur:"2.2s",repeatCount:"indefinite",path:c.el.getAttribute("d")},dot);
        }
        c.el.classList.toggle("sm-dim", !on);
      });
    }
    function resetMap(){
      applyDim(null,null,null);
      info.innerHTML = "<h4>Engineering subway map</h4><p>"+techs.length+" technologies on "+cats.length+" lines, connecting to "+projNames.length+" project destinations ◆. Pick a station or a project hub.</p>";
    }
    function selectTech(name){
      var t = techs.filter(function(x){return x.name===name;})[0]; if(!t) return;
      var related=[name];
      techs.forEach(function(x){ if(x.name!==name && x.projects.some(function(p){return t.projects.indexOf(p)>=0;})) related.push(x.name); });
      applyDim(related,[t.ci],null,name);
      stationEls[name].classList.add("sm-selected");
      info.innerHTML = '<p class="small" style="margin:0">'+esc(t.cat)+" line</p><h4>"+esc(t.name)+"</h4><p>"+esc(t.desc)+"</p>"+
        (t.projects.length ? "<p><b>Connects to</b></p>"+t.projects.map(caseBtn).join("") : "<p>Listed in skills; no featured project card uses it yet.</p>");
      wireCase();
    }
    function selectProject(p){
      var names=projects[p]||[];
      applyDim(names,null,p);
      names.forEach(function(n){ if(stationEls[n]) stationEls[n].classList.add("sm-selected"); });
      var cs=PORTFOLIO_DATA.caseStudies[p]||{};
      var route=cs.architecture||names;
      info.innerHTML='<p class="small" style="margin:0">Project destination ◆</p><h4>'+esc(p)+"</h4>"+
        (cs.problem?"<p>"+esc(cs.problem)+"</p>":"")+
        '<div class="route">'+route.map(function(r){return "<span>"+esc(r)+"</span>";}).join(" → ")+"</div>"+
        "<p><b>Technologies:</b> "+names.map(esc).join(", ")+"</p>"+caseBtn(p);
      wireCase();
    }
    var groups=[["All technologies",null],["Programming",[0]],["AI / ML",[4]],["Web & Backend",[1,2,3]],["Cloud & DevOps",[5,6]],["Data & Testing",[7,8]]];
    var filt=$("#subwayFilters");
    groups.forEach(function(gr,gi){
      var b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=gr[0]; b.setAttribute("aria-pressed",gi===0?"true":"false");
      b.addEventListener("click",function(){
        $$(".chip",filt).forEach(function(c){c.setAttribute("aria-pressed","false");}); b.setAttribute("aria-pressed","true");
        if(!gr[1]){ resetMap(); return; }
        var names=techs.filter(function(t){return gr[1].indexOf(t.ci)>=0;}).map(function(t){return t.name;});
        applyDim(names,gr[1],null);
        info.innerHTML="<h4>"+esc(gr[0])+"</h4><p>"+names.length+" stations. Pick one to see its project connections.</p>";
      });
      filt.appendChild(b);
    });
    $("#subwaySearch").addEventListener("input",function(ev){
      var q=ev.target.value.trim().toLowerCase();
      if(!q){ resetMap(); return; }
      var matches=techs.filter(function(t){return t.name.toLowerCase().indexOf(q)>=0;});
      applyDim(matches.map(function(t){return t.name;}),null,null);
      if(matches.length===1) selectTech(matches[0].name);
      else info.innerHTML="<h4>Search</h4><p>"+matches.length+" matching station"+(matches.length===1?"":"s")+(matches.length?": "+matches.map(function(t){return esc(t.name);}).join(", "):".")+"</p>";
    });
    $("#subwayReset").addEventListener("click",function(){ $("#subwaySearch").value=""; resetMap(); });
    document.addEventListener("keydown",function(ev){ if(ev.key==="Escape") resetMap(); });

    /* Mobile vertical explorer, same data */
    var mob=$("#subwayMobile");
    if(mob){
      var mobHtml='<div class="mob-projects"><h4>Projects ◆</h4><div class="mob-chips">'+projNames.map(function(p){return '<button type="button" class="chip mob-proj" data-proj="'+esc(p)+'">'+esc(p)+'</button>';}).join("")+'</div><div class="mob-detail" id="mobProjDetail"></div></div>';
      mobHtml+=cats.map(function(c,ci){
        return '<details class="mob-cat"'+(ci===0?" open":"")+'><summary><span class="mob-dot" style="background:'+COLORS[ci%COLORS.length]+'"></span>'+esc(c.category)+'</summary><div class="mob-chips">'+
          c.items.map(function(it){return '<button type="button" class="chip mob-tech" data-tech="'+esc(it[0])+'">'+esc(it[0])+'</button>';}).join("")+
          '</div><div class="mob-detail" data-detail="'+ci+'"></div></details>';
      }).join("");
      mob.innerHTML=mobHtml;
      function mobCase(scope){ $$("[data-case]",scope).forEach(function(a){ a.addEventListener("click",function(){ openCaseStudy(a.getAttribute("data-case")); }); }); }
      $$(".mob-tech",mob).forEach(function(b){
        b.addEventListener("click",function(){
          var name=b.getAttribute("data-tech");
          var t=techs.filter(function(x){return x.name===name;})[0];
          $$(".mob-tech",mob).forEach(function(x){x.classList.toggle("mob-on",x===b);});
          $$(".mob-detail",mob).forEach(function(d){d.innerHTML="";});
          var d=mob.querySelector('[data-detail="'+t.ci+'"]');
          d.innerHTML="<h4>"+esc(t.name)+"</h4><p>"+esc(t.desc)+"</p>"+(t.projects.length?t.projects.map(caseBtn).join(""):"<p>No featured project card uses it yet.</p>");
          mobCase(d); selectTech(name);
        });
      });
      $$(".mob-proj",mob).forEach(function(b){
        b.addEventListener("click",function(){
          var p=b.getAttribute("data-proj"); var names=projects[p]||[];
          $$(".mob-proj",mob).forEach(function(x){x.classList.toggle("mob-on",x===b);});
          $$(".mob-tech",mob).forEach(function(x){x.classList.toggle("mob-on",names.indexOf(x.getAttribute("data-tech"))>=0);});
          var cs=PORTFOLIO_DATA.caseStudies[p]||{};
          var d=$("#mobProjDetail");
          d.innerHTML="<h4>"+esc(p)+"</h4>"+(cs.problem?"<p>"+esc(cs.problem)+"</p>":"")+"<p><b>Technologies:</b> "+names.map(esc).join(", ")+"</p>"+caseBtn(p);
          mobCase(d); selectProject(p);
        });
      });
    }
    resetMap();
  }

  /* ---------- Journey timeline ---------- */
  var tlWrap = $("#timeline"), tlDetail = $("#timelineDetail");
  if (tlWrap && tlDetail) {
    PORTFOLIO_DATA.timeline.forEach(function (m, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tl-item";
      b.setAttribute("aria-pressed", i === PORTFOLIO_DATA.timeline.length - 2 ? "true" : "false");
      b.innerHTML = '<span class="when">' + esc(m.when) + "</span><b>" + esc(m.title) + "</b>";
      b.addEventListener("click", function () {
        $$(".tl-item", tlWrap).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        tlDetail.innerHTML = "<b>" + esc(m.when) + " · " + esc(m.title) + "</b><br>" + esc(m.detail);
      });
      tlWrap.appendChild(b);
      if (i === PORTFOLIO_DATA.timeline.length - 2) {
        tlDetail.innerHTML = "<b>" + esc(m.when) + " · " + esc(m.title) + "</b><br>" + esc(m.detail);
      }
    });
  }

  /* ---------- AI portfolio assistant (Groq via /api/chat, scripted fallback) ---------- */
  var assistBtn = $("#assistantBtn"), assistPanel = $("#assistantPanel"),
      assistBody = $("#assistBody"), assistForm = $("#assistForm"), assistInput = $("#assistInput");
  var assistStarted = false;
  function assistMsg(html, who) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = html;
    assistBody.appendChild(d);
    assistBody.scrollTop = assistBody.scrollHeight;
    return d;
  }
  var assistRules = [
    { keys: ["who", "about", "gladwin"], answer: function () {
        return esc(pageText(".hero p.lead")) + ' <a href="#education">More in About</a>.';
      } },
    { keys: ["technolog", "skill", "stack", "language", "tool"], answer: function () {
        return "Main areas: Python, C++, JavaScript/TypeScript, React and Next.js, FastAPI, PostgreSQL and Firebase, AWS and Docker, LLMs with rule checks, and Celonis process mining. <a href=\"#skills\">See skills</a> or the <a href=\"#techstack\">tech stack map</a>.";
      } },
    { keys: ["project", "built", "work", "portfolio"], answer: function () {
        return "Featured: the Incident Triage Agent (agent proposes, checks verify, human decides). Also Sketch-to-Island (draw an island, watch it come alive in 3D, live at sketch-to-island.vercel.app), SkillBridge, the Renault hybrid LLM diagnostics, WoodCorp Celonis process mining, Rooftops Between, and Ameesha Battle. <a href=\"#work\">Browse projects</a> — each card has a case study.";
      } },
    { keys: ["certif", "aws", "sap", "celonis"], answer: function () {
        return $$(".cert li").map(function (li) {
          return li.querySelector("b").textContent.trim() + " (" + li.querySelector("span").textContent.trim() + ")";
        }).join("<br>") + '<br><a href="#achievements">Achievements section</a>.';
      } },
    { keys: ["education", "college", "university", "degree", "cgpa", "study", "srm"], answer: function () {
        return "B.Tech Computer Science and Engineering (Software Engineering) at SRMIST, Kattankulathur, expected 2027, CGPA 9.27/10. Schooling at Rhema International School, Punjab. <a href=\"#education\">Education section</a>.";
      } },
    { keys: ["github", "repo", "code", "source"], answer: function () {
        return 'GitHub is <a href="' + PORTFOLIO_DATA.profile.github + '" target="_blank" rel="noreferrer">github.com/ayerna</a>. Projects are in Selected Work on this page.';
      } },
    { keys: ["contact", "email", "reach", "hire", "phone", "linkedin"], answer: function () {
        var p = PORTFOLIO_DATA.profile;
        return 'Email <a href="mailto:' + p.email + '">' + p.email + '</a>' +
          ', <a href="' + p.linkedin + '" target="_blank" rel="noreferrer">LinkedIn</a>. Status: ' +
          esc(PORTFOLIO_DATA.availability.label) + '. <a href="#contact">Contact section</a>.';
      } },
    { keys: ["resume", "cv", "download"], answer: function () {
        return PORTFOLIO_DATA.resume.available
          ? 'There are six role-specific versions (software, AI/ML, full-stack, cloud, data, SAP). <a href="#" data-assist-resume>Open the resume panel</a> to preview and download.'
          : 'The resume file is not uploaded to this site yet. <a href="#" data-assist-resume>Open the resume panel</a> to request the latest version by email.';
      } },
    { keys: ["achievement", "award", "rank", "flipkart", "jam"], answer: function () {
        return "Rank 1 at the AWS Jam Journey on Cloud Security (Oct 2026), National Semi-Finalist at Flipkart GRiD 8.0, and 98/100 in the SAP S/4HANA ERP course. <a href=\"#achievements\">Details</a>.";
      } },
    { keys: ["available", "internship", "job", "role", "opportunit"], answer: function () {
        return esc(PORTFOLIO_DATA.availability.label) + ", graduating 2027. Best first step: <a href=\"mailto:" + PORTFOLIO_DATA.profile.email + "\">email Gladwin</a>.";
      } },
    { keys: ["hello", "hi", "hey"], answer: function () {
        return "Hello. Ask me about Gladwin's projects, skills, certifications, education, or how to contact him.";
      } }
  ];
  function assistAnswer(q) {
    var lower = q.toLowerCase();
    for (var i = 0; i < assistRules.length; i++) {
      var rule = assistRules[i];
      for (var j = 0; j < rule.keys.length; j++) {
        if (lower.indexOf(rule.keys[j]) > -1) return rule.answer();
      }
    }
    return "I only know what is on this page, and I could not match that question. Try asking about projects, skills, certifications, education, GitHub, resume, or contact. For anything else, email <a href=\"mailto:" +
      PORTFOLIO_DATA.profile.email + "\">" + PORTFOLIO_DATA.profile.email + "</a>.";
  }
  function assistAsk(q) {
    assistMsg(esc(q), "user");
    var typing = assistMsg('<span class="typing" aria-label="Typing"><i></i><i></i><i></i></span>', "bot");
    var finish = function (html) {
      typing.innerHTML = html;
      var r = typing.querySelector("[data-assist-resume]");
      if (r) r.addEventListener("click", function (ev) { ev.preventDefault(); openResume(); });
      assistBody.scrollTop = assistBody.scrollHeight;
    };
    /* AI answer from /api/chat (Groq, grounded profile). Any failure
       falls back to the scripted page answers below. */
    var done = false;
    var fallback = function () { if (!done) { done = true; finish(assistAnswer(q)); } };
    try {
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); fallback(); }, 15000);
      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        if (!res.ok) throw new Error("bad status");
        return res.json();
      }).then(function (data) {
        clearTimeout(timer);
        if (done) return;
        if (data && data.answer) { done = true; finish(esc(data.answer).replace(/\n/g, "<br>")); }
        else fallback();
      }).catch(function () { clearTimeout(timer); fallback(); });
    } catch (e) { fallback(); }
  }
  function toggleAssistant(open) {
    var willOpen = typeof open === "boolean" ? open : !assistPanel.classList.contains("open");
    assistPanel.classList.toggle("open", willOpen);
    assistBtn.setAttribute("aria-expanded", String(willOpen));
    if (willOpen && !assistStarted) {
      assistStarted = true;
      assistMsg("Hi, I am a small AI assistant that answers from Gladwin's portfolio data. Ask me about his projects, skills, certifications, or contact details.", "bot");
    }
    if (willOpen) setTimeout(function () { assistInput.focus(); }, 60);
  }
  if (assistBtn && assistPanel) {
    assistBtn.addEventListener("click", function () { toggleAssistant(); });
    $("#assistClose").addEventListener("click", function () { toggleAssistant(false); assistBtn.focus(); });
    assistForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = assistInput.value.trim();
      if (!q) return;
      assistInput.value = "";
      assistAsk(q);
    });
    $$(".assist-suggest .chip").forEach(function (chip) {
      chip.addEventListener("click", function () { assistAsk(chip.textContent.trim()); });
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && assistPanel.classList.contains("open")) toggleAssistant(false);
    });
  }

  /* ---------- Konami code easter egg ---------- */
  var konami = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  var konamiIdx = 0;
  document.addEventListener("keydown", function (ev) {
    var tag = (ev.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") { konamiIdx = 0; return; }
    var key = ev.key.toLowerCase();
    konamiIdx = key === konami[konamiIdx] ? konamiIdx + 1 : (key === konami[0] ? 1 : 0);
    if (konamiIdx < konami.length) return;
    konamiIdx = 0;
    toast("Konami code accepted. +30 lives, zero auto-approvals.");
    if (reduced) return;
    var colors = ["#ffd60a", "#161616", "#22c55e", "#f7f5ee"];
    for (var i = 0; i < 60; i++) {
      var bit = document.createElement("span");
      bit.className = "konami-bit";
      bit.style.left = Math.random() * 100 + "vw";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = (Math.random() * 0.5) + "s";
      bit.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      document.body.appendChild(bit);
      (function (el) { setTimeout(function () { el.remove(); }, 3200); })(bit);
    }
  });

  /* Small public handle, handy for debugging in the console. */
  window.GladwinPortfolio = { data: PORTFOLIO_DATA, openCaseStudy: openCaseStudy, openResume: openResume, openPalette: openPalette };
})();
