# Aryan Danish: AI/ML Career Portfolio

One-page responsive portfolio for the Web Technologies individual project.
Career pathway: **Machine Learning Engineer**. Target role: **ML Intern**.
Built with plain HTML, CSS and JavaScript. No frameworks or libraries.

## Run it

Double-click `index.html`.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All the content, one section per module |
| `css/styles.css` | All the styling |
| `js/main.js` | The 5 interactive features |
| `404.html` | "Page not found" page |
| `assets/` | Photo, project diagrams, favicon, resume PDF |

## Add new content

- **Project:** copy one `<article class="card project">` and one `<details class="case">` in `index.html`.
  Give the case study a new `id`, link the card to it, and set `data-category` and `data-tech` for the filters.
- **Skill, roadmap stage or journal entry:** copy an existing one and change the text.

## How the code works

**HTML:** semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`). Case studies use `<details>`,
an HTML element that opens and closes without JavaScript.

**CSS:** all colours are variables in `:root`. Layout uses Grid (cards) and Flexbox (menu, buttons).
Two media queries (1000px and 760px) handle tablet and mobile.

**JavaScript (`main.js`):**

1. **Mobile menu:** the button adds or removes the class `open` on the `nav`.
2. **Scroll:** finds the section at the middle of the screen, highlights its menu link, and shows the back-to-top button after 600px.
3. **Filters:** compares the two dropdowns with each card's `data-category` and `data-tech`, and hides cards that do not match.
4. **Case-study links:** a link such as `#case-daraz` opens that `<details>` box before the browser scrolls to it.
5. **Contact form:** `getError()` returns an error message or `""` for each field. Nothing is sent, and the form says so.

## Deploy on GitHub Pages

Upload these files to a public repository, then open **Settings → Pages → Deploy from a branch → main / (root) → Save**.

## Testing

Checked in Chromium: no horizontal scroll at 360, 768 and 1280 px; filters, empty message and reset; case-study links;
active menu link; back-to-top; mobile menu; form errors and demonstration message; resume download.



## Credits

No external libraries, templates, fonts or icon packs.
