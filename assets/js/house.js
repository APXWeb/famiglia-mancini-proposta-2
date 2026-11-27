// Entry for the house pages built from houses.js (Il Ristorante, Pizzaria):
// the visit block, the shared reservation and the chrome. The page's own
// choreography is fetched only when motion is allowed.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=603ff13b';
import { initTransitions } from './transition.js?v=89f4e104';
import { currentHouse } from './houses.js?v=1a305453';
import { visitHtml } from './visit.js?v=1352f70a';
import { initBooking } from './booking.js?v=96f4413b';
import { initMap } from './map.js?v=e12bdd2a';

const motion = motionAllowed();
if (motion) initSmoothScroll();

const house = currentHouse();
const visit = document.querySelector('[data-visit]');
if (house && visit) visit.innerHTML = visitHtml(house);

initTransitions();
initWhatsappLinks();
initBar();
initChapterWire();
initDrawer();
initAnchors();
initBooking();
initMap();
initStatus();

if (motion) {
  import('./house-scenes.js?v=ccd8e482')
    .then(({ initScenes }) => initScenes())
    .catch((err) => {
      console.warn('Scenes unavailable:', err);
      document.documentElement.classList.remove('has-motion');
    });
}
