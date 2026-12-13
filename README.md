# Tarun Kumar S K — Personal Portfolio

A modern, responsive one-page personal portfolio website built with **HTML5**, **CSS3**, and **JavaScript** (no frameworks or paid APIs required).

## Files Included

- `index.html` — Page structure and content (Hero, About Me, Skills, Projects, Contact & Social Links)
- `style.css` — Dark theme styling, CSS variables, layout, animations, and responsive breakpoints
- `script.js` — Mobile menu toggle, active navigation highlighting, scroll-reveal animations, and copy-email button
- `README.md` — Setup and customisation guide

## How to Run

1. Open the `Personal-Portfolio` folder on your Desktop.
2. Double-click `index.html` to open it in your web browser.

Optional local server (if Python is installed):

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## How to Customise

1. **Contact & Social Links (`index.html`)**
   - In the `#contact` section, edit the phone, personal email, college email, GitHub, and LinkedIn cards as needed.
   - Update each `data-copy="..."` attribute on the copy buttons if you change your email or phone number.

2. **Projects (`index.html`)**
   - In the `#projects` section, edit each project description or copy an existing `<article class="project-card glass-card reveal">...</article>` block to add a new project.

3. **Skills (`index.html`)**
   - In the `#skills` section, copy any `<article class="skill-card glass-card reveal">...</article>` block to add a new skill card.

4. **Colours & Fonts (`style.css`)**
   - Edit the CSS variables inside `:root` at the top of `style.css` (such as `--bg-primary`, `--accent-primary`, and `--accent-secondary`) to change the colour palette across the entire website.
