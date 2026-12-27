/* teachers.js: faculty directory data, search, filters, sorting and profile view.
   All names and qualifications are fictional sample content. */
(function () {
  "use strict";

  const esc = window.WIC.escapeHtml;
  const $ = function (id) { return document.getElementById(id); };

  // name, position, department, qualifications, experience (years), specialisation, subjects taught, biography, image
  function teacher(name, position, department, qualifications, experience, specialisation, teaches, bio, image) {
    return { name, position, department, qualifications, experience, specialisation, teaches, bio, image };
  }

  const TEACHERS = [
    teacher("Dr. David Okoro", "Head of Science Department", "Sciences",
      ["PhD in Biological Sciences", "M.Sc. Biology", "B.Sc. Education Biology"], 18, "Genetics and Molecular Biology", "Biology",
      "An experienced science educator with a background in biological research and secondary education. He leads the Science Department and oversees practical science programmes, laboratory activities and curriculum development.",
      "images/teachers/okoro.jpg"),
    teacher("Mrs. Patricia Eze", "Senior Chemistry Teacher", "Sciences",
      ["M.Sc. Industrial Chemistry", "B.Sc. Chemistry"], 12, "Organic Chemistry", "Chemistry",
      "Specialises in chemistry education, laboratory experimentation and practical applications of chemical principles.",
      "images/teachers/eze.jpg"),
    teacher("Mr. Michael Adekunle", "Physics Teacher", "Sciences",
      ["M.Ed. Science Education", "B.Sc. Physics"], 9, "Mechanics and Electricity", "Physics",
      "Teaches Physics with an emphasis on practical demonstrations, mathematical applications and real-world scientific problem-solving.",
      "images/teachers/adekunle.jpg"),
    teacher("Mr. Samuel Ibrahim", "Head of Mathematics Department", "Mathematics",
      ["M.Sc. Applied Mathematics", "B.Sc. Mathematics"], 15, "Applied Mathematics and Statistics", "General Mathematics",
      "Leads mathematics instruction and supports the development of students' numerical reasoning and problem-solving skills.",
      "images/teachers/ibrahim.jpg"),
    teacher("Mrs. Helen Nwachukwu", "Further Mathematics Teacher", "Mathematics",
      ["M.Sc. Mathematics Education", "B.Sc. Mathematics"], 11, "Algebra and Calculus", "Further Mathematics",
      "Teaches advanced mathematical concepts and encourages structured, analytical approaches to problem-solving.",
      "images/teachers/nwachukwu.jpg"),
    teacher("Mr. Joseph Adebayo", "Head of Humanities", "Humanities",
      ["M.A. History", "B.Ed. History"], 16, "African History", "History",
      "Supports students in examining historical events, societies and the development of African institutions.",
      "images/teachers/joseph-adebayo.jpg"),
    teacher("Mrs. Fatima Bello", "Government Teacher", "Humanities",
      ["M.Sc. Political Science", "B.Sc. Political Science"], 10, "Political Systems and Governance", "Government",
      "Teaches political institutions, civic structures and systems of governance.",
      "images/teachers/bello.jpg"),
    teacher("Mrs. Grace Nwosu", "Head of Business Studies", "Business Studies",
      ["M.Sc. Accounting", "B.Sc. Accounting"], 14, "Financial Accounting", "Financial Accounting",
      "Oversees business-related subjects and introduces students to accounting principles and financial literacy.",
      "images/teachers/nwosu.jpg"),
    teacher("Mr. Peter Williams", "Economics Teacher", "Business Studies",
      ["M.Sc. Economics", "B.Sc. Economics"], 8, "Microeconomics and Development Economics", "Economics",
      "Explains economic concepts, resource allocation and the relationship between individuals, businesses and the wider economy.",
      "images/teachers/peter-williams.jpg"),
    teacher("Mrs. Esther Williams", "Head of Languages", "Languages",
      ["M.A. English Language", "B.Ed. English"], 13, "Linguistics and Communication", "English Language",
      "Promotes effective communication, literacy, critical reading and language development.",
      "images/teachers/esther-williams.jpg"),
    teacher("Mr. Daniel Adebayo", "Head of Technology and Computer Science", "Technology and Computer Science",
      ["M.Sc. Computer Science", "B.Sc. Computer Science"], 10, "Software Development and Information Technology", "Computer Studies",
      "Guides students through computing concepts, digital literacy and practical applications of information technology.",
      "images/teachers/daniel-adebayo.jpg"),
    teacher("Mrs. Rebecca James", "Creative Arts Teacher", "Creative and Performing Arts",
      ["M.A. Fine Arts", "B.A. Visual Arts"], 9, "Painting and Art Education", "Visual Arts",
      "Encourages artistic expression and develops students' understanding of visual arts and creative techniques.",
      "images/teachers/james.jpg"),
    teacher("Mr. Emmanuel Joseph", "Head of Physical Education", "Physical and Health Education",
      ["M.Sc. Sports Science", "B.Sc. Physical and Health Education"], 12, "Sports Development and Physical Fitness", "Physical and Health Education, Sports Studies",
      "Promotes physical activity, teamwork, sports participation and healthy lifestyles.",
      "images/teachers/emmanuel-joseph.jpg")
  ];

  const DEPARTMENT_ORDER = [
    "Sciences", "Mathematics", "Humanities", "Business Studies", "Languages",
    "Technology and Computer Science", "Creative and Performing Arts", "Physical and Health Education"
  ];

  function qualLevel(t) { return t.qualifications.some(function (q) { return q.indexOf("PhD") === 0; }) ? "PhD" : "Master\u2019s degree"; }
  function positionType(t) { return t.position.indexOf("Head") === 0 ? "Head of Department" : "Subject Teacher"; }

  const el = {
    search: $("teacher-search"), dept: $("t-dept"), qual: $("t-qual"), pos: $("t-position"),
    sort: $("t-sort"), reset: $("t-reset"), count: $("teacher-count"), results: $("teacher-results"),
    empty: $("teacher-empty"), modal: $("teacher-modal"), modalBody: $("teacher-modal-body")
  };
  if (!el.results) return;

  DEPARTMENT_ORDER.forEach(function (d) {
    const o = document.createElement("option");
    o.value = d; o.textContent = d;
    el.dept.appendChild(o);
  });

  function photo(t, large) {
    return '<img class="avatar-img' + (large ? " large" : "") + '" src="' + esc(t.image) + '" alt="Photograph of ' + esc(t.name) +
      '" loading="lazy" data-initials="' + esc(window.WIC.initials(t.name)) + '">';
  }

  function getFiltered() {
    const q = el.search.value.trim().toLowerCase();
    return TEACHERS.filter(function (t) {
      if (q) {
        const hay = (t.name + " " + t.department + " " + t.position + " " + t.specialisation).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (el.dept.value && t.department !== el.dept.value) return false;
      if (el.qual.value && qualLevel(t) !== el.qual.value) return false;
      if (el.pos.value && positionType(t) !== el.pos.value) return false;
      return true;
    });
  }

  function sortList(list) {
    const by = el.sort.value;
    const surname = function (t) { return t.name.replace(/^(Dr|Mr|Mrs)\.\s+/, ""); };
    const copy = list.slice();
    if (by === "name-desc") copy.sort(function (a, b) { return surname(b).localeCompare(surname(a)); });
    else if (by === "experience") copy.sort(function (a, b) { return b.experience - a.experience; });
    else if (by === "department") copy.sort(function (a, b) {
      return DEPARTMENT_ORDER.indexOf(a.department) - DEPARTMENT_ORDER.indexOf(b.department) || surname(a).localeCompare(surname(b));
    });
    else copy.sort(function (a, b) { return surname(a).localeCompare(surname(b)); });
    return copy;
  }

  function cardHtml(t, i) {
    return '<article class="card teacher-card">' + photo(t, false) +
      "<h3>" + esc(t.name) + "</h3>" +
      '<p class="position">' + esc(t.position) + "</p>" +
      '<p class="dept">' + esc(t.department) + " Department</p>" +
      '<dl class="facts">' +
      "<div><dt>Qualification</dt><dd>" + esc(t.qualifications[0]) + "</dd></div>" +
      "<div><dt>Experience</dt><dd>" + t.experience + " years</dd></div>" +
      "<div><dt>Specialisation</dt><dd>" + esc(t.specialisation) + "</dd></div></dl>" +
      '<button type="button" class="btn-details btn btn-outline" data-name="' + esc(t.name) + '">View profile</button>' +
      "</article>";
  }

  function render() {
    const list = sortList(getFiltered());
    el.count.textContent = "Showing " + list.length + " of " + TEACHERS.length + " staff members";
    el.empty.hidden = list.length !== 0;
    el.results.innerHTML = list.map(cardHtml).join("");
  }

  function openProfile(name) {
    const t = TEACHERS.find(function (x) { return x.name === name; });
    if (!t || !el.modal || typeof el.modal.showModal !== "function") return;
    el.modalBody.innerHTML =
      '<div class="modal-head">' + photo(t, true) +
      "<div><h2>" + esc(t.name) + "</h2><p class=\"position\"><strong>" + esc(t.position) + "</strong><br>" + esc(t.department) + " Department</p></div></div>" +
      "<p>" + esc(t.bio) + "</p>" +
      '<dl class="detail-list">' +
      "<dt>Qualifications</dt><dd>" + t.qualifications.map(esc).join("<br>") + "</dd>" +
      "<dt>Experience</dt><dd>" + t.experience + " years</dd>" +
      "<dt>Specialisation</dt><dd>" + esc(t.specialisation) + "</dd>" +
      "<dt>Teaches</dt><dd>" + esc(t.teaches) + "</dd>" +
      "<dt>Contact</dt><dd>Through the school administration (admin@westbridgecollege.edu.ng) to arrange a meeting.</dd></dl>" 
    el.modal.showModal();
  }

  [el.dept, el.qual, el.pos, el.sort].forEach(function (s) { s.addEventListener("change", render); });
  el.search.addEventListener("input", render);
  el.reset.addEventListener("click", function () {
    el.search.value = "";
    [el.dept, el.qual, el.pos].forEach(function (s) { s.value = ""; });
    el.sort.value = "name-asc";
    render();
    el.search.focus();
  });
  el.results.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn-details");
    if (btn) openProfile(btn.dataset.name);
  });
  window.WIC.setupDialog(el.modal);

  render();
})();