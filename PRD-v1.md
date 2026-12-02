# PRD: Personal portfolio site

Version 1 · 30 November 2026

## Problem

I want freelance web projects from small businesses, but I have nowhere to send a client that shows what I can build and lets them reach me. A local business owner needs to see one real project, understand it in Arabic, and contact me from their phone in under a minute.

## Users

**Primary: local business owner (the client).** Owns a cafe, clinic, training center or shop in Libya. Not technical. Visits on a phone, reads Arabic first. Wants to know: can this person build what I need, and how do I reach them?

**Secondary: client outside Libya.** Reads English. Same goal.

**Me (the owner).** I add projects and read incoming messages. I should be able to add project 2 by adding one file.

## Pages

Every page exists in Arabic (`/ar/...`, default, right to left) and English (`/en/...`, left to right).

| Page | Purpose |
|---|---|
| Home | Who I am, one line on what I build, link to the project, WhatsApp button |
| Project | Full case study of my one project |
| About | Short background and how I work |
| Contact | Contact form and WhatsApp button |

## Features

Each feature has an ID and acceptance criteria written as Given / When / Then.

### F-01 Arabic first, with an English switch

- **Given** a visitor opens the site root, **when** the page loads, **then** they land on `/ar/` and the page reads right to left.
- **Given** a visitor is on any Arabic page, **when** they tap "EN", **then** they land on the same page in English (`/ar/about` → `/en/about`), reading left to right.
- **Given** a visitor chose English, **when** they open the site root again later, **then** they land on `/en/`.
- **Given** an Arabic page contains English words or numbers, **when** it is viewed on a 360px phone, **then** no text or icon appears in the wrong order or overlaps.

### F-02 Project case study

- **Given** the project page, **when** it loads, **then** it shows these sections in order: the problem, what I built, 2–3 screenshots, the result, a live link.
- **Given** the live link, **when** a visitor taps it, **then** the live project opens in a new tab and loads.
- **Given** the project page, **when** a visitor taps "Build something like this", **then** WhatsApp opens with a pre-filled message that names the project.
- **Given** I add a new Markdown file to the projects folder, **when** the site is rebuilt, **then** the new project appears with no change to any page layout.
- **Given** the project page in Arabic, **when** the visitor taps "EN", **then** the same case study shows in English with the same sections and screenshots.
- **Given** I add one new item file to the projects section ("معرض كتابي"), **when** the site is rebuilt, **then** the item appears in the section in both Arabic and English, with no change to the page layout.

### F-03 Contact form

- **Given** the contact form, **when** it is sent empty, **then** each required field shows an error and nothing is sent.
- **Given** the form is filled with a name, a phone or email, and a need picked from the list (website / online store / booking system / other), **when** it is sent, **then** a "Thank you" message shows in the page's language **and** the message arrives in my email with all three fields.
- **Given** the "phone or email" field contains neither a valid phone number nor a valid email, **when** the form is sent, **then** that field shows an error.

### F-04 WhatsApp contact

- **Given** any page, **when** a visitor taps the WhatsApp button, **then** WhatsApp opens a chat with my number, with a pre-filled greeting in the page's language.

### F-05 Works on a phone

- **Given** any page on a 360px-wide screen in Chrome and Safari, **when** it loads, **then** there is no sideways scrolling and every button is easy to tap (at least 44px high).
- **Given** the home page on a mobile connection, **when** it loads, **then** the Lighthouse mobile performance score is 90 or higher.

## Data

| Item | Where it lives |
|---|---|
| Project content | One Markdown file per project, per language, in the repo |
| Page text | Translation files in the repo (Arabic and English) |
| Contact messages | Netlify Forms, forwarded to my email. Fields: name, phone or email, need, page language, date |
| Language choice | Visitor's browser (remembered locally) |

No database, no user accounts.

## Stack

| Choice | Pick | Reason |
|---|---|---|
| Framework | Astro | Static pages load fast on phones, built-in Arabic and English routing, one Markdown file per project |
| Styling | Tailwind CSS | `rtl:` and `ltr:` variants handle both directions cleanly |
| Font | Chosen by me, e.g. IBM Plex Sans Arabic | Reads well in both languages, and not an AI default |
| Hosting | Netlify (free plan) | Free hosting, and Netlify Forms means no backend for the form |
| Domain | `*.netlify.app` now, own domain before sharing with clients | A custom domain looks professional for about $10–15/year |

## Timeline

| Days | Work |
|---|---|
| 1–2 | Layout, both languages, mixed-direction test on a real phone |
| 3–4 | Case study page, contact form, WhatsApp buttons |
| 5 | Test every criterion above on a real phone, then launch |

## Out of scope (version 1)

- Blog
- Prices or packages
- Testimonials (add when I have a real one)
- CV download
- Admin panel or CMS: items in the projects section ("معرض كتابي") are added as files in the repo, not from the website
- Online payment (clients contact me; nothing is paid on the site)
- Any language other than Arabic and English

## Risks

| Risk | Why it matters | What I do about it | POC? |
|---|---|---|---|
| Mixed Arabic and English layout breaks | Numbers, English words and icons inside Arabic text can appear in the wrong order | Build one mixed page on day 1 and check it on a real phone before building the rest | No: a day-1 check is enough |
| Thin content (one project) | The site may look new or empty | Write the case study in depth, design for one project, add project 2 when it's done | No |
| Form messages go to spam | A client message could be missed | Send a test message on launch day and check that it arrives | No |
| Images slow the projects section ("معرض كتابي") on phones | Large images can drop the phone score below 90 (F-05) | Compress images and use Astro's `<Image>` component; run Lighthouse on the section | No: common work, nothing unproven |
| Live project link breaks | If the live project goes offline, the F-02 link criterion fails in front of a client | Open the link before sending the portfolio to any client | No |

Nothing here is unproven, so there is no proof of concept.
