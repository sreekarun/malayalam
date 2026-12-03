/* Anonymous usage counts with GoatCounter (https://www.goatcounter.com).
 *
 * GoatCounter sets no cookies and stores no personal data, so no consent banner is needed.
 * Its script is loaded from index.html with automatic counting turned off, because the app's
 * routes live after the "#" (#/lesson/1), which GoatCounter would otherwise ignore. Instead
 * the app reports each screen and a few events itself. Nothing is counted on localhost.
 */

interface GoatCounter {
  count: (vars: { path: string; title?: string; event?: boolean }) => void;
}
declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

type Hit = { path: string; title?: string; event?: boolean };
const queue: Hit[] = [];
let waiting = 0;

/** Send a hit, or hold it until the async script has loaded (giving up after about 10 seconds). */
function send(hit: Hit) {
  const gc = window.goatcounter;
  if (gc?.count) {
    gc.count(hit);
    return;
  }
  queue.push(hit);
  if (waiting) return;
  let tries = 0;
  waiting = window.setInterval(() => {
    const ready = window.goatcounter;
    if (ready?.count || ++tries > 40) {
      window.clearInterval(waiting);
      waiting = 0;
      const hits = queue.splice(0);
      if (ready?.count) hits.forEach((h) => ready.count(h));
    }
  }, 250);
}

/** Count a screen, e.g. "/lesson/1". */
export function trackPage(path: string) {
  send({ path, title: document.title });
}

/** Count an event, e.g. "game/picture/finished". Keep names short and free of personal data. */
export function trackEvent(name: string, title?: string) {
  send({ path: name, title: title ?? name, event: true });
}
