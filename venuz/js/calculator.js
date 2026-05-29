/* ============================================
   PRICING CALCULATOR — calculator.js
   Slider interactivo: mueve → actualiza los 3
   valores en tiempo real (costo Calypso,
   costo equipo humano, ahorro mensual).
============================================ */

function formatCurrency(n) {
  if (n >= 1000000) return '$' + (n / 1000000).toFixed(1) + 'M';
  return '$' + n.toLocaleString();
}

function updateCalculator() {
  const slider  = document.getElementById('calc-slider');
  if (!slider) return;

  const rev      = parseInt(slider.value, 10);
  const calypso  = Math.round(rev * 0.05);          // 5%
  const humanLow = Math.round(rev * 0.15);           // 15%
  const humanHi  = Math.round(rev * 0.25);           // 25%
  const saveLow  = humanLow - calypso;
  const saveHi   = humanHi  - calypso;

  document.getElementById('calc-revenue').textContent     = formatCurrency(rev) + ' / month';
  document.getElementById('calc-calypso-cost').textContent = formatCurrency(calypso);
  document.getElementById('calc-human-cost').textContent   = formatCurrency(humanLow) + ' – ' + formatCurrency(humanHi);
  document.getElementById('calc-savings').textContent      = formatCurrency(saveLow)  + ' – ' + formatCurrency(saveHi);
}

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('calc-slider');
  if (slider) {
    slider.addEventListener('input', updateCalculator);
    updateCalculator(); // valor inicial
  }
});
