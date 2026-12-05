# WCAG 2.2 A and AA audit

55 criteria: 21 pass, 0 fail, 21 needs you, 13 n/a

- Date: 2026-12-05. Built site served with `wrangler dev` on http://localhost:4322, `WCAG_WAIT=3000`.
- Pages (11): `/`, `/ar/`, `/en/`, `/ar/about/`, `/en/about/`, `/ar/contact/`, `/en/contact/`, `/ar/project/`, `/en/project/`, `/ar/project/bayt-al-qahwa/`, `/en/project/bayt-al-qahwa/`.
- Evidence: `wcag-audit/results.json`, `wcag-audit/shots/`. Two extra checks were made by hand (see 2.4.7 and 2.4.11): `wcag-audit/shots/verify-card-focused.png`, `verify-card-blurred.png`, `verify-en-project-card-focus.png`.
- Not audited: `/ar|en/project/portfolio/`, `/ar|en/project/html-web-project/`, `/ar|en/project/tag/*`, `/404`.

| Criterion | Who | Verdict | Evidence |
|---|---|---|---|
| 1.1.1 Non-text Content | judge | needs you (draft: pass) | axe: 0 violations on all 11 pages. The only images are the 3 project covers (`/covers/*.svg`), all `alt=""`. Each one sits next to the project title, which links to the same page, so decorative is fine. You confirm that the covers carry no information beyond the title. |
| 1.2.1 Audio-only and Video-only (Prerecorded) | you | n/a | `media` is empty on every page. |
| 1.2.2 Captions (Prerecorded) | you | n/a | `media` is empty on every page. |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) | you | n/a | `media` is empty on every page. |
| 1.2.4 Captions (Live) | you | n/a | No live streams; `media` is empty. |
| 1.2.5 Audio Description (Prerecorded) | you | n/a | `media` is empty on every page. |
| 1.3.1 Info and Relationships | judge | needs you (draft: pass) | axe is clean. Headings nest h1 > h2 > h3. The "How I work" steps are already an `<ol>` (the earlier candidate was wrong). Tool tags are a `<ul>` with `aria-label`. Each form field has a `<label for>`. |
| 1.3.2 Meaningful Sequence | judge | needs you (draft: pass) | DOM order matches the phone screenshots on AR (RTL) and EN. `ar-phone.png`, `en-project-phone-dark.png`. |
| 1.3.3 Sensory Characteristics | judge | needs you (draft: pass, fixed 2026-12-05) | Was: `/contact/` FAQ "Tap the button **above**". Now "Tap the WhatsApp button on this page" / "اضغط زر واتساب في هذه الصفحة" (`src/i18n/ui.ts`). No other position, shape or colour instructions found. |
| 1.3.4 Orientation | agent | pass | `orientation.sideways` false and `rotateMessage` false on all 11 pages (e.g. `shots/ar-landscape.png`). |
| 1.3.5 Identify Input Purpose | agent | pass | Name: `autocomplete="name"`. "Phone or email" takes either, so no single autocomplete token fits; that is allowed. Honeypot `company` is hidden, `autocomplete="off"`. |
| 1.4.1 Use of Color | judge | needs you (draft: pass) | axe link-in-text check is clean. Form errors are text plus `aria-invalid`. Candidate: the current nav item is marked by a tinted background (and `aria-current="page"`). Check that it reads as selected without colour. |
| 1.4.2 Audio Control | agent | pass | `media` is empty on every page; no autoplay audio. |
| 1.4.3 Contrast (Minimum) | agent | pass | axe `color-contrast`: 0 violations at rest in phone-light, phone-dark and desktop-light on all 11 pages. The only needs-review items are aria-hidden arrows and split-letter `div`s. Note: `tests/a11y.spec.ts` fails on `/ar/` and `/en/` because it runs axe before the intro animation ends (header at `opacity: 0.7`, ratios like 1.04:1). That is a test timing problem, not this criterion. |
| 1.4.4 Resize Text | agent | pass | `zoom.sideways` false on all pages, no offenders (e.g. `shots/en-contact-zoom200.png`). |
| 1.4.5 Images of Text | judge | needs you (draft: pass) | Covers checked in the SVG source: `bayt-al-qahwa.svg` has no text. `html-web-project.svg` has decorative tag names (html, head, body…), and `portfolio.svg` has a mock "ع / EN" switch. Both are decoration and carry no information the page needs. |
| 1.4.10 Reflow | agent | pass | At 320 px: `reflow.sideways` false, `scrollWidth` 320 on all 11 pages (e.g. `shots/ar-contact-320.png`). |
| 1.4.11 Non-text Contrast | judge | needs you (draft: pass, fixed 2026-12-05) | Was a fail: form field borders measured 1.48:1 (light) and about 1.7:1 (dark), and the fields have no fill, so the border is their only edge. Now `border-muted-foreground/75` on the contact fields only: 3.76:1 light, 4.78:1 dark, measured from screen pixels (`shots/fix-form-light.png`, `fix-form-dark.png`). Card focus ring: rust 2 px ring, visible. The toggle icon is foreground colour. Tag pills and icon-button outlines are not needed to identify the control (text or icon does). |
| 1.4.12 Text Spacing | agent | pass | `spacing.clipped` empty on all pages; `shots/en-contact-spacing.png` shows no clipped text. |
| 1.4.13 Content on Hover or Focus | agent | pass | `hover` empty on every page: no tooltips or `title` popups. |
| 2.1.1 Keyboard | agent | pass | `keyboard.unreachable` empty on all 11 pages. |
| 2.1.2 No Keyboard Trap | agent | pass | `keyboard.trap` null on all pages. No dialogs (the phone nav is always visible, with no menu dialog). |
| 2.1.4 Character Key Shortcuts | judge | n/a | No `keydown`, `keyup` or `keypress` listeners in `src/`. |
| 2.2.1 Timing Adjustable | judge | n/a | No timers in `src/`. The only redirect, `/` to `/ar/` or `/en/`, is instant (`location.replace`), not timed. |
| 2.2.2 Pause, Stop, Hide | judge | needs you (draft: pass) | No `repeat`, `yoyo`, `infinite` or marquee in `src/`. GSAP intro and scroll-reveal animations run once, and `motion.ts` honours `prefers-reduced-motion`. Check that no animation runs longer than 5 s. |
| 2.3.1 Three Flashes or Below Threshold | you | needs you | Watch the intro animation on `/ar/` and `/en/`, the scroll-reveal headings (split-letter `h2`s) on the project pages, and the page-transition morph when opening a project card. |
| 2.4.1 Bypass Blocks | agent | pass | `hasMain` true on all 11 pages. No skip link (`skipLink` false); a main landmark is enough, but a skip link would help keyboard users on phones. |
| 2.4.2 Page Titled | judge | needs you (draft: pass) | Titles: "نورالدين السالك الأزرق · معرض أعمالي", "عني · معرض أعمالي", "Contact me · My portfolio", "Bayt Al Qahwa · My portfolio", and so on. Each names the page, then the site. |
| 2.4.3 Focus Order | judge | needs you (draft: pass, fixed 2026-12-05) | Was: on `/ar/` desktop, Tab went logo, then the toggles on the far left, then back to the nav. Fixed in `Header.astro`: the source order is now logo, nav, then theme and language buttons, and Tab follows reading direction at 320, 390 and 1280 px in AR and EN (`shots/fix-header-*.png`). Check: at 320 px the header now takes 3 rows. |
| 2.4.4 Link Purpose (In Context) | judge | needs you (draft: pass, fixed 2026-12-05) | Link texts are clear. The language switch was just "ع" or "EN"; it is now announced as "EN (English)" and "ع (العربية)" (screen-reader-only text), with `lang` and `hreflang`. The name still starts with the visible text (2.5.3). |
| 2.4.5 Multiple Ways | judge | needs you (draft: pass) | Every page is reachable from the header nav, and project pages also from the home page list, the projects list and the tag filters. `sitemap.xml` exists, but it is for search engines. |
| 2.4.6 Headings and Labels | judge | needs you (draft: pass) | Headings describe their sections ("What I can build for you", "How I work", "What I learned"). Labels: "Name", "Phone or email", "What do you need?". |
| 2.4.7 Focus Visible | agent | pass | The script flagged project-card title links on `/ar/project/` and `/en/project/` (`invisible`, stops 15 to 17). That is a false positive: its crop covers only the title text, but the ring is on the whole card (`focus-within:ring-2`). Checked by hand: `verify-card-focused.png` shows a 2 px rust ring, `verify-card-blurred.png` has none. All other stops: `invisible` empty. |
| 2.4.11 Focus Not Obscured (Minimum) | agent | pass | The script flagged stops on 9 pages as `obscured` (e.g. "See the code on GitHub", the footer WhatsApp and Email links). That is a false positive from `scroll-behavior: smooth`: 120 ms after Tab the page is still scrolling. Checked by hand after scrolling settles: each one is in the viewport and `elementFromPoint` hits it (not the sticky header). |
| 2.5.1 Pointer Gestures | judge | n/a | No gesture, touch or drag code in `src/`. |
| 2.5.2 Pointer Cancellation | judge | needs you (draft: pass) | No `mousedown`, `pointerdown` or `touchstart` handlers in `src/`; links and buttons act on click. |
| 2.5.3 Label in Name | agent | pass | `labelInName` empty on every page. |
| 2.5.4 Motion Actuation | judge | n/a | No `devicemotion` or `deviceorientation` in `src/`. |
| 2.5.7 Dragging Movements | judge | n/a | Nothing draggable (no `draggable`, sliders or sortable lists). |
| 2.5.8 Target Size (Minimum) | agent | pass | `targets` empty on all pages (header buttons are 44 x 44). |
| 3.1.1 Language of Page | agent | pass | AR pages `lang="ar" dir="rtl"`, EN pages `lang="en" dir="ltr"`; `/` is `ar`/`rtl`. |
| 3.1.2 Language of Parts | judge | needs you (draft: pass) | Candidates: the language-switch link has `lang`. Arabic pages contain the tool names HTML, CSS, Astro, React, Tailwind and Java; product names are exempt. The hidden honeypot label "Company" is English on the AR page but is never shown or read. |
| 3.2.1 On Focus | agent | pass | `keyboard.navigated` null on all pages. |
| 3.2.2 On Input | agent | pass | Form fields have only a `change` handler that runs validation (`check(f)`). Nothing submits or navigates on input. Tag filters are links. |
| 3.2.3 Consistent Navigation | agent | pass | `navOrder` empty: same nav order (Home, Projects, About, Contact) on every page. |
| 3.2.4 Consistent Identification | judge | needs you (draft: pass) | The header link is "Contact" and body buttons say "Contact me", both to `/contact/`; the footer has WhatsApp and Email on every page. Check that you are happy with "Contact" and "Contact me" as one thing. |
| 3.2.6 Consistent Help | agent | pass | `help`: the contact link is in the header on all 11 pages, same position. |
| 3.3.1 Error Identification | judge | needs you (draft: pass) | Submitting empty shows a text error under each field ("This field is required." / "هذا الحقل مطلوب."), sets `aria-invalid`, links it by `aria-describedby`, and moves focus to the first invalid field. Try it on `/ar/contact/` and `/en/contact/`. |
| 3.3.2 Labels or Instructions | judge | needs you (draft: pass) | Every field has a visible label (`shots/en-contact-spacing.png`); no placeholder-only fields. |
| 3.3.3 Error Suggestion | judge | needs you (draft: pass, fixed 2026-12-05) | The phone/email error now gives an example: "Enter a valid phone number or email, like 0912345678 or name@example.com." / "…، مثل 0912345678 أو name@example.com.". "This field is required." is enough for empty fields. |
| 3.3.4 Error Prevention (Legal, Financial, Data) | judge | n/a | No payments or legal forms; only a contact form. |
| 3.3.7 Redundant Entry | judge | n/a | One single-step form; nothing is asked twice. |
| 3.3.8 Accessible Authentication (Minimum) | judge | n/a | No login. |
| 4.1.2 Name, Role, Value | agent | pass | axe: 0 violations on all 11 pages; `keyboard.unreachable` empty. |
| 4.1.3 Status Messages | judge | needs you (draft: pass for the markup) | Success box has `role="status"` and gets focus; send failure has `role="alert"`; field errors are not live but focus moves to them. **But the form cannot send on Cloudflare:** it POSTs Netlify Forms data to `/`, which returns 405, so every visitor gets the failure alert. That needs a new form backend (see notes). |

## Notes for the fix step

- Fixed 2026-12-05: `tests/a11y.spec.ts` ran axe mid intro animation. `playwright.config.ts` now uses `reducedMotion: "reduce"`, and the test waits until no inline opacity is below 1. All 11 tests pass.
- The phone full-page screenshots show large blank areas (home "My projects", the cards on `/en/project/`): scroll-reveal content never animates in during a full-page capture. Scroll through them yourself to confirm everything appears.
- The contact form posts Netlify Forms data (`netlify-honeypot`) to `/`, but the site deploys to Cloudflare, where that POST returns 405. Every submission shows the failure alert. It needs a backend: a Worker endpoint with an email service, or a hosted form service.
