/* ============================================
   STATS COUNTER — counter.js
============================================ */

const START_MESSAGES = 384535;
const START_REVENUE  = 101626;

/* Incrementos de revenue con probabilidad ponderada.
   Valores altos tienen menos probabilidad de salir. */
const REVENUE_INCREMENTS = [
  { value: 2.5,  weight: 35 },
  { value: 5,    weight: 28 },
  { value: 15,   weight: 20 },
  { value: 50,   weight: 10 },
  { value: 100,  weight: 5  },
  { value: 200,  weight: 2  },
];

function weightedRandom(options) {
  const total = options.reduce((sum, o) => sum + o.weight, 0);
  let r = Math.random() * total;
  for (const o of options) {
    r -= o.weight;
    if (r <= 0) return o.value;
  }
  return options[options.length - 1].value;
}

/* Anima suavemente de `from` a `to` en `duration` ms */
function animateTo(el, from, to, duration, formatter) {
  const start = performance.now();
  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = from + (to - from) * eased;
    el.textContent = formatter(current);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function formatMessages(n) { return Math.floor(n).toLocaleString(); }
function formatRevenue(n)  { return '$' + Math.floor(n).toLocaleString(); }

window.addEventListener('DOMContentLoaded', () => {
  const msgEl = document.getElementById('stat-messages');
  const revEl = document.getElementById('stat-revenue');
  if (!msgEl || !revEl) return;

  /* Animacion inicial desde 0 */
  animateTo(msgEl, 0, START_MESSAGES, 2000, formatMessages);
  animateTo(revEl, 0, START_REVENUE,  2000, formatRevenue);

  let currentMessages = START_MESSAGES;
  let currentRevenue  = START_REVENUE;

  /* Tick de revenue cada 15s con probabilidad ponderada */
  setInterval(() => {
    const inc  = weightedRandom(REVENUE_INCREMENTS);
    const next = currentRevenue + inc;
    animateTo(revEl, currentRevenue, next, 600, formatRevenue);
    currentRevenue = next;
  }, 15000);

  /* Tick de mensajes cada 15s, sube entre 8 y 12 */
  setInterval(() => {
    const inc  = Math.floor(Math.random() * 5) + 8;
    const next = currentMessages + inc;
    animateTo(msgEl, currentMessages, next, 800, formatMessages);
    currentMessages = next;
  }, 15000);
});
