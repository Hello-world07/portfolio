# Round 5 validation

68 distinct inputs are covered by executable resolver tests in `tests/round5.test.mjs`. Greetings use a fixed local 09:30 clock in these tests. All 83 automated checks pass, including existing content, assets, contrast, command, and preference checks.

| Input | Result | Status |
| --- | --- | --- |
| `linkein` | Auto-correct → linkedin; LinkedIn profile link | Pass |
| `linkdin` | Auto-correct → linkedin; LinkedIn profile link | Pass |
| `linkedn` | Auto-correct → linkedin; LinkedIn profile link | Pass |
| `projcts` | Auto-correct → projects; projects | Pass |
| `certifcates` | Auto-correct → certificates; certificates | Pass |
| `gihub` | Auto-correct → github; GitHub profile link | Pass |
| `intagram` | Auto-correct → instagram; Instagram profile link | Pass |
| `resum` | Auto-correct → resume; resume | Pass |
| `LINKED   IN` | LinkedIn profile link | Pass |
| `li` | LinkedIn profile link | Pass |
| `insta` | Instagram profile link | Pass |
| `ig` | Instagram profile link | Pass |
| `twitter` | X profile link | Pass |
| `x` | X profile link | Pass |
| `mail` | Email profile link | Pass |
| `e-mail` | Email profile link | Pass |
| `cv` | resume | Pass |
| `download resume` | resume | Pass |
| `site` | Website profile link | Pass |
| `web` | Website profile link | Pass |
| `open expense` | Project → Daily Expense Tracker | Pass |
| `open expnse` | Auto-correct → open expense-tracker; Project → Daily Expense Tracker | Pass |
| `daily expnse tracker` | Auto-correct → open expense-tracker; Project → Daily Expense Tracker | Pass |
| `cert oracle` | 2 Oracle certificates | Pass |
| `cert orcle` | Clickable choices: cert oracle-data-science, cert oracle-devops | Pass |
| `goto abot` | Auto-correct → goto about; Page → /about | Pass |
| `goto contact` | Page → /contact | Pass |
| `hi` | Good morning! Welcome to Pranith Konda’s portfolio. | Pass |
| `hello there` | Good morning! Welcome to Pranith Konda’s portfolio. | Pass |
| `hey` | Good morning! Welcome to Pranith Konda’s portfolio. | Pass |
| `namaste` | Good morning! Welcome to Pranith Konda’s portfolio. | Pass |
| `good morning` | Good morning! Welcome to Pranith Konda’s portfolio. | Pass |
| `who are you` | about | Pass |
| `who is Pranith?` | about | Pass |
| `thanks a lot` | You’re welcome. Thanks for taking a look at my work! | Pass |
| `thank you` | You’re welcome. Thanks for taking a look at my work! | Pass |
| `great` | You’re welcome. Thanks for taking a look at my work! | Pass |
| `are you available?` | Availability, resume and contact | Pass |
| `hire` | Availability, resume and contact | Pass |
| `looking for a job` | Availability, resume and contact | Pass |
| `internship opportunity` | Availability, resume and contact | Pass |
| `what do you do?` | skills | Pass |
| `tech stack` | skills | Pass |
| `show me projects` | projects | Pass |
| `your work` | projects | Pass |
| `how to contact you?` | contact | Pass |
| `how can I reach you?` | contact | Pass |
| `email` | Email profile link | Pass |
| `help me` | help | Pass |
| `what can I type?` | help | Pass |
| `?` | help | Pass |
| `bye` | Thanks for visiting. Have a great day — you’re welcome back anytime! | Pass |
| `exit` | Thanks for visiting. Have a great day — you’re welcome back anytime! | Pass |
| `quit` | Thanks for visiting. Have a great day — you’re welcome back anytime! | Pass |
| `where are you based?` | location | Pass |
| `what is your education?` | education | Pass |
| `tell me about your experience` | experience | Pass |
| `do you have certificates?` | certificates | Pass |
| `can I see your resume?` | resume | Pass |
| `whoami` | whoami | Pass |
| `neofetch` | neofetch | Pass |
| `date` | date | Pass |
| `sudo hire pranith` | Professional joke + availability, resume and contact | Pass |
| `dat` | Clickable choices: cert oracle-data-science, date | Pass |
| `qzxvbnm` | Friendly fallback + 4 chips | Pass |
| `purple satellites dance on toast` | Friendly fallback + 4 chips | Pass |
| `open 1` | Project → Daily Expense Tracker | Pass |
| `cert 2` | Certificate → OCI DevOps Professional | Pass |

## Content and limitations

All three projects, seven certificates, six certificate images, project media, page text, and original resume are retained. The expense tracker is featured. Oracle credentials lead, followed by the existing Google-supported Android internship. Google is an issuer filter for that internship; its displayed issuer remains EduSkills × AICTE. Certificate dates use the verified year from the data; no dates or credentials were invented. The VJ Hackathon entry retains its resume fallback because no image exists. No external verification URL existed for these certificates, so View original opens each original image asset.

## Browser verification

Chromium passed all nine routes at 360, 390, 414, 768, 1024 and 1440px. Checks covered overflow, page-container focus suppression, pointer clicks, all three themes, category/issuer filters and counts, stable project-filter height after font loading, featured demo navigation, modal sizing/buttons/arrow keys/Escape, synthetic phone swipes, and simulated keyboard viewport resizing. All 68 inputs in the table were also submitted through the real CLI input, including navigation and correction notices.

Ghost completion, Tab, draft-preserving history, Ctrl+L, slash focus, clickable ambiguity choices/project names/certificate names, immediate browser-back restoration, short reply animation, any-key skipping and reduced motion passed. No browser runtime errors were detected. Desktop and mobile screenshots of Projects and Certificates were visually reviewed. Native device swipes and keyboards were simulated, not tested on physical phones.

The production build and ESLint pass. Vite emits the existing outdated Browserslist database notice; no new build warnings were introduced. A comparison against the previous shared data confirmed all factual fields remain identical after excluding new featured/issuer-group metadata and certificate ordering.
