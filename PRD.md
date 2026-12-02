# PRD: معرض كتابي

**Owner:** NOURDIN · **Date:** 30 November 2026

## 1. Problem

I want freelance web projects from small businesses, but I have nowhere to send a client that shows my work and lets them reach me. A business owner needs to see my work in Arabic or English on their phone and contact me in under a minute.

## 2. Users

| User | Who | What they need |
|---|---|---|
| Client (primary) | Local business owner in Libya, not technical, on a phone, reads Arabic first | See my work and contact me quickly |
| Client outside Libya | Reads English | Same goal, in English |
| Me (owner) | NOURDIN | Add a new item by adding one file, and read incoming messages |

## 3. Pages

Every page exists in Arabic (`/ar/...`, default, right to left) and English (`/en/...`, left to right).

| Page | Purpose |
|---|---|
| Home | Who I am, what I build, links to the gallery and WhatsApp |
| معرض كتابي (gallery) | The items I have built, each with its title and image |
| About | Short background and how I work |
| Contact | Contact form and WhatsApp button |

## 4. Features

### F-01 Arabic and English

- **AC-1. Given** a visitor is on any Arabic page, **when** they tap "EN", **then** the same page opens in English (`/ar/about` → `/en/about`) and reads left to right.

### F-02 Gallery (معرض كتابي)

- **AC-2. Given** the gallery page on a 360px-wide phone, **when** it loads, **then** every item shows its title and image, and the page does not scroll sideways.
- **AC-3. Given** I add one new item file, **when** the site is rebuilt, **then** the item appears in the gallery in both Arabic and English, with no change to the page layout.

### F-03 Contact form

- **AC-4. Given** the contact form, **when** it is sent empty, **then** each required field shows an error and nothing is sent.
- **AC-5. Given** the form is filled with a name, a phone or email, and a need picked from the list, **when** it is sent, **then** "Thank you" shows in the page's language **and** the message arrives in my email with all three fields.

### F-04 WhatsApp contact

- **AC-6. Given** any page, **when** a visitor taps the WhatsApp button, **then** WhatsApp opens a chat with my number, with a pre-filled greeting in the page's language.

## 5. Data

| Item | Where it lives |
|---|---|
| Gallery items | One Markdown file per item, per language, in the repo |
| Page text | Translation files in the repo (Arabic and English) |
| Contact messages | Netlify Forms, forwarded to my email. Fields: name, phone or email, need |
| Language choice | The visitor's browser |

No database.

## 6. Out of scope

- Online payment
- User accounts
- Admin panel (items are added as files in the repo)
- Built-in PDF reader

## 7. Risks

| Risk | Why it matters | What I do about it |
|---|---|---|
| Mixed Arabic and English text breaks the layout | Numbers and English words inside Arabic text can appear in the wrong order | Check one mixed page on a real phone before building the rest |
| Images slow the gallery on phones | Large images make the page slow on mobile data | Compress images, use Astro's `<Image>` component, run Lighthouse on the gallery |
| Form messages go to spam | A client message could be missed | Send a test message on launch day and check that it arrives |

**POC: not needed.** The project uses standard technology (Astro, Tailwind, Netlify Forms), and nothing in it is unproven.
