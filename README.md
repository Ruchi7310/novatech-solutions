<<<<<<< HEAD
# NovaTech Solutions

A responsive, four-page corporate website for a fictional IT company, built with HTML5, CSS3 and vanilla JavaScript. No frameworks, libraries or build step.

> NovaTech Solutions is not a real company. Its people, clients, testimonials, case study results and statistics are invented for this portfolio project.

## Features

- Home, About, Services and Contact pages with a shared design system
- Mobile menu (Escape and outside click close it)
- Active navigation highlighting and smooth scrolling that also moves keyboard focus
- FAQ accordion, testimonial slider (buttons, arrow keys, swipe), case study disclosures
- Animated counters and scroll reveals, both disabled when the visitor prefers reduced motion
- Contact form validation with inline errors and a success message
- Scroll-to-top button, skip link and visible focus states
- SVG icons and illustrations (team portraits are drawn, not photographs)

**The contact form is front-end only. It does not send or store anything.**

## Technologies

HTML5, CSS3 (custom properties, Grid, Flexbox, media queries), JavaScript (ES6+, IntersectionObserver). The Manrope font loads from Google Fonts, with system fonts as a fallback.

## Project structure

```
novatech-solutions/
├── index.html
├── about.html
├── services.html
├── contact.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/     hero diagram, project art, team portraits
│   └── icons/      logo and service icons
└── README.md
```

## Run locally

1. Unzip the project.
2. Either double-click `index.html`, or start a local server (closer to real hosting):

```bash
cd novatech-solutions
python -m http.server 8000     # use python3 on macOS or Linux
```

Then open http://localhost:8000. The VS Code "Live Server" extension also works.

## Deploy to GitHub Pages

1. Create a new public repository on GitHub named `novatech-solutions`, without a README.
2. From inside the project folder:

```bash
git init
git add .
git commit -m "Add NovaTech Solutions website"
git branch -M main
git remote add origin https://github.com/Ruchi7310/novatech-solutions.git
git push -u origin main
```

3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
5. After a minute or two the site is at `https://ruchi7310.github.io/novatech-solutions/`.

All paths are relative, so the site works from that sub-folder. File names are case-sensitive on GitHub Pages.

## Customising

- Colours, spacing and type: the `:root` block at the top of `css/style.css`.
- The header and footer are repeated in each HTML file because there is no build step. Change all four together.
- The social links point to each platform's home page. Replace them with real profile URLs.

## Technical concepts for interviews

| Concept | Where | How to explain it |
|---|---|---|
| Semantic HTML | All pages | `header`, `nav`, `main`, `section`, `article`, `figure` and `footer` give structure to screen readers and search engines. |
| Design tokens | `:root` | One custom property changes a value everywhere. |
| Grid vs Flexbox | Cards, navigation | Grid for rows and columns, Flexbox for one direction. |
| Responsive design | Media queries, `clamp()` | Layout changes at 62, 48 and 36rem; heading sizes scale fluidly between limits. |
| Progressive enhancement | `.js` class | Content and navigation stay readable if the script does not run. |
| IIFE and modular functions | `script.js` | No global variables; each feature has one `init` function that exits if its markup is missing. |
| Event delegation | Smooth scroll | One listener on `document` handles every same-page link using `closest()`. |
| IntersectionObserver | Reveal, counters | The browser reports visibility, so no position maths on every scroll. |
| `requestAnimationFrame` | Counters | Updates in step with screen refresh, with an ease-out curve. |
| Passive listeners | Scroll, touch | Tells the browser scrolling will not be blocked. |
| Form validation | Contact | A rules object maps field names to functions; errors are linked with `aria-describedby` and flagged with `aria-invalid`. |
| Client vs server validation | Contact | Browser checks help the user but can be bypassed. A real backend must validate again. |
| ARIA | Menu, FAQ, slider | `aria-expanded`, `aria-controls`, `aria-current`, `aria-live` describe state changes. |
| Performance | Images | SVGs are small and sharp, `width` and `height` prevent layout shift, `loading="lazy"` defers lower images, `defer` avoids blocking. |

### Likely questions

- **Why no framework?** Four mostly static pages do not need one, and it shows the fundamentals.
- **Why no autoplay on the slider?** Moving text is hard to read and needs a pause control.
- **What would you add next?** A backend for the form, for example a Spring Boot `POST /api/contact` endpoint with Bean Validation, hosted separately because GitHub Pages serves static files only.

## Testing done

Checked in headless Chromium: internal links and assets, the main interactions, and no horizontal overflow at 320, 375, 768, 1024 and 1440px. Not yet tested in Safari, Firefox, on physical phones or with a screen reader, and no Lighthouse audit has been run.
=======
# novatech-solutions
Responsive corporate business website using HTML, CSS and JavaScript
>>>>>>> db89ec09b11193ade24789b40f390aa31be951c8
