// All the motion on the site except ScrollFloat (that one lives in ScrollFloat.astro).
// Layout.astro loads this once. The site moves between pages with Astro's ClientRouter,
// so instead of running at the top level, the work hangs on Astro's page events:
//
//   astro:before-preparation  the old page is still on screen: cover it (or remember a picture)
//   astro:after-swap          the new page is in the DOM: uncover it (or fly the picture in)
//   astro:page-load           the new page is ready: hero intro and scroll effects
//   astro:before-swap         the page is about to go: undo its scroll effects
//
// Tamakkan, Cycle 1: hero intro (heroIntro), page transition (curtainIn / after-swap),
//   picture from card to header (the "morph" entry).
// Tamakkan, Cycle 2: SplitText masked heading (heroIntro), scroll interaction
//   (heroDrift, coverParallax, cardReveal). Scroll effects move only transform and opacity.
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const conditions = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
};

/** How the next page arrives. Set while leaving a page, read when the new one is swapped in. */
type Entry =
  | { kind: 'fade' }
  | { kind: 'curtain'; sign: number }
  | { kind: 'morph'; slug: string; from: DOMRect };

let entry: Entry | null = null;
let playIntro = true; // the very first load always plays the hero intro
let introDelay = 0;
let page: gsap.MatchMedia | null = null;

const main = () => document.querySelector('main') as HTMLElement;
const curtain = () => document.querySelector('[data-curtain]') as HTMLElement;

/* ───────────── Leaving a page ───────────── */

document.addEventListener('astro:before-preparation', (event) => {
  const ev = event as TransitionBeforePreparationEvent;
  // Same page (only the #hash changed): no transition.
  if (ev.from.pathname === ev.to.pathname) return;

  const load = ev.loader;

  // Reduced motion, or a click on a project filter tag (/project/ -> /project/tag/astro/):
  // a plain quick fade. A full curtain on every filter click would feel heavy.
  if (reduceMotion.matches || ev.sourceElement?.closest('[data-filter-link]')) {
    entry = { kind: 'fade' };
    ev.loader = async () => {
      await Promise.all([load(), gsap.to(main(), { opacity: 0, duration: 0.2 })]);
    };
    return;
  }

  // The clay panel wipes in the reading direction: from the right in English, from the left
  // in Arabic. Going back (browser Back) wipes the other way, so the motion plays both ways.
  const rtl = document.documentElement.dir === 'rtl';
  const sign = (rtl ? -1 : 1) * (ev.direction === 'back' ? -1 : 1);
  const mark = ev.to.pathname.startsWith('/ar') ? 'ن' : 'N';

  // A project picture that could fly to the next page: the one in the clicked card,
  // or the header picture when we are on a project page.
  const source =
    ev.sourceElement?.closest('[data-project]')?.querySelector<HTMLElement>('[data-cover]') ??
    document.querySelector<HTMLElement>('[data-cover-head]');

  ev.loader = async () => {
    if (source) {
      await load();
      const slug = source.dataset.cover ?? '';
      if (ev.newDocument.querySelector(`[data-cover="${slug}"]`)) {
        entry = { kind: 'morph', slug, from: source.getBoundingClientRect() };
        return;
      }
      entry = { kind: 'curtain', sign };
      await curtainIn(sign, mark);
      return;
    }
    entry = { kind: 'curtain', sign };
    await Promise.all([load(), curtainIn(sign, mark)]);
  };
});

/** Cover the page: the panel slides across while the old page is pushed the same way. */
function curtainIn(sign: number, mark: string) {
  const panel = curtain();
  const label = panel.querySelector('[data-curtain-mark]') as HTMLElement;
  label.textContent = mark;
  return gsap
    .timeline()
    .set(panel, { display: 'flex', xPercent: 100 * sign })
    .to(main(), { x: -60 * sign, opacity: 0.4, duration: 0.5, ease: 'power2.in' }, 0)
    .to(panel, { xPercent: 0, duration: 0.55, ease: 'power3.inOut' }, 0)
    .fromTo(label, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' }, 0.3);
}

/* ───────────── Arriving on a page ───────────── */

document.addEventListener('astro:after-swap', () => {
  const e = entry;
  entry = null;
  playIntro = !!e && e.kind !== 'fade';
  introDelay = 0;
  if (!e) return;

  if (e.kind === 'fade') {
    gsap.fromTo(main(), { opacity: 0 }, { opacity: 1, duration: 0.25, clearProps: 'opacity' });
    return;
  }

  if (e.kind === 'curtain') {
    const panel = curtain();
    gsap
      .timeline()
      .to(panel.firstElementChild, { opacity: 0, x: -40 * e.sign, duration: 0.2, ease: 'power2.in' })
      .to(panel, { xPercent: -100 * e.sign, duration: 0.6, ease: 'power3.inOut' }, 0.05)
      .set(panel, { clearProps: 'display,transform' })
      .set(panel.firstElementChild, { clearProps: 'opacity,transform' });
    introDelay = 0.3;
    if (!hasHero()) enter(around(main(), null), 0.3);
    return;
  }

  // Stretch: the project picture grows from its card into the project page header (and
  // shrinks back into its card on the way back). FLIP: measure where it was (First) and where
  // it is now (Last), jump it back to the old place with a transform (Invert), then let the
  // transform go to zero (Play). Only transform changes, so it stays smooth.
  const target = document.querySelector<HTMLElement>(`[data-cover="${e.slug}"]`);
  const to = target?.getBoundingClientRect();
  const onScreen = !!to && to.bottom > 0 && to.top < innerHeight;
  if (target && to && onScreen) {
    const card = target.closest<HTMLElement>('[data-project]');
    if (card) gsap.set(card, { overflow: 'visible' }); // cards clip their content; let it fly in
    gsap.fromTo(
      target,
      {
        x: e.from.left - to.left,
        y: e.from.top - to.top,
        scale: e.from.width / to.width,
        transformOrigin: '0 0',
        zIndex: 30,
      },
      {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.inOut',
        clearProps: 'transform,zIndex',
        onComplete: () => {
          if (card) gsap.set(card, { clearProps: 'overflow' });
        },
      },
    );
  }
  introDelay = 0.2;
  enter(around(main(), onScreen ? target : null), 0.35);
});

const hasHero = () => !!document.querySelector('[data-hero-title]');

/** The blocks of a page, without the hero and without (but around) the flying picture. */
function around(root: Element, keep: Element | null, out: Element[] = []): Element[] {
  for (const child of root.children) {
    if (child.querySelector('[data-hero-title]')) continue;
    if (keep && child.contains(keep)) {
      if (child !== keep) around(child, keep, out);
    } else out.push(child);
  }
  // One wrapper (like <article>)? Step inside so its parts can arrive one after another.
  if (!keep && out.length === 1 && out[0].children.length > 1) return [...out[0].children];
  return out;
}

function enter(items: Element[], delay: number) {
  if (!items.length) return;
  gsap.from(items, {
    y: 24,
    opacity: 0,
    duration: 0.6,
    delay,
    ease: 'power3.out',
    stagger: { amount: 0.3 },
    clearProps: 'transform,opacity',
  });
}

/* ───────────── The page itself ───────────── */

document.addEventListener('astro:page-load', () => {
  let intro = playIntro;
  const delay = introDelay;
  playIntro = true;
  introDelay = 0;

  page = gsap.matchMedia();
  page.add(conditions, (ctx) => {
    const reduce = !!ctx.conditions?.reduce;
    const title = document.querySelector<HTMLElement>('[data-hero-title]');
    if (title && intro) {
      intro = false; // once per visit, even if the motion setting changes later
      heroIntro(title, reduce, delay);
    }
    // The progress bar only reports where you are, so it stays even with reduced motion
    // (without the smoothing, so it never lags behind the scrollbar).
    readingProgress(reduce);
    if (reduce) return; // reduced motion: nothing else is tied to the scrollbar, the page stays still
    heroDrift();
    coverParallax();
    cardReveal();
    const undoStory = projectStory();
    // A pin adds scroll space, so everything below it must measure again, top to bottom.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return undoStory;
  });
});

document.addEventListener('astro:before-swap', () => {
  page?.revert(); // kills this page's ScrollTriggers and puts split text back
  page = null;
});

/**
 * Cycle 1, exercise 1: the hero arrives in steps on one timeline.
 * Cycle 2 stretch: SplitText cuts the name into words, each inside a mask (a box with
 * overflow: clip), and each word rises out of its mask. Words, not letters, so Arabic
 * letters stay joined. aria: 'auto' gives the heading an aria-label with the full name and
 * hides the pieces, so a screen reader reads it as one line.
 */
function heroIntro(title: HTMLElement, reduce: boolean, delay: number) {
  const hero = title.closest('[data-hero]') ?? title;
  const parts = hero.querySelectorAll('[data-hero-part], [data-hero-ctas] > *');
  const tl = gsap.timeline({ delay, defaults: { ease: 'power3.out' } });

  if (reduce) {
    tl.from([title, ...parts], { opacity: 0, duration: 0.5, stagger: 0.05, clearProps: 'opacity' });
    return;
  }

  const split = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'hero-word', aria: 'auto' });
  if (!delay) tl.from('header', { y: -16, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' });
  tl.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.09, ease: 'power4.out' }, 0.1).from(
    parts,
    { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: 'transform,opacity' },
    '-=0.55',
  );
}

/* Cycle 2, exercise 2: a layered scroll, the kind many studio portfolios use. The hero drifts
   up and fades as you leave it, each project picture slides inside its frame slower than the
   page (parallax), and cards below the screen rise in when they reach it and sink back when
   you scroll up. All scrubbed or reversible, so every part plays both ways. */

function heroDrift() {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;
  gsap.to(hero, {
    yPercent: -12,
    opacity: 0.15,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
}

function coverParallax() {
  for (const img of document.querySelectorAll<HTMLElement>('[data-cover-img]')) {
    gsap.fromTo(
      img,
      { yPercent: -7, scale: 1.16 }, // scaled up so the frame never shows an edge
      {
        yPercent: 7,
        scale: 1.16,
        ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }
}

/** A clay line across the top that fills from 0 to 100% as you scroll the page. */
function readingProgress(reduce: boolean) {
  const bar = document.querySelector('[data-progress]');
  if (!bar) return;
  gsap.fromTo(
    bar,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: reduce ? true : 0.3 },
    },
  );
}

/**
 * Project page: the "What I built" picture and points stay pinned on screen while you
 * scroll, and the points arrive one by one, with a counter (1 / 2, 2 / 2) and the picture
 * slowly zooming. Scrolling up takes them away again in reverse.
 */
function projectStory() {
  const story = document.querySelector<HTMLElement>('[data-story]');
  if (!story) return;
  const points = story.querySelectorAll('[data-story-point]');
  const count = story.querySelector<HTMLElement>('[data-story-count]');
  const total = points.length;
  const show = (n: number) => {
    if (count) count.textContent = `${n} / ${total}`;
  };
  if (count) count.hidden = false;
  show(1);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: story,
      start: 'center center', // pin when the story sits in the middle of the screen
      end: `+=${total * 60}%`, // and keep it there for 60% of a screen per point
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => show(Math.min(total, Math.floor(self.progress * total) + 1)),
    },
  });
  tl.fromTo(story.querySelector('[data-story-img]'), { scale: 1 }, { scale: 1.15, ease: 'none', duration: total }, 0);
  points.forEach((point, i) => {
    tl.from(point, { y: 40, opacity: 0, duration: 0.8, ease: 'power2.out' }, i);
  });

  return () => {
    if (count) count.hidden = true; // reduced motion switched on: back to the plain list
  };
}

function cardReveal() {
  // Only cards that start below the screen; cards already in view are simply there.
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project]')].filter(
    (card) => !card.hidden && card.getBoundingClientRect().top > innerHeight,
  );
  if (!cards.length) return;
  gsap.killTweensOf(cards); // a page-arrival fade may still be running on them
  gsap.set(cards, { y: 60, opacity: 0 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', overwrite: true }),
    onLeaveBack: (batch) =>
      gsap.to(batch, { y: 60, opacity: 0, duration: 0.4, ease: 'power2.in', overwrite: true }),
  });
}
