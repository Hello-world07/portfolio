# Portfolio content migration — round 2

Compared with the original repository pages and the currently published site's bundle (`index-DFFzfJwk.js`) on December 22, 2026. All visible portfolio content for the new UI and CLI is in `src/data/portfolio.js`. Instagram was supplied by the owner during this round.

| Original item                                                                                  | New destination                                      | CLI equivalent / status                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------ |
| Name, role, location, availability, intro, profile photo                                       | `/`                                                  | CLI welcome, `about`                       |
| About biography, AI/web development interests, learning philosophy                             | `/about`                                             | `about`                                    |
| B.Tech, ACE Engineering College                                                                | `/about`, education                                  | `education`                                |
| Diploma, Vathsalya Institute, 2021–2024                                                        | `/about`, education                                  | `education`                                |
| Java OOP; Python/C/C++; HTML/CSS/JS; AI/NLP subjects                                           | `/about`, education                                  | `education`                                |
| SSC, Vani Secondary School, 2021 (resume)                                                      | `/about`, education                                  | `education`                                |
| Android Developer internship, EduSkills × AICTE / Google for Developers, Jul–Sep 2025          | `/about`, experience                                 | `experience`                               |
| Languages & Programming: Python, Java, C, C++, JavaScript                                      | `/skills`                                            | `skills`                                   |
| Frontend: HTML5, CSS3, React.js, Tailwind CSS                                                  | `/skills`                                            | `skills`                                   |
| Backend & Databases: MySQL, Firebase                                                           | `/skills`                                            | `skills`                                   |
| Tools & Platforms: Git, GitHub, plus resume tools                                              | `/skills`                                            | `skills`                                   |
| Currently Exploring: MongoDB, Docker, FastAPI, Next.js                                         | `/skills`                                            | `skills`                                   |
| Development approach, category descriptions                                                    | `/skills`                                            | `skills`                                   |
| Resume mobile/cloud skills and development practices                                           | `/skills`                                            | `skills`                                   |
| Daily Expense Tracker description and tech stack                                               | `/projects/expense-tracker`                          | `projects`, `open 1`                       |
| Telegram parsing, dated Sheets logging/running totals, daily 6 AM email, free-tier automation  | Expense Tracker detail, four feature cards           | `open 1` opens the same detail route       |
| Screenshot 1: image5.png / Telegram → Sheets pipeline                                          | Expense Tracker gallery, Enlarge                     | Same detail route                          |
| Screenshot 2: image3.png / live expense log                                                    | Expense Tracker gallery, Enlarge                     | Same detail route                          |
| Screenshot 3: image4.png / daily expense report                                                | Expense Tracker gallery, Enlarge                     | Same detail route                          |
| Screenshot 4: image1.png / running total                                                       | Expense Tracker gallery, Enlarge                     | Same detail route                          |
| Screenshot 5: image2.png / email scenario                                                      | Expense Tracker gallery, Enlarge                     | Same detail route                          |
| Screen Recording.mp4 demo, image3.png poster                                                   | Expense Tracker detail, native controls and download | Same detail route; no autoplay             |
| Telegram → Parser → Iterator → Router → Sheets pipeline                                        | Expense Tracker detail                               | Same detail route                          |
| Daily Sheets → Aggregator → Gmail pipeline                                                     | Expense Tracker detail                               | Same detail route                          |
| Customer Segmentation & Review Sentiment description                                           | `/projects/customer-analytics`                       | `projects`, `open 2`                       |
| K-means, NLP sentiment, dashboards, Python/Pandas/Scikit-learn/Matplotlib/NLP                  | Customer Analytics features and stack                | Same detail route                          |
| Existing Android-build Google Drive URL                                                        | Customer Analytics detail                            | Same URL, clickable                        |
| Portfolio Website (resume)                                                                     | `/projects/portfolio`                                | `open 3`                                   |
| Oracle Data Science / 1oracle.jpg                                                              | `/certificates`, image viewer                        | `cert 1` / `cert oracle-data-science`      |
| Android Virtual Internship / android.jpg                                                       | `/certificates`, image viewer                        | `cert 2` / `cert android`                  |
| Oracle DevOps / dev.jpg                                                                        | `/certificates`, image viewer                        | `cert 3` / `cert devops`                   |
| FISAT CineHack.AI / cinehack.jpg                                                               | `/certificates`, image viewer                        | `cert 4` / `cert fisat`                    |
| Meta/Coursera Python / python.jpg                                                              | `/certificates`, image viewer                        | `cert 5` / `cert python`                   |
| Student Tribe Codeathon / tribe-codeathon.jpg                                                  | `/certificates`, image viewer                        | `cert 6` / `cert tribe`                    |
| VJ Hackathon / Team EduVators (resume)                                                         | `/certificates`, resume fallback                     | `cert 7`; no image exists in source        |
| Contact form: name, email, message, 500-char limit, validation, loading/success/error feedback | `/contact`, same backend endpoint                    | `contact`, same form and details           |
| GitHub, LinkedIn, X                                                                            | Header/footer contact links and `/contact`           | `socials`, `github`, `linkedin`, `twitter` |
| Instagram (owner-supplied)                                                                     | Footer and `/contact`                                | `instagram`, clickable exact profile URL   |
| Email                                                                                          | Footer and `/contact`                                | `email`, clickable mailto URL              |
| Website                                                                                        | Footer and `/contact`                                | `website`, clickable site URL              |
| Resume PDF                                                                                     | Every page's navigation and relevant buttons         | `resume`, `hire`; original PDF unchanged   |
| Old `/code` bookmark                                                                           | Redirects to `/certificates`                         | No old component is loaded                 |
| Old `/projects#project-expense` / `#project-analytics` bookmarks                               | Redirect to individual new project routes            | Browser back/forward supported             |

## Source limitations and deliberate exclusions

- The old site and repository have **no project-specific GitHub URLs**. The owner's GitHub profile is retained everywhere appropriate; no repository URLs were invented.
- Only Expense Tracker has screenshot/video assets wired into the old projects page. Customer Analytics retains its Android-build link. Resume-only projects have detail pages and resume links; no demo, screenshot, or public source link exists for them in the supplied project.
- VJ Hackathon is documented in the resume but has **no certificate image**. Its card links to the resume instead of presenting an invented image.
- The old About page claims Diploma CGPA **8.88/10**, while the resume claims **8.0**. The conflicting grade is not published in the redesign. The old “2nd year” statement and the Flutter project's malformed “20236” date are also omitted rather than treated as current facts.
- No TesseractTT studio details or URL are present. The requested round-2 commands are complete; no studio claim was invented.
- The phone number is not rendered in UI or CLI. As the owner explicitly requested, the original downloadable resume remains unchanged and still contains its original contact details.

## Removed implementation

The old home/about/skills/projects/certificates/contact/navbar/footer components, legacy theme context, App.css, and old landing stylesheet were deleted after their content was migrated. The new routes use one shell, one theme palette, and shared content components. Public source media and the resume remain in place.

## Verification

- Production build, repository lint, and 13 unit/regression checks pass.
- Browser checks cover all six top-level routes, three project details, and legacy redirects; navigation stays in the shared design.
- Browser back/forward, all requested CLI commands, autocomplete/history, image enlargement/Escape/focus return, and preference persistence pass.
- All routes and CLI checked at 320, 390, 767, 768, and 980px, plus a 1440px desktop. No horizontal overflow or runtime errors were observed.
- Every text color (including muted labels, links, and errors) was checked on all three surfaces in each palette. Lowest tested contrast: **5.84:1**. Round 3 body text is 16px / 1.6; secondary text/tags are 14px, with nothing below 13px; interactive buttons are at least 44px tall.
- Contact validation, successful delivery feedback, and failed-delivery feedback were tested using intercepted requests. **No real message was sent.**
- Original resume and favicon are unchanged.

## Round 3 adjustments

The owner requested removal of two resume-only project entries. They were removed from the shared data, UI cards, CLI lists, autocomplete, and project lookup. Neither had dedicated image assets, so no gallery/certificate/profile media was deleted. Their former detail URLs now show the existing not-found page. The three retained projects are Expense Tracker, Customer Analytics, and Portfolio Website, in that order.

Home now has a one-sentence summary, location/degree/availability facts, and exactly three actions: View Projects, Download Resume, Contact. UI is the first-visit default on every device; saved choices and URL overrides continue to work. Project cards use short titles and outcome sentences; full details remain on their own routes. Certificates retain all images/descriptions and add verified issuer/year metadata. Skills show all categories as tags; the development approach remains on About.

Typography is 16px / 1.6 for body copy, 14px for secondary text/tags, 36–40px for page titles, 24–28px for section titles, and 18–20px for card titles. CLI output is 15px monospace. Content width is capped at 1100px. Short emphasis phrases are limited to three per paragraph. Theme colors, certificate assets, contact behavior, and the original resume remain unchanged.
