# Personal Academic Website Plan
**Target:** Undergraduate student applying for PhD programs  
**Stack:** Static multi-page HTML + CSS + Vanilla JavaScript  
**Reference:** https://www.acsu.buffalo.edu/~jagadesw/index.html  
**Structure:** Multiple pages (not a single-page app)

---

## 1. Your Personal Info — Fill Everything In

> Replace every `[ ]` before we start building.

```
Full Name:            [Your Full Name]
Short Display Name:   [First Name or preferred name]
Tagline:              [e.g., "Undergraduate Researcher | CS & AI | Aspiring PhD Student"]
University:           [Your University Name]
Major:                [Your Major(s) / Minor(s)]
Expected Graduation:  [Month Year, e.g., May 2026]
GPA (optional):       [e.g., 3.85/4.0 — only include if strong]
PhD Interest Areas:   [e.g., Machine Learning, NLP, Robotics, HCI, ...]
Email:                [your@email.com]
Phone (optional):     [+1 xxx-xxx-xxxx]
LinkedIn:             [linkedin.com/in/yourhandle]
GitHub:               [github.com/yourhandle]
Google Scholar:       [link — leave blank if none yet]
Resume PDF filename:  [resume.pdf — goes in assets/docs/]
Profile Photo:        [photo.jpg — goes in assets/img/hero/]
```

---

## 2. Full File & Folder Structure

```
web/
├── index.html                  ← Home page (hero + quick intro + featured projects + CTA)
├── about.html                  ← About page (bio + education + experience + hobbies)
├── portfolio.html              ← Projects page (all projects, categorized with cards)
├── publications.html           ← Publications page (papers, posters, preprints)
├── contact.html                ← Contact page (form + info)
├── projects/
│   ├── 1.html                  ← Individual project detail page (one per project)
│   ├── 2.html
│   └── ...
├── assets/
│   ├── css/
│   │   └── style.css           ← Shared stylesheet for all pages
│   ├── js/
│   │   └── main.js             ← Shared JS (navbar, animations, form, etc.)
│   ├── img/
│   │   ├── logo/
│   │   │   └── logo.png        ← Your initials or a simple logo
│   │   ├── hero/
│   │   │   └── profile.jpg     ← Your photo (semi-formal)
│   │   ├── portfolio/          ← Project thumbnail images (1.png, 2.png, ...)
│   │   └── hobbies/            ← Hobby images for About page (optional)
│   └── docs/
│       └── resume.pdf          ← Your CV/resume
└── WEBSITE_PLAN.md
```

---

## 3. Shared Elements (appear on every page)

### 3.1 Navbar (top, fixed/sticky)
Exact structure from reference site:
- Left: Logo + your email as a clickable `mailto:` link
- Center/Right: Navigation links
- Far right: "Resume" button (opens PDF in new tab)

**Nav links:**
```
Home | About Me | Projects | Publications | Contact
```

- Collapses to a hamburger icon on mobile
- Active link highlighted (JS tracks current page from URL)
- Navbar gets a subtle shadow on scroll

**Social icons** (in navbar or below it):
```
LinkedIn icon → your LinkedIn URL
GitHub icon   → your GitHub URL
```

---

### 3.2 Footer (bottom of every page)
- Left: Logo
- Center: Navigation links (same as navbar) + optional "Certificates" link
- Right: Social icons (email, GitHub)
- Bottom: `© [Year] All rights reserved by [Your Full Name]`

---

## 4. Page-by-Page Content Plan

---

### Page 1: index.html — Home

**Purpose:** First impression. Hook visitors quickly with who you are and what you do.

#### Section A — Hero
- Full-viewport height section
- Left column:
  - Your name (large heading)
  - Tagline with **typing animation** (JS)
  - 2–3 sentence intro about your research focus
  - Two buttons: `View My Work` (→ portfolio.html) | `Download CV` (→ resume.pdf)
  - Social icon row: LinkedIn, GitHub, Email
- Right column:
  - Profile photo (rounded or square — your choice)

**Photo style preference?** [ Circle / Rounded Square / Square ]  
**Background style preference?** [ Solid color / Subtle gradient / Geometric SVG ]

**Your hero intro text (2–3 sentences):**
```
[Write something like: "I'm an undergraduate researcher at [University] studying [Major].
My research focuses on [topic]. I'm seeking PhD opportunities in [area]
to work on [what kind of problems]."]
```

#### Section B — Featured Projects (on Home page)
- Show only 2–3 of your best projects as cards (link to full portfolio.html for more)
- Each card: thumbnail, title, 1-line description, tech tags, GitHub/detail link
- "See All Projects →" button at the bottom

**Which 2–3 projects should be featured here?**
```
Featured 1: [ ]
Featured 2: [ ]
Featured 3: [ ] (optional)
```

#### Section C — Quick About Teaser
- Short paragraph (2–4 sentences) pulling from the About page
- "Learn More About Me →" button linking to about.html

#### Section D — Recent Publications Teaser (optional)
- Show 1–2 most recent papers/posters as a simple list
- "See All Publications →" button linking to publications.html
- **Include this section?** [ YES / NO ]

#### Section E — Contact CTA
- Short line: e.g., "Open to PhD opportunities starting Fall 2026 — let's connect."
- Button: "Get In Touch" → contact.html

---

### Page 2: about.html — About Me

**Purpose:** Deep-dive on who you are — background, experience, and personality.

#### Section A — Bio
- Your profile photo (same as hero or a different one)
- 3 paragraphs:
  1. Academic background and university
  2. Research interests and what excites you intellectually
  3. Goals — what kind of PhD program / lab / research problems you want to pursue

**Your bio text:**
```
Paragraph 1 (background):
[ ]

Paragraph 2 (research interests):
[ ]

Paragraph 3 (goals/aspirations):
[ ]
```

#### Section B — Education (Timeline style)

Each entry:
- Degree, Major
- University name
- Date range
- GPA (optional)
- Relevant coursework (optional 3–5 courses)
- Thesis/capstone title (if any)

```
Entry 1 (current):
  Degree:       [B.S. / B.Tech / B.E. in ...]
  University:   [ ]
  Dates:        [Aug 2022 – May 2026]
  GPA:          [ ] (optional)
  Coursework:   [ ] (optional)
  Thesis:       [ ] (optional)

Entry 2 (if applicable — e.g., community college, transfer, gap year program):
  [ ]
```

#### Section C — Research & Work Experience (Timeline style)

Each entry:
- Role title
- Lab/Company name + PI/supervisor name (for research) or manager (for industry)
- Institution
- Date range
- 3–5 bullet points: what you did + impact/outcome

```
Entry 1:
  Role:         [ ]
  Lab/Org:      [ ]
  Advisor/PI:   [ ] (for research roles)
  Institution:  [ ]
  Dates:        [ ]
  Bullets:
    - [ ]
    - [ ]
    - [ ]
  Link:         [ ] (optional — paper, project, lab website)

Entry 2:
  ...
```

#### Section D — Skills (Badge/Tag grid)

Organized by category. Each skill shows as a pill/tag badge.

```
Programming Languages:    [Python, C++, Java, MATLAB, R, ...]
ML / AI Frameworks:       [PyTorch, TensorFlow, scikit-learn, HuggingFace, ...]
Tools & DevOps:           [Git, Docker, Linux, Jupyter, VS Code, ...]
Data & Databases:         [SQL, Pandas, NumPy, Matplotlib, ...]
Research Skills:          [LaTeX, Literature Review, Experimental Design, ...]
Domain-Specific:          [e.g., ROS, OpenCV, Unity, NLTK, BioPython, ...]
```
*(Remove or rename categories as needed)*

#### Section E — Certifications (optional)
- Certificate name
- Issuing platform (Coursera, edX, AWS, etc.)
- Link to certificate PDF or verification page

```
Certificate 1:  [ ] — [ ] — [ link ]
Certificate 2:  [ ] — [ ] — [ link ]
```
**Include certifications?** [ YES / NO ]

#### Section F — Hobbies & Interests (optional)
- 3–5 cards with an icon or image + short label
- Makes you feel human and approachable to PhD advisors

```
Hobby 1: [ ] (e.g., Photography, Rock Climbing, Chess, Music, ...)
Hobby 2: [ ]
Hobby 3: [ ]
```
**Include hobbies section?** [ YES / NO ]

---

### Page 3: portfolio.html — Projects

**Purpose:** Showcase all technical work, organized by category.

#### Layout
- Page title + subtitle
- Category filter tabs or section headers (e.g., "Research Projects" | "Personal/Course Projects")
- Card grid — each card has:
  - Thumbnail image (or auto-generated placeholder with project name)
  - Project title
  - 2-line description
  - Tech stack badges
  - Two buttons: `GitHub` | `Details` (→ projects/N.html)

**Your project categories:**
```
Category 1 name: [ ] (e.g., "Research Projects", "AI Projects", "Web Projects")
Category 2 name: [ ] (e.g., "Course Projects", "Open Source Contributions")
```

**Fill in ALL projects:**

```
Project 1:
  Title:       [ ]
  Category:    [ ]
  Description: [ ] (2 sentences)
  Tech:        [ ] (comma-separated)
  GitHub:      [ ]
  Has detail page?: [ YES / NO ]
  Thumbnail:   [ ] (filename in assets/img/portfolio/ or leave blank for placeholder)

Project 2:
  Title:       [ ]
  ...

Project 3:
  Title:       [ ]
  ...

(add as many as needed)
```

#### Bottom CTA
- "Interested in collaborating?" → link to contact.html

---

### Page 4: projects/N.html — Individual Project Detail Pages

**Purpose:** Full write-up of a single project (one page per featured project).

**Create a detail page for each project where [ YES ] above.**

#### Layout of each detail page:
1. **Breadcrumb:** `Home > Projects > [Project Title]`
2. **Title** (h1)
3. **Project Info sidebar/box:**
   - Category
   - Duration & dates
   - Institution / Course
   - Publication venue (if any)
4. **Overview** — 1 paragraph intro
5. **Key Features** — bullet list
6. **Methodology** — 2–3 subsections explaining your approach
7. **Technical Implementation** — deeper detail, metrics if any
8. **Results & Performance** — outcomes, numbers, charts (optional)
9. **Applications / Impact** — real-world relevance
10. **Conclusion** — 1 paragraph
11. **Tech Stack** — badge list (Python, PyTorch, etc.)
12. **Links** — GitHub button + paper/demo link (if any)
13. **Related Projects** — 2–3 cards linking to other project detail pages

**Fill in per project (for each detail page):**

```
Project Detail A:
  Title:         [ ]
  Category:      [ ]
  Duration:      [ ]
  Institution:   [ ]
  Venue:         [ ] (paper/course/personal)
  Overview:      [ ]
  Key Features:
    - [ ]
    - [ ]
  Methodology:   [ ]
  Results:       [ ] (metrics, outcomes)
  GitHub:        [ ]
  Related:       [ project names ]

Project Detail B:
  ...
```

---

### Page 5: publications.html — Publications

**Purpose:** Academic credibility — list papers, posters, preprints, and presentations.

#### Layout
- Page title: "Academic Publications" + subtitle
- Each publication is a **card** with hover lift animation
- Card structure:
  - Publication type tag: `[Journal]` / `[Conference]` / `[Poster]` / `[Preprint]` / `[Workshop]`
  - Full citation: Authors, Title (bold), Venue, Year
  - Brief 1–2 sentence description of the work
  - Action buttons: `External Link` | `PDF` | `BibTeX` (toggle to show/hide BibTeX block)
- Bottom CTA: "Interested in collaborating on research?" → contact.html

**Fill in your publications/presentations:**

```
Publication 1:
  Type:        [ Conference / Journal / Poster / Preprint / Workshop ]
  Authors:     [Your Name, Co-author Name, ...]
  Title:       [ ]
  Venue:       [ ] (e.g., NeurIPS 2025, ICML 2025, EMNLP...)
  Year:        [ ]
  Description: [ ] (1–2 sentences about what the paper does)
  Links:
    Paper URL: [ ]
    PDF:       [ ] (local file or external)
    DOI:       [ ] (optional)
  BibTeX:      [ ] (paste full BibTeX entry here)

Publication 2:
  ...
```

> **Note:** If you have no publications yet, we can either:
> - Hide this page and remove it from the nav
> - Show "Under Review" or "In Preparation" entries
> - Replace with a "Research" page showing ongoing projects
>
> **Your choice:** [ Hide page / Show in-prep entries / Replace with Research page ]

---

### Page 6: contact.html — Contact

**Purpose:** Make it easy for PhD advisors, collaborators, and recruiters to reach you.

#### Layout
- Headline: e.g., "Let's Connect!" or "Open to Opportunities"
- Subtext: e.g., "I'm actively seeking PhD positions starting Fall 2026. Feel free to reach out about research collaborations or opportunities."
- Left column — Contact form:
  - Name field
  - Email field
  - **Dropdown:** "Area of Interest" (customize options for your field)
  - Message field
  - Send button (EmailJS — free, no backend)
- Right column — Your contact info:
  - Name
  - Email (mailto link)
  - Phone (optional)
  - LinkedIn button
  - GitHub button
  - Calendly link (optional)

**Fill in:**
```
Headline:          [ ]
Subtext:           [ ]
Dropdown options:  [ ] (e.g., PhD Inquiry, Research Collaboration, Project Discussion, Other)
Your email:        [ ]
Your phone:        [ ] (optional)
Calendly link:     [ ] (optional — free at calendly.com)
```

**EmailJS setup (needed for contact form):**
```
Do you have an EmailJS account?  [ YES / NO ]
EmailJS Service ID:              [ ] (we'll set this up if needed)
EmailJS Template ID:             [ ]
EmailJS Public Key:              [ ]
```
> If [ NO ], we'll set it up during build. It's free and takes 5 minutes.

---

## 5. Design Decisions — Make Your Choices

| Element | Options | Your Choice |
|---|---|---|
| Primary accent color | Navy Blue / Deep Teal / Forest Green / Burgundy / Slate / Custom hex | [ ] |
| Secondary color | Lighter tint of accent / Warm gray / Off-white | [ ] |
| Font — Headings | Inter / Poppins / Raleway / Playfair Display / Custom | [ ] |
| Font — Body | Inter / Open Sans / Lato / Source Sans / Custom | [ ] |
| Layout feel | Minimal & clean / Bold & dark / Light & airy / Classic academic | [ ] |
| Profile photo frame | Circle / Rounded square / Square with border | [ ] |
| Card style | Flat / Slight shadow / Border only / Glassmorphism | [ ] |
| Animation level | Subtle (fade-in only) / Moderate (slide + fade) / None | [ ] |
| Dark mode toggle | Yes / No | [ ] |
| Typing animation in hero | Yes / No | [ ] |

---

## 6. JavaScript Features (Vanilla JS — no frameworks)

- [ ] Responsive hamburger menu (mobile)
- [ ] Active nav link highlight (based on current page URL)
- [ ] Sticky navbar with shadow on scroll
- [ ] Typing/typewriter animation in hero tagline
- [ ] Scroll-triggered fade-in for sections (IntersectionObserver)
- [ ] Contact form submission via EmailJS
- [ ] BibTeX toggle expand/collapse on Publications page
- [ ] Project category filter on Portfolio page (show/hide cards by category)
- [ ] "Back to top" floating button
- [ ] Dark/Light mode toggle with localStorage persistence (if chosen above)
- [ ] Smooth scroll for any same-page anchor links

---

## 7. SEO & Meta Tags (each page)

Each `.html` file will have:
- `<title>` — e.g., "Projects | [Your Name]"
- `<meta name="description">` — page-specific description
- Open Graph tags (for LinkedIn preview when you share the link)
- Canonical URL
- Favicon (text-based initials favicon, generated via CSS/SVG)

---

## 8. Hosting (Free Options)

| Platform | URL format | Deploy method |
|---|---|---|
| **GitHub Pages** | `yourusername.github.io` | Push to `main` branch |
| **Netlify** | `yourname.netlify.app` | Drag & drop or Git |
| **Vercel** | `yourname.vercel.app` | Git |

**Recommendation: GitHub Pages** — academic credibility, clean URL, free custom domain support.

To set up: create a repo named `yourusername.github.io` and push all files to it.

---

## 9. Build Order (Step by Step After You Fill This In)

1. **Shared CSS** — typography, color variables, navbar, footer, button styles
2. **Shared JS** — navbar hamburger, active link, scroll shadow, back-to-top
3. **index.html** — Hero + featured projects + about teaser + CTA
4. **about.html** — Bio + education timeline + experience + skills + certifications + hobbies
5. **portfolio.html** — All project cards with category filter
6. **projects/1.html ... N.html** — Individual project detail pages
7. **publications.html** — Publication cards with BibTeX toggle
8. **contact.html** — Form + contact info + EmailJS integration
9. **Polish pass** — Mobile testing, transitions, meta tags, favicon

---

## 10. Checklist Before We Start Building

- [ ] All `[ ]` fields in this file are filled in
- [ ] Profile photo saved as `assets/img/hero/profile.jpg`
- [ ] Resume PDF saved as `assets/docs/resume.pdf`
- [ ] Project thumbnails saved in `assets/img/portfolio/` (or marked "use placeholder")
- [ ] Design choices made (color, font, style)
- [ ] Publications decision made (show / hide / in-prep)
- [ ] EmailJS account ready (or marked for setup during build)
- [ ] Told me you're ready to build!
