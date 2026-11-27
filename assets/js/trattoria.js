// Trattoria page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=b854f988';
import { initTransitions } from './transition.js?v=1215e000';
import { createFestoon } from './festoon.js?v=7cdb345b';
import { initBooking } from './booking.js?v=f2fbf338';
import { initScenes } from './trattoria-scenes.js?v=5a6c0a0b';
import { initMap } from './map.js?v=0e87aa2d';

const motion = motionAllowed();
if (motion) initSmoothScroll();

initTransitions();
initStatus();
initWhatsappLinks();
initBar();
initChapterWire();
initDrawer();
initAnchors();
initBooking();
initMap();

let festoon = null;
const canvas = document.querySelector('[data-festoon]');
if (canvas) {
  try {
    festoon = createFestoon(canvas, { still: !motion });
    if (!motion) festoon.lightUp();
  } catch (err) {
    console.warn('Festoon unavailable:', err);
  }
}

if (motion) {
  initScenes({ festoon });
}
