// Trattoria page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=603ff13b';
import { initTransitions } from './transition.js?v=89f4e104';
import { initBooking } from './booking.js?v=96f4413b';
import { initScenes } from './trattoria-scenes.js?v=438f34b1';
import { initMap } from './map.js?v=e12bdd2a';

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

if (motion) initScenes();
