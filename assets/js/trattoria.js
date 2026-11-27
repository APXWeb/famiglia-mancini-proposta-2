// Trattoria page entry.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=b854f988';
import { initTransitions } from './transition.js?v=1215e000';
import { initBooking } from './booking.js?v=f2fbf338';
import { initScenes } from './trattoria-scenes.js?v=438f34b1';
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

if (motion) initScenes();
