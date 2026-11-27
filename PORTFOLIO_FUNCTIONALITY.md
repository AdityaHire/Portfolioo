# Aditya Hire Portfolio - Functional Documentation

## 1. Overview

This portfolio is a single-page, responsive personal website for Aditya Hire. It presents professional experience, projects, technical skills, education, certifications, research achievements, social profiles, and contact options.

The implementation uses plain HTML, CSS, and JavaScript, with Bootstrap 5.3 for layout and mobile components. It can be opened directly as a local file or deployed through a static host such as GitHub Pages, Netlify, or Vercel.

## 2. Technology and Page Structure

### Core technologies

- **HTML5:** semantic page structure and content
- **CSS3:** visual design, responsive layout, transitions, and animation
- **JavaScript:** scroll behavior, navigation highlighting, form handling, and clipboard support
- **Bootstrap 5.3:** responsive grid, utility classes, mobile collapse navigation, and breakpoints
- **Google Fonts:** Plus Jakarta Sans, JetBrains Mono, and Syne
- **FormSubmit:** AJAX contact form delivery when hosted over HTTP or HTTPS

### Main files

- `index.html` contains all sections and website content.
- `style.css` contains the design system, components, and responsive rules.
- `script.js` contains client-side behavior.
- `favicon.svg` is the browser tab icon.
- `1793557122120.jpeg` is the hero portrait.
- `Aditya Hire Resume.pdf` is the downloadable resume.
- `cirtificates/` contains PDF, image, presentation, and project-video assets.
- `tech-developer-illustration-transparent.png` is used in the skills section.

## 3. Header and Navigation

The sticky header remains visible at the top while scrolling.

The desktop navigation is displayed as a centered pill containing links to:

- About
- Experience
- Projects
- Skills
- Education
- Certifications
- Achievements

Each link uses an anchor such as `#projects` and scrolls smoothly to the matching section. The CSS enables smooth scrolling and applies a top scroll offset so section headings are not hidden behind the sticky header.

### Mobile navigation

On screens below the Bootstrap large breakpoint, the centered navigation is hidden and a menu button appears.

The Bootstrap collapse component opens and closes a vertical navigation menu. Selecting a navigation link closes the mobile menu automatically through JavaScript.

### Active-section highlighting

As the page is scrolled, `script.js` calculates the section closest to the upper 28 percent of the viewport.

The matching desktop or mobile navigation link receives:

- the `active` CSS class
- `aria-current="location"` for accessibility

The scroll listener is optimized with `requestAnimationFrame` so highlighting is updated efficiently. The active section is recalculated after a resize.

## 4. Hero Section

The hero introduces Aditya with:

- a greeting label
- the name Aditya Hire
- a role summary
- a value-focused introduction
- links to the resume, GitHub, LinkedIn, and Instagram
- a portrait image
- the tagline "Building intelligent software Beyond Possible"

External social and resume links open in a new tab using `target="_blank"`. External links include `noopener noreferrer` to prevent the newly opened page from controlling or exposing the original page.

The hero layout changes from a two-column desktop presentation to a stacked mobile presentation. The portrait size is reduced through responsive CSS breakpoints.

## 5. About Section

The About section uses a single information block rather than nested cards.

It includes:

- a professional introduction
- current industry experience
- academic specialization
- technical stack
- publication and credential highlights

The section is primarily informational and provides a detailed career overview.

## 6. Work Experience Section

The Experience section contains individual cards for professional and internship roles.

### OneNet Solutions

- Full Stack Developer Intern
- ERP manufacturing workflow development
- technical clearance and dispatch workflow automation
- API and MySQL optimization
- technology tags and an offer-letter document link

### JK Innovative

- Django Developer Intern
- Django MVT application development
- database modeling and ORM optimization
- internship certificate link

### AICTE AI-ML Virtual Internship

- machine-learning workflows
- preprocessing and exploratory data analysis
- model training and hyperparameter tuning
- viewable internship certificate

Role cards use a consistent layout with:

- section number
- employment dates
- role and location
- responsibilities
- technology tags
- document or certificate button

## 7. Projects Section

The Projects section presents seven flagship projects. Project cards provide a GitHub link, title, description, technology tags, and a video or image preview.

### Featured projects

| Project | Category | Preview |
|---|---|---|
| SourceFinch | AI and ML | Autoplaying MP4 demo |
| MediMatch | AI and ML | Autoplaying MP4 demo |
| CineBook | Full Stack | Autoplaying MP4 demo |
| ShopNexa | Full Stack | Autoplaying MP4 demo |
| Blogify | Full Stack | Autoplaying MP4 demo |
| CRM Platform | Full Stack | Autoplaying MP4 demo |
| FitVerse | AI and ML | Autoplaying MP4 demo |

### Project preview behavior

Six project demos use HTML5 `<video>` elements with:

- `autoplay`
- `muted`
- `loop`
- `playsinline`
- `preload="metadata"`

These settings allow the demos to play automatically in the browser while remaining unobtrusive and reducing the initial preload cost. The videos use MP4 sources stored in `cirtificates/`.

The FitVerse card uses the `FitVerse.mp4` video stored in `cirtificates/`.

Project cards alternate their content and preview columns on large screens. Mobile layouts stack the project information and preview vertically.

## 8. Skills Section

The Skills section combines a developer illustration with technology icons and four structured skill groups:

- Languages and frameworks
- Generative AI and agentic systems
- Databases and developer tools
- DevOps and engineering concepts

Most technology icons are loaded from the Devicon CDN. LangChain and LangGraph use a source image with a fallback to the Python icon if loading fails.

This section is informational only; it does not contain interactive filtering or selection.

## 9. Education Section

The Education section presents three academic stages from newest to oldest:

1. B.E. in Artificial Intelligence and Data Science
2. Higher Secondary education in the science stream
3. Secondary school education

Each qualification appears in a card with:

- study level
- academic period
- institution
- grade or CGPA
- a short description

The undergraduate card is visually emphasized with a maroon top border.

## 10. Certifications Section

The Certifications section displays six verified credentials in a responsive three-column grid.

Each certification card contains:

- a certification number
- category
- title
- issuing organization
- summary
- a "View Document" button

The buttons open local PDF documents in a new browser tab. Certificate assets are stored under `cirtificates/`.

## 11. Achievements and Publications

This section combines a dark summary card with five horizontal achievement cards.

The summary highlights:

- scholarly and intellectual-property works
- a first-place global AI achievement
- Google Developers Group leadership

The detailed entries cover:

- MAT Journals research publication
- ISBN-catalogued technical eBook
- registered software copyright
- Global AI Bootcamp win
- Google Developers Group co-leadership

External achievement links open in a new tab, while the local copyright document opens directly from the website.

## 12. Scroll Animations

Every major section marked with `fade-on-scroll` starts slightly transparent and shifted downward.

When an element enters the viewport, the `IntersectionObserver` classifies it as visible and adds `is-visible`.

The resulting CSS transition fades it in and moves it to its normal position. Once an element has become visible, it is removed from observation to avoid unnecessary updates.

Browsers without `IntersectionObserver` receive the visible state immediately.

## 13. Contact Form

The footer contains a working contact form with:

- name
- email
- subject
- message
- submit button
- status feedback area

The form validates that:

- name is present
- email is present
- message is present

Submission is prevented from refreshing the page.

### Behavior when opened locally

When the page uses the `file:` protocol, JavaScript constructs a `mailto:` URL containing the entered subject and message.

The browser opens the visitor's default email application. The button is re-enabled and a success-style status message indicates that the email client has opened.

### Behavior on a hosted website

When hosted through HTTP or HTTPS, the form sends an AJAX POST request to:

`https://formsubmit.co/ajax/adityahire08@gmail.com`

The payload includes:

- name
- email
- subject
- message

During submission:

- the submit button is disabled
- the button text changes to "Sending..."
- the status area is hidden

On success, the form is reset and a green success message is shown.

On a network or API failure, JavaScript opens a prefilled `mailto:` URL as a fallback and displays an appropriate status message.

## 14. Direct Contact and Social Links

The footer also provides direct contact options:

- email via `mailto:`
- phone and WhatsApp via `tel:+919561534942`
- physical location display
- GitHub
- LinkedIn
- Instagram

The email and phone options remain usable even if the AJAX form is unavailable.

## 15. Footer Navigation

The footer repeats links for all main portfolio sections. It also includes:

- the current copyright year
- a "Top" button that returns to `#top`

This provides a second navigation route for users who reach the end of the page.

## 16. Clipboard Action

The portfolio includes JavaScript support for a copy-email button if an element with the ID `copy-email-btn` is present.

When activated, it copies `adityahire08@gmail.com` using the browser Clipboard API. On success:

- the button content changes to "Copied!"
- its accent styling is updated
- the original content is restored after approximately 2.2 seconds

This behavior is currently reusable as an enhancement and is not dependent on the main contact form.

## 17. Responsive Design

The CSS defines breakpoints for:

- desktop layouts
- tablet layouts below 992 px
- small mobile layouts below 576 px

Responsive behavior includes:

- desktop horizontal navigation changing into a collapse menu
- hero columns stacking on smaller screens
- project cards stacking their text and preview
- certification and education grids changing column count
- portrait and heading size adjustments
- footer navigation changing from horizontal to stacked

## 18. Visual Design System

The main design tokens include:

- deep maroon accent: `#800020`
- dark slate text: `#0c111d`
- warm light background: `#fcf9f9`
- white card surfaces
- obsidian footer: `#050507`
- soft gray borders

Plus Jakarta Sans is used for general UI text. JetBrains Mono is used for labels, tags, and technical metadata. Syne is loaded for display styling where used.

Cards generally use:

- white backgrounds
- rounded corners
- subtle borders
- restrained shadows
- maroon hover accents

## 19. External Dependencies and Network Requirements

The portfolio depends on external services or CDNs for:

- Google Fonts
- Bootstrap CSS and JavaScript
- Devicon technology icons
- FormSubmit contact delivery
- achievement and social destinations

Images and videos stored locally do not require external hosting. However, internet access is needed for external fonts, CDN styles, icons, and hosted form submission.

## 20. Local Assets and Naming

The directory intentionally uses `cirtificates/` rather than `certificates/`. Links and files are consistently spelled this way to avoid broken paths.

Project video assets are stored locally in `cirtificates/`:

- `SourceFintch.mp4`
- `MediMatch.mp4`
- `CineBook.mp4`
- `ShopNexa.mp4`
- `Blogify.mp4`
- `CRM.mp4`
- `FitVerse.mp4`

The names should be preserved exactly because HTML paths are case-sensitive on servers.

## 21. Running the Portfolio

To test locally, open `index.html` in a browser.

For the most consistent behavior, serve the directory through a local static server, for example:

```powershell
py -m http.server 8000
```

Then visit:

`http://localhost:8000`

For deployment, upload the full directory contents while preserving the relative file paths and case of asset names.
