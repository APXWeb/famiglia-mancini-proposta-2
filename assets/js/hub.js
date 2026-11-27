// Famiglia Mancini page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=603ff13b';
import { initTransitions } from './transition.js?v=89f4e104';
import { initBooking } from './booking.js?v=96f4413b';
import { initStreet } from './street.js?v=47c0cc98';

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
