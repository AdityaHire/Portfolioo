# Portfolio Website PRD

**Owner:** Aditya Hire | **Version:** 1.1 | **Date:** 27 Nov 2026 | **Status:** Ready to build

## 1. Overview

A single-page portfolio for Aditya Hire, Full Stack Developer with AI/RAG project experience. It has eight content sections (About, Experience, Projects, Skills, Education, Certifications, Achievements, Services), a quiet editorial look, and no filler. It is built with plain HTML, CSS, and JavaScript and deployed to a public URL.

**One-line goal:** A recruiter should understand who Aditya is, what he has built, and how to contact him within 30 seconds.

## 2. Goals and Non-Goals

**Goals**

- Present About, Experience, Projects, Skills, Education, Certifications, Achievements, and Services clearly.
- Look professional and hand-built: restrained palette, one accent color, no template tells.
- Keep density balanced: every section has a one-line intro and 3 to 5 items, never an empty page or a text wall.
- Load in under 1 second and score 90+ on Lighthouse.
- Keep the code short, readable, and easy to explain in an interview.
- Work well on mobile and desktop.

**Non-Goals**

- No backend, database, or login.
- No blog, CMS, or heavy animation libraries.
- No frameworks or build tools.

## 3. Target Audience

- Recruiters and HR screening for internships and fresher roles.
- Engineering managers reviewing projects and code.
- Peers, collaborators, and GDG community members.

## 4. Page Structure (single page, anchor navigation)

| # | Section | Content | Layout |
| --- | --- | --- | --- |
| 1 | Navbar | Initials logo, section links, dark/light toggle | Sticky, 64px high, thin bottom border |
| 2 | Hero | Name, role line, two-line pitch, buttons: View Projects and Download Resume | Left-aligned text, generous whitespace, no image required |
| 3 | About | Three-sentence intro and three quick facts | Two columns: text left, facts right |
| 4 | Experience | Two internships, up to 3 bullets each | Vertical timeline, dates in a left column |
| 5 | Projects | SourceFinch, MediMatch, FitVerse | Three cards, one column on mobile |
| 6 | Skills | Five labeled groups of plain-text tags | Grid of labeled rows |
| 7 | Education | B.E., 12th, 10th | Three compact rows |
| 8 | Certifications | Five courses and certificates | Two-column list |
| 9 | Achievements | Publication, eBook, copyright, bootcamp win, GDG role | Simple list, year on the left |
| 10 | Services | Four things Aditya can build for others | Four cards in a 2x2 grid |
| 11 | Contact and footer | Email, LinkedIn, GitHub, short closing line | Centered, one mailto button |

## 5. Content (taken from resume)

**Hero pitch:** Result-driven developer building scalable web apps and AI-powered tools.

**About (draft copy)**

I build web applications and AI-powered tools, from ERP workflows in production to a RAG-based code assistant. I care about clean backends, measurable performance gains, and software people can actually use. I hold a B.E. in AI & Data Science (2022-2026) and currently intern as a Full Stack Developer at OneNet Solutions, Pune.

Quick facts: current role at OneNet Solutions · three projects built end to end (SourceFinch, MediMatch, FitVerse) · main stack: React, Node.js, Django, Python.

**Experience**

- **Full Stack Developer Intern, OneNet Solutions, Pune** (Mar 2026 - Present): ERP Manufacturing Management System (React, Node, Express, MySQL) with 30% faster APIs; TCDS Automation System with multi-stage approvals and audit trails; MongoDB query tuning cut latency by 25%; 50+ commits with CI/CD.
- **Django Developer Intern, JK Innovative, Amravati** (Dec 2024 - Jan 2025): Django MVT apps handling 1,000+ records; ORM and schema migrations.

**Projects**

- **SourceFinch**: AI codebase assistant. Connect a GitHub repo, ask questions, get citation-backed answers. Stack: React, Node, FastAPI, MySQL, Qdrant, Groq, tree-sitter RAG.
- **MediMatch**: Medicine recommendation from 300+ symptom records using TF-IDF (Scikit-learn) on Django.
- **FitVerse**: Real-time pose correction with OpenCV and MediaPipe, 33 landmarks, 94% rep-counting accuracy across 10+ exercises.

**Skills (grouped)**

- Languages: C, Python, SQL, JavaScript
- Frameworks: Django, Node.js, Express.js, React
- AI: RAG, Embeddings, LLM Prompting, Machine Learning
- Data and Tools: MySQL, SQLite, MongoDB, Git, GitHub Actions
- Deploy: Vercel, Render, REST APIs

**Education**

- B.E. in AI & Data Science, P. R. Pote Patil College of Engineering & Management, Amravati (2022-2026), CGPA 7.61
- Higher Secondary (12th), The New Era Junior College, Jalgaon Jamod (2020-2022), 67%
- Secondary (10th), The New Era High School, Jalgaon Jamod (2020), 85.20%

**Certifications**

- Python Programming, NPTEL
- Django Framework, CAD Desk+
- TCS iON Career Edge, TCS
- TCS iON NQT - IT, TCS (Jun 2026)
- AI for Beginners, HP Life

**Achievements**

- Research paper, MAT Journals, Vol. 2, Issue 3, 2025
- Published eBook, ISBN 978-620-9-94673-8
- Copyright Certificate LD-20260190446 (2026)
- 1st Place, AI Quiz, Global AI Bootcamp 2025
- Content Creation Co-lead, Google Developers Group (PRPCEM)

**Services (proposed from your resume, please confirm)**

- Full-stack web apps: React front end with a Node/Express or Django back end and MySQL or MongoDB.
- Business workflow tools: ERP-style dashboards, approval flows, audit trails, and API performance tuning.
- AI features: question-answering over code or documents using embeddings, RAG, and LLM APIs.
- ML prototypes: recommendation systems and computer-vision tools in Python.

Closing line: "Open to internships and freelance projects" with one mailto button (wording to confirm).

## 6. Design Direction

**Style:** Quiet and editorial. Warm off-white paper, near-black ink, and one forest-green accent. It should read like a well-set one-page resume, not a landing-page template.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Background | #FAF9F6 | #121211 | Page |
| Surface | #FFFFFF | #1A1A18 | Cards |
| Text | #1F1E1B | #ECEAE4 | Body and headings |
| Muted | #6B675F | #A19D93 | Dates, captions |
| Border | #E7E4DD | #2A2926 | 1px dividers and card edges |
| Accent | #2F6F55 | #6FBF9F | Links, buttons, one highlight per section |

- **Fonts:** Newsreader (serif, weight 500) for the name and section headings, Inter (weights 400 and 500) for everything else. Serif headings give a personal, printed feel; Inter keeps body text sharp on screens. Load both from Google Fonts with `font-display: swap` and a system-ui fallback.
- **Type scale:** body 17px with 1.65 line height; section headings 32px; hero name 48 to 60px (clamp); small labels 13px uppercase with letter spacing.
- **Layout:** 960px max width, 8px spacing grid, 96px section padding on desktop and 64px on mobile, text lines capped near 65 characters.
- **Balance rule:** every section has a heading, a one-line intro, and 3 to 5 items. Each experience role shows up to 3 bullets; each project card shows 2 lines of text plus 3 to 4 tech tags. No section is taller than about 1.5 screens.
- **Not AI-looking:** no gradients, glow, glassmorphism, emoji icons, floating shapes, typing animation, or "Hi, I'm..." greeting. Cards use a 1px border, 8px radius, and no shadow. Copy is first person and specific (numbers, tool names).
- **Motion:** a 200ms fade-in on scroll and an underline on link hover, nothing else.
- **Theme:** follows system preference; the toggle choice is saved in localStorage.

## 7. Technical Approach (kept simple on purpose)

**Stack:** Plain HTML + CSS + vanilla JavaScript. No framework, no build step.

**File structure**

```
portfolio/
  index.html     (all content and sections)
  style.css      (variables, layout, responsive rules)
  script.js      (theme toggle, scroll fade-in, mobile menu)
  resume.pdf     (downloadable resume)
  favicon.svg
  README.md
```

**Code rules**

- Target size: HTML under 300 lines, CSS under 250 lines, JS under 40 lines.
- Semantic tags (header, section, footer), CSS variables for every color and font, mobile-first media queries.
- A short comment above each block explaining what it does.
- Projects, services, and certifications written directly in HTML, with no data fetching or templating.

**JavaScript scope (only three things)**

1. Toggle theme and save choice.
2. Add a visible class to sections when scrolled into view.
3. Open and close the mobile menu.

## 8. Deployment

| Item | Decision |
| --- | --- |
| Host | Vercel (primary) or GitHub Pages (backup), both free |
| Repo | Public GitHub repo named portfolio |
| Flow | Push to main, auto-deploy |
| Domain | Default vercel.app URL first; optional custom domain later |
| Link usage | Add URL to resume, LinkedIn, and GitHub profile |

## 9. Non-Functional Requirements

- **Performance:** Lighthouse 90+ on all four categories; no images over 200KB; total page under 500KB.
- **Responsive:** Works from 360px to 1440px wide.
- **Accessibility:** Alt text, visible focus states, color contrast AA, keyboard navigable.
- **SEO:** Title, meta description, Open Graph tags for link previews.
- **Privacy:** Show email and LinkedIn; consider hiding phone number from the public page to avoid spam.

## 10. Acceptance Criteria

- All eight sections (About, Experience, Projects, Skills, Education, Certifications, Achievements, Services) plus contact render in light and dark mode.
- Navigation anchors scroll smoothly to each section.
- Resume downloads and all external links open correctly in a new tab.
- No console errors; Lighthouse targets met.
- Text contrast is at least 4.5:1 in both themes.
- Live URL opens on a phone and a laptop.
- Owner can explain every line of the code.

## 11. Milestones

| Day | Task |
| --- | --- |
| 1 | Finalize content, collect GitHub repo links and a profile photo (optional) |
| 2 | Build HTML structure and CSS styling |
| 3 | Add JS, responsive fixes, accessibility pass |
| 4 | Deploy, test on devices, update resume and LinkedIn with the live link |

## 12. Open Items (needed from owner)

- Exact LinkedIn and GitHub profile URLs (the resume shows link labels only).
- GitHub repo and live demo links for SourceFinch, MediMatch, and FitVerse.
- Decision on a profile photo (include or skip) and on showing the phone number.
- Confirmation of the green accent and Newsreader + Inter fonts, or a different preference.
- Confirmation of the Services list and availability wording (internships, freelance, or both).
- Optional: project screenshots (compressed, under 150KB each).

## 13. Future Ideas (out of scope for v1)

- Short blog or notes section.
- Project detail pages with architecture diagrams.
- Contact form using a free service such as Formspree.
