/* courses.js: course catalogue data, filters, search, sorting and detail view.
   Course records are stored as data and rendered into cards, so adding a subject
   means adding one record to the array below. (Fictional sample data.) */
(function () {
  "use strict";

  const esc = window.WIC.escapeHtml;
  const $ = function (id) { return document.getElementById(id); };

  const DEPARTMENTS = [
    { name: "Sciences", intro: "Provides a foundation in scientific principles, experimentation and analytical thinking. Students explore the natural world through theoretical lessons, practical experiments and research-based activities." },
    { name: "Mathematics", intro: "Develops numerical reasoning, logical thinking and problem-solving abilities." },
    { name: "Humanities", intro: "Explores human society, history, geography, governance and civic responsibility." },
    { name: "Business Studies", intro: "Introduces students to economic systems, financial principles, business operations and entrepreneurship." },
    { name: "Languages", intro: "Develops communication, literacy, interpretation and critical reading skills." },
    { name: "Technology and Computer Science", intro: "Introduces students to computing, digital literacy and technological applications." },
    { name: "Creative and Performing Arts", intro: "Encourages artistic expression, imagination and cultural appreciation." },
    { name: "Physical and Health Education", intro: "Promotes physical fitness, teamwork, healthy lifestyles and sporting development." }
  ];

  const SS = ["SS1", "SS2", "SS3"];
  const JSS = ["JSS1", "JSS2", "JSS3"];
  const ALL = JSS.concat(SS);

  // code, name, departments (first = main department), classes, category, type, description, instructor, extra
  function course(code, name, departments, classes, category, type, description, instructor, extra) {
    return Object.assign({ code, name, departments, classes, category, type, description, instructor: instructor || "" }, extra || {});
  }

  const COURSES = [
    // Sciences
    course("SCI101", "Biology", ["Sciences"], SS, "Science", "Elective",
      "The study of living organisms, their structures, functions, interactions and relationships with the environment. Students explore cell biology, genetics, ecology, evolution, reproduction and human physiology.",
      "Dr. David Okoro", {
        objectives: [
          "Understand the characteristics of living organisms.",
          "Explain the structure and functions of cells.",
          "Understand basic principles of genetics.",
          "Examine ecological relationships.",
          "Develop practical scientific investigation skills."
        ]
      }),
    course("SCI102", "Chemistry", ["Sciences"], SS, "Science", "Elective",
      "The study of matter, its properties, reactions and applications, with regular laboratory experimentation.", "Mrs. Patricia Eze"),
    course("SCI103", "Physics", ["Sciences"], SS, "Science", "Elective",
      "The study of motion, energy, electricity and the physical laws that govern the universe, with practical demonstrations.", "Mr. Michael Adekunle"),
    course("SCI104", "Agricultural Science", ["Sciences"], ALL, "Science", "Elective",
      "An introduction to crop and animal production, soil science and agricultural practices."),
    // Mathematics
    course("MAT101", "General Mathematics", ["Mathematics"], ALL, "General", "Core",
      "Number work, algebra, geometry, statistics and problem solving that form the foundation of numerical reasoning.", "Mr. Samuel Ibrahim"),
    course("MAT201", "Further Mathematics", ["Mathematics", "Sciences"], SS, "Science", "Elective",
      "Advanced topics in algebra, calculus and structured analytical problem solving for able mathematics students.", "Mrs. Helen Nwachukwu"),
    // Humanities
    course("ART101", "Government", ["Humanities"], SS, "Arts", "Elective",
      "The study of political institutions, civic structures and systems of governance.", "Mrs. Fatima Bello"),
    course("ART102", "History", ["Humanities"], ALL, "Arts", "Elective",
      "An examination of historical events, societies and the development of African and world institutions.", "Mr. Joseph Adebayo"),
    course("ART103", "Geography", ["Humanities"], SS, "Arts", "Elective",
      "The study of physical landscapes, climate, population, resources and the relationship between people and their environment."),
    course("GEN101", "Civic Education", ["Humanities"], ALL, "General", "Core",
      "Develops responsible citizenship, civic values, rights and duties, and participation in community life."),
    // Business Studies
    course("BUS101", "Economics", ["Business Studies"], SS, "Commercial", "Elective",
      "The study of economic systems and resource allocation, and the relationship between individuals, businesses and the wider economy.", "Mr. Peter Williams"),
    course("BUS102", "Commerce", ["Business Studies"], SS, "Commercial", "Elective",
      "An introduction to trade, banking, insurance, transport and the distribution of goods and services."),
    course("BUS103", "Financial Accounting", ["Business Studies"], SS, "Commercial", "Elective",
      "Introduces accounting principles, record keeping and financial literacy.", "Mrs. Grace Nwosu"),
    course("BUS104", "Marketing", ["Business Studies"], SS, "Commercial", "Elective",
      "How products and services are promoted, priced and delivered to customers."),
    course("BUS105", "Business Studies", ["Business Studies"], JSS, "Commercial", "Core",
      "Introduces business operations, office practice, entrepreneurship and basic book keeping."),
    // Languages
    course("LAN101", "English Language", ["Languages"], ALL, "General", "Core",
      "Develops communication, comprehension, grammar, essay writing and critical reading skills.", "Mrs. Esther Williams"),
    course("LAN102", "Literature in English", ["Languages"], SS, "Arts", "Elective",
      "Study of prose, poetry and drama, with an emphasis on interpretation and critical appreciation."),
    course("LAN103", "French", ["Languages"], ALL, "General", "Elective",
      "Builds listening, speaking, reading and writing skills in French."),
    course("LAN104", "Nigerian Languages", ["Languages"], ALL, "General", "Core",
      "Study of a Nigerian language and its culture, oral traditions, grammar and literature."),
    // Technology and Computer Science
    course("TEC101", "Computer Studies", ["Technology and Computer Science"], ALL, "General", "Core",
      "Computing concepts, digital literacy and practical applications of information technology.", "Mr. Daniel Adebayo"),
    course("TEC102", "Data Processing", ["Technology and Computer Science"], SS, "Commercial", "Elective",
      "Collecting, organising and processing data using spreadsheets, databases and office software."),
    course("TEC103", "Basic Technology", ["Technology and Computer Science"], JSS, "General", "Core",
      "Introduces tools, materials, technical drawing and simple technological design."),
    // Creative and Performing Arts
    course("CPA101", "Visual Arts", ["Creative and Performing Arts"], SS, "Arts", "Elective",
      "Painting, drawing and design, developing understanding of visual arts and creative techniques.", "Mrs. Rebecca James"),
    course("CPA102", "Music", ["Creative and Performing Arts"], ALL, "Arts", "Elective",
      "Music theory, singing and instrumental performance."),
    course("CPA103", "Cultural and Creative Arts", ["Creative and Performing Arts"], JSS, "Arts", "Core",
      "A broad introduction to art, craft, music and cultural expression."),
    course("CPA104", "Drama", ["Creative and Performing Arts"], SS, "Arts", "Elective",
      "Acting, script work and stage production, building confidence and teamwork."),
    // Physical and Health Education
    course("PHE101", "Physical and Health Education", ["Physical and Health Education"], ALL, "General", "Core",
      "Promotes physical activity, teamwork, sports participation and healthy lifestyles.", "Mr. Emmanuel Joseph"),
    course("PHE102", "Sports Studies", ["Physical and Health Education"], SS, "General", "Elective",
      "The theory and practice of sports development, coaching and physical fitness.", "Mr. Emmanuel Joseph")
  ];

  /* ---------- helpers ---------- */
  function levelLabel(c) {
    const j = c.classes.some(function (x) { return x.indexOf("JSS") === 0; });
    const s = c.classes.some(function (x) { return x.indexOf("SS") === 0; });
    if (j && s) return "Junior and Senior Secondary";
    return j ? "Junior Secondary" : "Senior Secondary";
  }
  function classRange(c) {
    return c.classes[0] + (c.classes.length > 1 ? " to " + c.classes[c.classes.length - 1] : "");
  }
  function duration(c) {
    const n = c.classes.length;
    return n + " academic year" + (n > 1 ? "s" : "");
  }

  /* ---------- elements ---------- */
  const el = {
    search: $("course-search"), dept: $("filter-dept"), level: $("filter-level"),
    cls: $("filter-class"), type: $("filter-type"), category: $("filter-category"),
    sort: $("sort-by"), reset: $("reset-filters"), count: $("result-count"),
    results: $("course-results"), empty: $("empty-state"), modal: $("course-modal"),
    modalBody: $("course-modal-body")
  };
  if (!el.results) return;

  DEPARTMENTS.forEach(function (d) {
    const o = document.createElement("option");
    o.value = d.name; o.textContent = d.name;
    el.dept.appendChild(o);
  });

  /* ---------- filtering ---------- */
  function getFiltered() {
    const q = el.search.value.trim().toLowerCase();
    return COURSES.filter(function (c) {
      if (q && c.name.toLowerCase().indexOf(q) === -1 && c.code.toLowerCase().indexOf(q) === -1) return false;
      if (el.dept.value && c.departments.indexOf(el.dept.value) === -1) return false;
      if (el.level.value === "Junior Secondary" && !c.classes.some(function (x) { return x.indexOf("JSS") === 0; })) return false;
      if (el.level.value === "Senior Secondary" && !c.classes.some(function (x) { return x.indexOf("SS") === 0 && x.indexOf("JSS") !== 0; })) return false;
      if (el.cls.value && c.classes.indexOf(el.cls.value) === -1) return false;
      if (el.type.value && c.type !== el.type.value) return false;
      if (el.category.value && c.category !== el.category.value) return false;
      return true;
    });
  }

  function sortCourses(list) {
    const copy = list.slice();
    const by = el.sort.value;
    if (by === "name-asc") copy.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (by === "name-desc") copy.sort(function (a, b) { return b.name.localeCompare(a.name); });
    else if (by === "code") copy.sort(function (a, b) { return a.code.localeCompare(b.code); });
    return copy;
  }

  /* ---------- rendering ---------- */
  function cardHtml(c) {
    return '<article class="card course-card">' +
      '<div class="meta"><span class="tag code">' + esc(c.code) + "</span>" +
      '<span class="tag ' + c.type.toLowerCase() + '">' + esc(c.type) + "</span>" +
      '<span class="tag">' + esc(c.category) + "</span></div>" +
      "<h4>" + esc(c.name) + "</h4>" +
      '<p class="classes">' + esc(levelLabel(c)) + " &middot; " + esc(classRange(c)) + "</p>" +
      "<p>" + esc(c.description.length > 130 ? c.description.slice(0, 127).replace(/\s+\S*$/, "") + "..." : c.description) + "</p>" +
      '<button type="button" class="btn-details" data-code="' + esc(c.code) + '">View details &rarr;</button>' +
      "</article>";
  }

  function render() {
    const filtered = getFiltered();
    const sorted = sortCourses(filtered);
    el.count.textContent = "Showing " + filtered.length + " of " + COURSES.length + " subjects";
    el.empty.hidden = filtered.length !== 0;

    if (!filtered.length) { el.results.innerHTML = ""; return; }

    if (el.sort.value === "department") {
      const groups = DEPARTMENTS.filter(function (d) { return !el.dept.value || d.name === el.dept.value; });
      el.results.innerHTML = groups.map(function (d) {
        const inGroup = filtered.filter(function (c) { return c.departments.indexOf(d.name) !== -1; });
        if (!inGroup.length) return "";
        return '<section class="dept-group" aria-label="' + esc(d.name) + '">' +
          "<h3>" + esc(d.name) + " <small>" + inGroup.length + " course" + (inGroup.length > 1 ? "s" : "") + "</small></h3>" +
          '<p class="dept-intro">' + esc(d.intro) + "</p>" +
          '<div class="grid grid-3">' + inGroup.map(cardHtml).join("") + "</div></section>";
      }).join("");
    } else {
      el.results.innerHTML = '<div class="grid grid-3">' + sorted.map(cardHtml).join("") + "</div>";
    }
  }

  /* ---------- detail dialog ---------- */
  function openDetails(code) {
    const c = COURSES.find(function (x) { return x.code === code; });
    if (!c || !el.modal || typeof el.modal.showModal !== "function") return;
    let html = '<h2 id="course-modal-title">' + esc(c.name) + "</h2>" +
      '<p class="classes">' + esc(c.departments.join(" / ")) + "</p>" +
      "<p>" + esc(c.description) + "</p>" +
      '<dl class="detail-list">' +
      "<dt>Course code</dt><dd>" + esc(c.code) + "</dd>" +
      "<dt>Department</dt><dd>" + esc(c.departments.join(", ")) + "</dd>" +
      "<dt>Academic level</dt><dd>" + esc(levelLabel(c)) + "</dd>" +
      "<dt>Available classes</dt><dd>" + esc(c.classes.join(", ")) + "</dd>" +
      "<dt>Course duration</dt><dd>" + esc(duration(c)) + "</dd>" +
      "<dt>Course type</dt><dd>" + esc(c.type) + " (depending on level and combination)</dd>" +
      "<dt>Category</dt><dd>" + esc(c.category) + "</dd>" +
      (c.instructor ? "<dt>Instructor</dt><dd>" + esc(c.instructor) + "</dd>" : "") +
      "</dl>";
    if (c.objectives) {
      html += "<h3>Learning objectives</h3><ul>" + c.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>";
    }
    el.modalBody.innerHTML = html;
    el.modal.showModal();
  }

  /* ---------- events ---------- */
  [el.dept, el.level, el.cls, el.type, el.category, el.sort].forEach(function (s) { s.addEventListener("change", render); });
  el.search.addEventListener("input", render);
  el.reset.addEventListener("click", function () {
    el.search.value = "";
    [el.dept, el.level, el.cls, el.type, el.category].forEach(function (s) { s.value = ""; });
    el.sort.value = "department";
    render();
    el.search.focus();
  });
  el.results.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn-details");
    if (btn) openDetails(btn.dataset.code);
  });
  window.WIC.setupDialog(el.modal);

  // Preselect a department from the link on the home page (courses.html?dept=Sciences)
  const params = new URLSearchParams(window.location.search);
  const deptParam = params.get("dept");
  if (deptParam && DEPARTMENTS.some(function (d) { return d.name === deptParam; })) el.dept.value = deptParam;
  if (params.get("q")) el.search.value = params.get("q");

  render();
})();