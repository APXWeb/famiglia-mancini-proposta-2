// Famiglia Mancini page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=b854f988';
import { initTransitions } from './transition.js?v=1215e000';
import { createFestoon } from './festoon.js?v=7cdb345b';
import { initBooking } from './booking.js?v=f2fbf338';
import { initStreet } from './street.js?v=b5a4a369';

const motion = motionAllowed();
if (motion) initSmoothScroll();

initTransitions();
initWhatsappLinks();
initBar();
initChapterWire();
initDrawer();
initAnchors();
initBooking();
initStreet();
initStatus();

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

// The choreography is only fetched when it will run.
if (motion) {
  import('./hub-scenes.js?v=05be49fc')
    .then(({ initScenes }) => initScenes({ festoon }))
    .catch((err) => {
      console.warn('Scenes unavailable:', err);
      document.documentElement.classList.remove('has-motion');
      festoon?.lightUp();
    });
}
