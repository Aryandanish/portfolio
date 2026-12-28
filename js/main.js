/* main.js: the 5 interactive features of the portfolio */

// Shortcut: get one element by its id
const byId = (id) => document.getElementById(id);

/* ---------- 1. MOBILE MENU ---------- */
const menuBtn = byId("menu-btn");
const nav = byId("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false)); // close after choosing a link

/* ---------- 2. ACTIVE SECTION + BACK-TO-TOP BUTTON ---------- */
const sections = document.querySelectorAll("main > [id]");
const navLinks = document.querySelectorAll("#nav a");

function onScroll() {
  // The current section is the last one whose top has passed the middle of the screen
  let current = "";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight / 2) current = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle("active", link.hash === "#" + current));

  byId("back-to-top").classList.toggle("show", window.scrollY > 600);
}
window.addEventListener("scroll", onScroll);
onScroll();

/* ---------- 3. PROJECT FILTERS ---------- */
const category = byId("category");
const tech = byId("tech");
const projects = document.querySelectorAll(".project");

function filterProjects() {
  let visible = 0;
  projects.forEach((card) => {
    const show = (category.value === "All" || category.value === card.dataset.category)
              && (tech.value === "Any" || tech.value === card.dataset.tech);
    card.hidden = !show;
    if (show) visible++;
  });
  byId("filter-status").textContent = visible
    ? `Showing ${visible} of ${projects.length} projects.`
    : "No projects match these filters. Reset filters to see all projects.";
}
category.addEventListener("change", filterProjects);
tech.addEventListener("change", filterProjects);
byId("reset").addEventListener("click", () => {
  category.value = "All";
  tech.value = "Any";
  filterProjects();
});

/* ---------- 4. CASE STUDIES ---------- */
// A link like #case-daraz opens that <details> box; the browser then scrolls to it
document.querySelectorAll('a[href^="#case-"]').forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(link.hash).open = true;
  });
});

/* ---------- 5. CONTACT FORM (demonstration only) ---------- */
const form = byId("contact-form");
const result = byId("form-result");

// Returns an error message, or "" if the field is fine
function getError(field) {
  const value = field.value.trim();
  if (field.id === "name" && !value) return "Please enter your name.";
  if (field.id === "email" && !value) return "Please enter your email address.";
  if (field.id === "email" && !/^\S+@\S+\.\S{2,}$/.test(value)) return "Please enter a valid email, for example name@example.com.";
  if (field.id === "subject" && !value) return "Please enter a subject.";
  if (field.id === "message" && !value) return "Please write a message.";
  if (field.id === "message" && value.length < 10) return "Your message is a little short. Please write at least 10 characters.";
  return "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading; nothing is sent
  let errors = 0;

  form.querySelectorAll("input, textarea").forEach((field) => {
    const message = getError(field);
    byId(field.id + "-error").textContent = message;
    field.setAttribute("aria-invalid", message !== "");
    if (message) errors++;
  });

  if (errors) {
    result.textContent = `Please fix ${errors} ${errors === 1 ? "field" : "fields"} marked above.`;
    form.querySelector('[aria-invalid="true"]').focus();
  } else {
    result.innerHTML = `This is a demonstration form. Your message was not sent and nothing was stored.
      Please email me directly at <a href="mailto:danisharyan583@gmail.com">danisharyan583@gmail.com</a>`;
  }
});
