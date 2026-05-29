/* ============================================
   FEATURES ANIMATION — features.js
============================================ */

/* ---- Loop Feature 1: two-layer window ---- */
function loopScene1(scene) {
  const chatLayer      = scene.querySelector('#feat1-chat');
  const fanBubble      = scene.querySelector('#feat1-fan');
  const triggerBlock   = scene.querySelector('#feat1-trigger');
  const calypsoMsg     = scene.querySelector('#feat1-calypso');
  const reasoningLayer = scene.querySelector('#feat1-reasoning');
  const rStatus        = scene.querySelector('#feat1-r-status');
  const rs1            = scene.querySelector('#feat1-rs1');
  const rs2            = scene.querySelector('#feat1-rs2');
  const rs3            = scene.querySelector('#feat1-rs3');
  const rMsg           = scene.querySelector('#feat1-r-msg');

  const PAUSE = 3500;

  function scrollReasoning() {
    setTimeout(() => { reasoningLayer.scrollTop = reasoningLayer.scrollHeight; }, 80);
  }

  function showSection(el) {
    el.style.display = '';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add('show');
      scrollReasoning();
    }));
  }

  function reset() {
    chatLayer.classList.remove('hidden');
    fanBubble.classList.remove('visible');
    if (triggerBlock) { triggerBlock.classList.remove('visible'); triggerBlock.classList.remove('clicking'); }
    calypsoMsg.classList.remove('visible');
    reasoningLayer.classList.remove('active');
    [rs1, rs2, rs3, rMsg].forEach(el => {
      el.classList.remove('show');
      el.style.display = 'none';
    });
    if (rStatus) rStatus.textContent = 'Analyzing...';
    reasoningLayer.style.scrollBehavior = 'auto';
    reasoningLayer.scrollTop = 0;
    reasoningLayer.style.scrollBehavior = '';
  }

  function runCycle() {
    reset();

    // 1. Fan message
    setTimeout(() => fanBubble.classList.add('visible'), 1000);

    // 2. Pequeño bloque ⚡ AI Reasoning aparece
    setTimeout(() => {
      if (triggerBlock) triggerBlock.classList.add('visible');
    }, 2400);

    // 2.5. Efecto click en el trigger block
    setTimeout(() => {
      if (triggerBlock) triggerBlock.classList.add('clicking');
    }, 3300);

    // 3. Transición a la ventana completa de reasoning
    setTimeout(() => {
      chatLayer.classList.add('hidden');
      reasoningLayer.scrollTop = 0; // forzar top antes de mostrar
      reasoningLayer.classList.add('active');
    }, 3800);

    // 4. Secciones aparecen una a una — 2s de gap para dar tiempo a leer
    setTimeout(() => showSection(rs1),   5000);
    setTimeout(() => showSection(rs2),   7000);
    setTimeout(() => showSection(rs3),   9000);
    setTimeout(() => showSection(rMsg), 11000);

    // 5. Transición de vuelta al chat
    setTimeout(() => {
      reasoningLayer.classList.remove('active');
      chatLayer.classList.remove('hidden');
    }, 13500);

    // 6. Calypso envía el mensaje
    setTimeout(() => calypsoMsg.classList.add('visible'), 14500);

    // 7. Reiniciar
    setTimeout(runCycle, 14500 + 800 + PAUSE);
  }

  runCycle();
}

/* ---- Loop genérico: chat con mensajes apareciendo uno a uno ---- */
function loopSceneChat(scene) {
  const chatBody = scene.querySelector('.chat-body');
  const animated = Array.from(scene.querySelectorAll('[data-delay]'));
  const PAUSE = 3500;

  function showEl(el) {
    el.style.display = '';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add('visible');
      setTimeout(() => { chatBody.scrollTop = chatBody.scrollHeight; }, 80);
    }));
  }

  function reset() {
    animated.forEach(el => {
      el.classList.remove('visible');
      el.style.display = 'none';
    });
    chatBody.style.scrollBehavior = 'auto';
    chatBody.scrollTop = 0;
    chatBody.style.scrollBehavior = '';
  }

  function runCycle() {
    reset();
    const delays = animated.map(el => parseInt(el.getAttribute('data-delay') || '0', 10));
    const maxDelay = Math.max(...delays);

    animated.forEach((el, i) => {
      setTimeout(() => showEl(el), delays[i] + 600);
    });

    setTimeout(runCycle, maxDelay + 600 + 400 + PAUSE);
  }

  runCycle();
}

/* ---- Animación estándar resto de features ---- */
function animateScene(scene) {
  const sceneNum = scene.getAttribute('data-scene');

  if (sceneNum === '1') { loopScene1(scene); return; }
  if (sceneNum === '2') { loopSceneChat(scene); return; }
  if (sceneNum === '3') { loopSceneChat(scene); return; }
  if (sceneNum === '4') { loopSceneChat(scene); return; }

  const animated = scene.querySelectorAll('[data-delay]');
  animated.forEach(el => {
    const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
    setTimeout(() => el.classList.add('visible'), delay);
  });

  const fill = (id, pct, delay) => {
    const el = scene.querySelector('#' + id);
    if (el) setTimeout(() => { el.style.width = pct; }, delay);
  };
  fill('bar-calypso',          '25%',  200);
  fill('bar-human',            '8%',   400);
  fill('bar-attention-calypso','100%', 600);
  fill('bar-attention-human',  '8%',   800);
}

/* ---- Observers ---- */
const sceneObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      animateScene(entry.target);
      sceneObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

const memoryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.memory-item[data-delay]').forEach(el => {
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(() => el.classList.add('visible'), delay);
      });
      memoryObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.feature-scene').forEach(el => sceneObserver.observe(el));
  document.querySelectorAll('.memory-panel').forEach(el => memoryObserver.observe(el));
});
