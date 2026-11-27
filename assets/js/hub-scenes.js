// Scroll choreography for the Famiglia Mancini page. Loaded only when motion
// is allowed; every element is visible and usable without it.

import { revealHeadings } from './reveal.js?v=3d12d618';

export function initScenes() {
  const { gsap, ScrollTrigger, SplitText } = window;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  entrance(gsap);
  document.documentElement.classList.add('motion-ready');
  entryExit(gsap);
  if (SplitText) {
    gsap.registerPlugin(SplitText);
    revealHeadings(gsap, SplitText, 'main h2.display, .foot__sign');
  }
  saga(gsap);
  doors(gsap);
  menus(gsap);
  street(gsap);
  reserveFlood(gsap);

  mm.add('(min-width: 900px)', () => sagaYears(gsap));

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* The facade comes out of the dark while the family name rises beside it. */
function entrance(gsap) {
  document.querySelectorAll('[data-entry-line]').forEach((line) => {
    const inner = document.createElement('span');
    inner.className = 'entry__line-inner';
    inner.append(...line.childNodes);
    line.append(inner);
  });
  const inners = document.querySelectorAll('.entry__line-inner');
  const fades = document.querySelectorAll('[data-entry-fade]');
  const photo = document.querySelector('[data-entry-media] img');
  gsap.set(inners, { yPercent: 110 });
  gsap.set(fades, { autoAlpha: 0, y: 24 });
  if (photo) gsap.set(photo, { autoAlpha: 0, scale: 1.06 });

  const tl = gsap.timeline({ delay: 0.15 });
  if (photo) tl.to(photo, { autoAlpha: 1, scale: 1, duration: 2.2, ease: 'expo.out' }, 0);
  tl.to(inners, { yPercent: 0, duration: 1.6, stagger: 0.16, ease: 'expo.out' }, 0.35)
    .to(fades, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, 0.9);
}

function entryExit(gsap) {
  const entry = document.querySelector('.entry');
  if (!entry) return;
  const scrub = { trigger: entry, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.entry__content', { yPercent: -18, autoAlpha: 0.1, ease: 'none', scrollTrigger: scrub });
  gsap.to('[data-entry-media]', { yPercent: 12, ease: 'none', scrollTrigger: { ...scrub } });
}

/* The painting opens from a window into the whole screen, then darkens so
   the story can be read over it. */
function saga(gsap) {
  const section = document.querySelector('.saga');
  const frame = section?.querySelector('[data-saga-frame]');
  if (!frame) return;
  const img = frame.querySelector('img');
  const shade = section.querySelector('[data-saga-shade]');
  gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true },
  })
    .fromTo(frame, { clipPath: 'inset(16% 18% 16% 18% round 4px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
    .fromTo(img, { scale: 1.25 }, { scale: 1.04, ease: 'none' }, 0)
    .fromTo(shade, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none' }, 0.4);

  // A slow drift across the street while the story is read.
  gsap.to(img, {
    xPercent: -4,
    ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
  });

  section.querySelectorAll('[data-saga-step] > *').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 82%', once: true },
    });
  });
}

/* Each year counts up from the one before as it arrives. */
function sagaYears(gsap) {
  const years = [...document.querySelectorAll('.saga__year')];
  years.forEach((el, i) => {
    const to = Number(el.textContent);
    const from = i ? Number(years[i - 1].textContent) : to - 6;
    const counter = { v: from };
    gsap.to(counter, {
      v: to,
      duration: 1.4,
      ease: 'expo.out',
      onUpdate: () => { el.textContent = String(Math.round(counter.v)); },
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    });
  });
}

/* The doors open upward one after the other, like shutters at opening time. */
function doors(gsap) {
  const list = document.querySelector('[data-doors]');
  if (!list) return;
  const items = list.querySelectorAll('.door');
  gsap.fromTo(items, { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 1.4,
    stagger: 0.14,
    ease: 'expo.inOut',
    scrollTrigger: { trigger: list, start: 'top 80%', once: true },
  });
  gsap.from(list.querySelectorAll('.door__no'), {
    yPercent: 30,
    autoAlpha: 0,
    duration: 1.2,
    stagger: 0.14,
    delay: 0.5,
    ease: 'expo.out',
    scrollTrigger: { trigger: list, start: 'top 80%', once: true },
  });
}

function menus(gsap) {
  document.querySelectorAll('.menus__item').forEach((item) => {
    gsap.from(item.children, {
      y: 32,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: item, start: 'top 85%', once: true },
    });
  });
}

/* The street is drawn first, then the houses take their places on it. */
function street(gsap) {
  const avenue = document.querySelector('[data-avenue]');
  if (!avenue) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: avenue, start: 'top 80%', once: true } });
  tl.fromTo(avenue, { '--draw': 0 }, { '--draw': 1, duration: 1.2, ease: 'expo.inOut' })
    .from(avenue.querySelectorAll('.avenue__house, .avenue__neighbour'), {
      autoAlpha: 0,
      y: (i, el) => (el.dataset.side === 'odd' ? -16 : 16),
      duration: 0.9,
      stagger: 0.1,
      ease: 'expo.out',
    }, 0.6);
}

/* The reservation floods in from below, in the colour of the chosen house. */
function reserveFlood(gsap) {
  const flood = document.querySelector('.reserve__flood');
  if (!flood) return;
  gsap.fromTo(flood, { clipPath: 'circle(0% at 50% 100%)' }, {
    clipPath: 'circle(150% at 50% 100%)',
    ease: 'none',
    scrollTrigger: { trigger: '.reserve', start: 'top 92%', end: 'top 25%', scrub: true },
  });
}
