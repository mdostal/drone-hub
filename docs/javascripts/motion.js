// Site motion, from the dostal-tools motion kit: the theme spreads from Material's palette button, the "14
// components" figure rolls once, and landing-page sections below the fold rise into place once. Every effect has a
// still end state and none runs under prefers-reduced-motion or <html data-motion="reduce">. Without this script the
// site shows the same end state.
import { themeWipe, odometer, whenVisible, reducedMotion } from './motion-kit.js';

// Material's palette toggle is a group of radios, each with a label that checks the next one. A change event
// makes Material set data-md-color-scheme on <body>. Do the same inside the wipe: for a click on the label, and
// for the keyboard (Enter, or the arrow keys, on the focused radio). Material's own handling stays as the fallback.
const palette = '[data-md-component="palette"]';
function wipeTo(input, from) {
  themeWipe(() => {
    input.checked = true;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, { from });
}
document.addEventListener('click', (event) => {
  const label = event.target instanceof Element ? event.target.closest(`${palette} label`) : null;
  const input = label && document.getElementById(label.getAttribute('for'));
  if (!input || input.checked) return;
  event.preventDefault();
  // A keyboard-made click reports 0,0: start from the button instead.
  wipeTo(input, event.clientX || event.clientY ? event : label);
}, true);
document.addEventListener('keydown', (event) => {
  const radio = event.target instanceof Element ? event.target.closest(`${palette} input[type="radio"]`) : null;
  if (!radio || !['Enter', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
  // The label on show points at the other scheme: that is the one to switch to.
  const shown = radio.form.querySelector('label:not([hidden])');
  const next = shown && document.getElementById(shown.getAttribute('for'));
  if (!next) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  wipeTo(next, shown);
  next.focus();
}, true);

function enhance() {
  const still = reducedMotion();
  document.querySelectorAll('[data-roll-from]').forEach((el) => {
    if (still || el.querySelector('.mk-odo')) return;
    const to = el.textContent.trim();
    // Zeros until the figure is on screen, then roll to the real count. Screen readers get the real count from the start.
    odometer(el, el.getAttribute('data-roll-from'), { from: el.getAttribute('data-roll-from') });
    el.querySelector('.mk-sr').textContent = to;
    whenVisible(el, () => odometer(el, to), { threshold: 0.6 });
  });
  // Only what starts below the fold waits, so nothing on the first screen ever blinks out.
  if (!still) {
    const below = [...document.querySelectorAll('[data-reveal]')].filter((el) => el.getBoundingClientRect().top > innerHeight);
    below.forEach((el) => el.classList.add('rv-wait'));
    below.forEach((el) => whenVisible(el, () => el.classList.replace('rv-wait', 'rv-in'), { threshold: 0.05 }));
    addEventListener('beforeprint', () => below.forEach((el) => el.classList.remove('rv-wait')));
  }
}

// navigation.instant swaps pages without a reload: Material's document$ fires on every page.
if (window.document$) window.document$.subscribe(enhance);
else enhance();
