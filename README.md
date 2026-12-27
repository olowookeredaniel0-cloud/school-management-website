# school-management-website

**Westbridge International College**: a multi-page school website built with HTML, CSS and JavaScript as a Git and GitHub group exercise.

## Pages

| Page | File | What it contains |
|---|---|---|
| Home | `index.html` | Hero banner, statistics, about summary, department cards, latest news, admission call to action |
| About Us | `about.html` | History, timeline, vision, mission, values, philosophy, facilities, leadership |
| Courses | `courses.html` | Department-based subject catalogue with search, filters, sorting and detail view |
| Teachers | `teachers.html` | Searchable faculty directory with profile view |
| Contact | `contact.html` | Address, emails, validated contact form, FAQ accordion |
| Admissions | `admissions.html` | Requirements, application steps, validated enquiry form |
| News | `news.html` | Announcements with category filter and key dates |
| Gallery | `gallery.html` | Photo gallery with category filter and lightbox |

## Features

- Responsive navigation (hamburger menu on small screens) and responsive layouts
- Course catalogue generated from a JavaScript data array, with search, department, level, class, type and category filters that work together, sorting, an empty-state message and detail dialogs
- Teacher directory with search, department, qualification and position filters, sorting and profile dialogs
- Contact and admissions forms with client-side validation and clear success and error messages
- FAQ accordion, news section and an image gallery with lightbox
- Dark mode that remembers the visitor's choice, and a back-to-top button
- Accessible markup: skip link, labelled forms, keyboard-friendly dialogs and descriptive alt text

## Project Structure

```
school-management-website/
├── index.html
├── about.html
├── courses.html
├── teachers.html
├── contact.html
├── admissions.html
├── news.html
├── gallery.html
├── css/
│   └── style.css
├── js/
│   ├── main.js        (theme, navigation, accordion, news, gallery)
│   ├── courses.js     (course data, filters, search)
│   ├── teachers.js    (faculty data, filters, search)
│   └── contact.js     (form validation)
├── images/
│   ├── logo.png
│   ├── school-building.jpg
│   ├── classrooms/
│   ├── teachers/
│   ├── students/
│   └── facilities/
└── README.md
```

## Technologies

- HTML5
- CSS3 (variables, Grid, Flexbox, media queries)
- Vanilla JavaScript (no frameworks or build step)

## How to Run

Clone the repository and open `index.html` in a web browser. No installation is needed.

```bash
git clone https://github.com/olowookeredaniel0-cloud/school-management-website.git
cd school-management-website
```

## Images

Gallery and banner photographs live in the `images/` folder. To change a photo, replace the file using the same name, or update the list near the top of the gallery section in `js/main.js`. Teacher photos go in `images/teachers/` using the file names listed in `js/teachers.js`. Until a photo exists, the teacher's initials are shown instead.

## Team

| Member | Responsibility |
|---|---|
| olowookeredaniel0-cloud | Homepage, About Us, Admissions, News, Gallery, shared styles and scripts, README |
| mitchellonwudinjo009-dev | Courses, Teachers and Contact pages and their scripts |

## Git Workflow

- `main` is protected: all changes reach it through pull requests.
- Each major feature was built on its own branch and merged into `main` once complete:
  - `feature/homepage`
  - `feature/about-page`
  - `feature/admissions-page`
  - `feature/news-gallery`
  - `feature/courses-page`
  - `feature/teachers-page`
  - `feature/contact-page`
  - `feature/readme`

## Notes

- This is a school **website**, not a school management system. It presents information to visitors, parents and prospective students. Student records, attendance, results and fee payments are outside its scope.
- Subject groupings and whether a subject is core or elective are sample data and should be checked against the real curriculum before real-world use.
- The contact and admissions forms are front-end demonstrations. They validate input but do not send data to a server.