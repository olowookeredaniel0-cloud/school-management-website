/* main.js: shared behaviour for every page
   Theme toggle, mobile navigation, back-to-top, animated statistics,
   FAQ accordion, news and events, gallery and shared helpers. */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- Shared helpers (also used by other scripts) ---------- */
  window.WIC = {
    escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
      });
    },
    initials(name) {
      return name
        .replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, "")
        .split(/\s+/)
        .filter(Boolean)
        .map(function (w) { return w[0]; })
        .slice(0, 2)
        .join("")
        .toUpperCase();
    },
    formatDate(iso) {
      const d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    },
    // Open and close a <dialog>, with a click-outside-to-close behaviour
    setupDialog(dialog) {
      if (!dialog) return;
      $$("[data-close]", dialog).forEach(function (btn) {
        btn.addEventListener("click", function () { dialog.close(); });
      });
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });
    }
  };

  /* If a photograph is missing, swap in a neat placeholder instead of a broken image */
  document.addEventListener("error", function (e) {
    const img = e.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.dataset.initials) {
      const div = document.createElement("div");
      div.className = "avatar" + (img.classList.contains("large") ? " large" : "");
      div.setAttribute("aria-hidden", "true");
      div.textContent = img.dataset.initials;
      img.replaceWith(div);
    } else if (img.dataset.placeholder) {
      const div = document.createElement("div");
      div.className = "img-placeholder";
      div.textContent = img.dataset.placeholder;
      img.replaceWith(div);
    }
  }, true);

  /* ---------- Theme (light / dark) ---------- */
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  function currentTheme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function paintThemeButton() {
    if (!themeBtn) return;
    const dark = currentTheme() === "dark";
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  paintThemeButton();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("wic-theme", next); } catch (err) { /* storage unavailable */ }
      paintThemeButton();
    });
  }

  /* ---------- Responsive navigation ---------- */
  const navToggle = $(".nav-toggle");
  const siteNav = $("#site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("open")) {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ---------- Back to top ---------- */
  const topBtn = $("#back-to-top");
  if (topBtn) {
    window.addEventListener("scroll", function () { topBtn.hidden = window.scrollY < 400; }, { passive: true });
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Animated statistics (home page) ---------- */
  function runCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * p).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counters = $$("[data-count]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------- FAQ accordion ---------- */
  $$(".accordion-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  /* ---------- News and events (data) ---------- */
  const NEWS = [
    { date: "2027-01-12", category: "Academic", title: "Resumption date for second term announced",
      summary: "Students are expected to resume for the second term on this date. Please check the academic calendar for the full term schedule." },
    { date: "2027-01-15", category: "Sports", title: "Registration opens for inter-house sports",
      summary: "Students can now register for athletics, football, basketball and other inter-house competitions through their house masters." },
    { date: "2027-01-20", category: "Events", title: "Senior secondary science exhibition announced",
      summary: "SS1 to SS3 students will present practical projects and experiments from Biology, Chemistry, Physics and Agricultural Science." },
    { date: "2027-02-05", category: "Academic", title: "Mid-term assessment timetable released",
      summary: "The timetable for mid-term assessments is now available. Students should confirm the dates for each subject with their class teachers." },
    { date: "2027-02-18", category: "Events", title: "Westbridge Annual Cultural Day announced",
      summary: "A day of music, drama, visual arts and cultural showcases celebrating the diversity of our school community." }
  ];

  function newsItemHtml(n, withSummary) {
    const e = window.WIC.escapeHtml;
    return '<li class="news-item">' +
      '<div class="news-date">' + e(window.WIC.formatDate(n.date)) + "</div>" +
      '<div class="news-body"><span class="badge">' + e(n.category) + "</span>" +
      "<h3>" + e(n.title) + "</h3>" +
      (withSummary ? "<p>" + e(n.summary) + "</p>" : "") + "</div></li>";
  }

  const homeNews = $("#home-news");
  if (homeNews) {
    homeNews.innerHTML = NEWS.map(function (n) { return newsItemHtml(n, false); }).join("");
  }

  const newsList = $("#news-list");
  if (newsList) {
    const filterBar = $("#news-filters");
    const categories = ["All"].concat(Array.from(new Set(NEWS.map(function (n) { return n.category; }))));
    let active = "All";

    function renderNews() {
      const items = NEWS.filter(function (n) { return active === "All" || n.category === active; });
      newsList.innerHTML = items.length
        ? items.map(function (n) { return newsItemHtml(n, true); }).join("")
        : '<li class="empty-state">No announcements in this category.</li>';
    }
    filterBar.innerHTML = categories.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + window.WIC.escapeHtml(c) + '" aria-pressed="' + (c === "All") + '">' + window.WIC.escapeHtml(c) + "</button>";
    }).join("");
    filterBar.addEventListener("click", function (e) {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      active = btn.dataset.cat;
      $$(".chip", filterBar).forEach(function (c) { c.setAttribute("aria-pressed", String(c === btn)); });
      renderNews();
    });
    renderNews();

    const keyDates = $("#key-dates");
    if (keyDates) {
      keyDates.innerHTML = NEWS.map(function (n) {
        return "<li><strong>" + window.WIC.escapeHtml(window.WIC.formatDate(n.date)) + "</strong>" + window.WIC.escapeHtml(n.title) + "</li>";
      }).join("");
    }
  }

  /* ---------- Gallery (data, filter and lightbox) ---------- */
  const GALLERY = [
    { src: "images/facilities/science-laboratory.jpg", caption: "Science laboratory", alt: "Students at work in the science laboratory", category: "Facilities" },
    { src: "images/facilities/computer-laboratory.jpg", caption: "Computer laboratory", alt: "Computer laboratory with student workstations", category: "Facilities" },
    { src: "images/facilities/library.jpg", caption: "School library", alt: "Library shelves and reading area", category: "Facilities" },
    { src: "images/facilities/sports-complex.jpg", caption: "Sports complex", alt: "Sports complex and playing field", category: "Facilities" },
    { src: "images/facilities/auditorium.jpg", caption: "School auditorium", alt: "School auditorium prepared for an assembly", category: "Facilities" },
    { src: "images/classrooms/classroom.jpg", caption: "A Westbridge classroom", alt: "A bright classroom with desks and a whiteboard", category: "Classrooms" },
    { src: "images/students/assembly.jpg", caption: "Morning assembly", alt: "Students gathered for morning assembly", category: "Student Life" },
    { src: "images/students/science-exhibition.jpg", caption: "Science exhibition", alt: "Students presenting projects at the science exhibition", category: "Student Life" }
  ];

  const galleryGrid = $("#gallery-grid");
  if (galleryGrid) {
    const e = window.WIC.escapeHtml;
    const filterBar = $("#gallery-filters");
    const box = $("#lightbox");
    const boxImg = $("#lightbox-img");
    const boxCap = $("#lightbox-caption");
    let active = "All";
    let visible = GALLERY.slice();
    let current = 0;

    function renderGallery() {
      visible = GALLERY.filter(function (g) { return active === "All" || g.category === active; });
      galleryGrid.innerHTML = visible.map(function (g, i) {
        return '<button type="button" class="gallery-item" data-index="' + i + '" aria-label="View larger: ' + e(g.caption) + '">' +
          '<img src="' + e(g.src) + '" alt="' + e(g.alt) + '" loading="lazy" data-placeholder="' + e(g.caption) + '">' +
          '<span class="cap">' + e(g.caption) + "</span></button>";
      }).join("");
    }

    const cats = ["All"].concat(Array.from(new Set(GALLERY.map(function (g) { return g.category; }))));
    filterBar.innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + e(c) + '" aria-pressed="' + (c === "All") + '">' + e(c) + "</button>";
    }).join("");
    filterBar.addEventListener("click", function (ev) {
      const btn = ev.target.closest(".chip");
      if (!btn) return;
      active = btn.dataset.cat;
      $$(".chip", filterBar).forEach(function (c) { c.setAttribute("aria-pressed", String(c === btn)); });
      renderGallery();
    });

    function show(i) {
      current = (i + visible.length) % visible.length;
      const g = visible[current];
      boxImg.src = g.src;
      boxImg.alt = g.alt;
      boxCap.textContent = g.caption;
    }
    galleryGrid.addEventListener("click", function (ev) {
      const item = ev.target.closest(".gallery-item");
      if (!item || !box || typeof box.showModal !== "function") return;
      show(Number(item.dataset.index));
      box.showModal();
    });
    if (box) {
      window.WIC.setupDialog(box);
      $(".lb-prev", box).addEventListener("click", function () { show(current - 1); });
      $(".lb-next", box).addEventListener("click", function () { show(current + 1); });
      box.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowLeft") show(current - 1);
        if (ev.key === "ArrowRight") show(current + 1);
      });
    }
    renderGallery();
  }
})();