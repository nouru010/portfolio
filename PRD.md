# PRD: معرض كتابي

**Owner:** NOURDIN · **Date:** 30 November 2026

## 1. Problem

I want freelance web projects from small businesses, but I have nowhere to send a client that shows my work and lets them reach me. A business owner needs to see my work in Arabic or English on their phone and contact me in under a minute.

## 2. Users

| User | Who | What they need |
|---|---|---|
| Client (primary) | Local business owner in Libya (a cafe, clinic, training center or shop), not technical, on a phone, reads Arabic first | See my work and contact me quickly: can this person build what I need, and how do I reach them? |
| Client outside Libya | Reads English | Same goal, in English |
| Me (owner) | NOURDIN | Add a new item by adding one file, and read incoming messages |

## 3. Pages

Every page exists in Arabic (`/ar/...`, default, right to left) and English (`/en/...`, left to right).

| Page | Purpose |
|---|---|
| Home | Who I am, one line on what I build, links to the gallery and WhatsApp |
| معرض كتابي (gallery) | The items I have built, each with its title and image |
| About | Short background and how I work |
| Contact | Contact form and WhatsApp button |

## 4. Features

Each feature has an ID and acceptance criteria written as Given / When / Then.

### F-01 Arabic and English

- **AC-1. Given** a visitor opens the site root, **when** the page loads, **then** they land on `/ar/` and the page reads right to left.
- **AC-2. Given** a visitor is on any Arabic page, **when** they tap "EN", **then** the same page opens in English (`/ar/about` → `/en/about`) and reads left to right.
- **AC-3. Given** a visitor chose English, **when** they open the site root again later, **then** they land on `/en/`.
- **AC-4. Given** an Arabic page contains English words or numbers, **when** it is viewed on a 360px phone, **then** no text or icon appears in the wrong order or overlaps.

### F-02 Gallery (معرض كتابي)

- **AC-5. Given** the gallery page on a 360px-wide phone, **when** it loads, **then** every item shows its title and image, and the page does not scroll sideways.
- **AC-6. Given** I add one new item file, **when** the site is rebuilt, **then** the item appears in the gallery in both Arabic and English, with no change to the page layout.

### F-03 Contact form

- **AC-7. Given** the contact form, **when** it is sent empty, **then** each required field shows an error and nothing is sent.
- **AC-8. Given** the form is filled with a name, a phone or email, and a need picked from the list (website / online store / booking system / other), **when** it is sent, **then** "Thank you" shows in the page's language **and** the message arrives in my email with all three fields.
- **AC-9. Given** the "phone or email" field contains neither a valid phone number nor a valid email, **when** the form is sent, **then** that field shows an error.

### F-04 WhatsApp contact

- **AC-10. Given** any page, **when** a visitor taps the WhatsApp button, **then** WhatsApp opens a chat with my number, with a pre-filled greeting in the page's language.

### F-05 Works on a phone

- **AC-11. Given** any page on a 360px-wide screen in Chrome and Safari, **when** it loads, **then** there is no sideways scrolling and every button is easy to tap (at least 44px high).
- **AC-12. Given** the home page on a mobile connection, **when** it loads, **then** the Lighthouse mobile performance score is 90 or higher.

## 5. Data

| Item | Where it lives |
|---|---|
| Gallery items | One Markdown file per item, per language, in the repo |
| Page text | Translation files in the repo (Arabic and English) |
| Contact messages | Netlify Forms, forwarded to my email. Fields: name, phone or email, need, page language, date |
| Language choice | The visitor's browser (remembered locally) |

No database, no user accounts.

## 6. Stack

| Choice | Pick | Reason |
|---|---|---|
| Framework | Astro | Static pages load fast on phones, built-in Arabic and English routing, one Markdown file per item |
| Styling | Tailwind CSS | `rtl:` and `ltr:` variants handle both directions cleanly |
| Font | Chosen by me, e.g. IBM Plex Sans Arabic | Reads well in both languages, and not an AI default |
| Hosting | Netlify (free plan) | Free hosting, and Netlify Forms means no backend for the form |
| Domain | `*.netlify.app` now, own domain before sharing with clients | A custom domain looks professional for about $10–15/year |

## 7. Timeline

| Days | Work |
|---|---|
| 1–2 | Layout, both languages, mixed-direction test on a real phone |
| 3–4 | Gallery page, contact form, WhatsApp buttons |
| 5 | Test every criterion above on a real phone, then launch |

## 8. Out of scope

- Online payment (clients contact me; nothing is paid on the site)
- User accounts
- Admin panel or CMS (items are added as files in the repo, not from the website)
- Built-in PDF reader
- Blog
- Prices or packages
- Testimonials (add when I have a real one)
- CV download
- Any language other than Arabic and English

## 9. Risks

| Risk | Why it matters | What I do about it | POC? |
|---|---|---|---|
| Mixed Arabic and English text breaks the layout | Numbers, English words and icons inside Arabic text can appear in the wrong order | Build one mixed page on day 1 and check it on a real phone before building the rest | No: a day-1 check is enough |
| Images slow the gallery on phones | Large images can drop the phone score below 90 (AC-12) | Compress images, use Astro's `<Image>` component, run Lighthouse on the gallery | No: common work, nothing unproven |
| Few items in the gallery | The site may look new or empty | Design the gallery to look complete with only a few items, and add new ones as files when they are done | No |
| Form messages go to spam | A client message could be missed | Send a test message on launch day and check that it arrives | No |

**POC: not needed.** The project uses standard technology (Astro, Tailwind, Netlify Forms), and nothing in it is unproven.
