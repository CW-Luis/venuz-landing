/* ============================================
   FAQ ACCORDION — faq.js
   Click en pregunta → expande respuesta.
   Click de nuevo → cierra.
   Solo una respuesta abierta a la vez.
============================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = btn.classList.contains('open');

      // Cierra todos
      document.querySelectorAll('.faq-question.open').forEach(q => {
        q.classList.remove('open');
        q.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
      });

      // Abre el clickeado (si estaba cerrado)
      if (!isOpen) {
        btn.classList.add('open');
        answer.classList.add('open');
      }
    });
  });
});
