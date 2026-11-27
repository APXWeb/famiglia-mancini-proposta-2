// Famiglia Mancini page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=b854f988';
import { initTransitions } from './transition.js?v=1215e000';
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

// The choreography is only fetched when it will run.
if (motion) {
  import('./hub-scenes.js?v=9393d0b1')
    .then(({ initScenes }) => initScenes())
    .catch((err) => {
      console.warn('Scenes unavailable:', err);
      document.documentElement.classList.remove('has-motion');
    });
}
