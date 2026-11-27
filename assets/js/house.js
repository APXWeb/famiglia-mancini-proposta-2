// Entry for the house pages built from houses.js (Il Ristorante, Pizzaria):
// the visit block, the shared reservation and the chrome. The page's own
// choreography is fetched only when motion is allowed.
import { initSmoothScroll, motionAllowed } from './scroll.js?v=a751db77';
import { initStatus, initWhatsappLinks, initBar, initChapterWire, initDrawer, initAnchors } from './chrome.js?v=b854f988';
import { initTransitions } from './transition.js?v=1215e000';
import { currentHouse } from './houses.js?v=c1b08b18';
import { visitHtml } from './visit.js?v=c24987ed';
import { initBooking } from './booking.js?v=f2fbf338';
import { initMap } from './map.js?v=0e87aa2d';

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
