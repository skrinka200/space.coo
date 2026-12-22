/* SPACE.CO · drobné animace rozhraní (čistě vizuální, nezasahuje do herní logiky) */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* Automatický úsporný režim pro slabší telefony: vypne blur, záři a nekonečné animace.
     Vynutit lze v adrese: ?fx=lite (úsporný) nebo ?fx=full (plný vzhled, smaže uložené nastavení). */
  const store = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const q = new URLSearchParams(location.search).get('fx');
  if (q === 'full') store('fxLite', null); else if (q === 'lite') store('fxLite', '1');
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  if (load('fxLite') === '1' || weak) root.classList.add('fx-lite');
  else if (q !== 'full') {
    let n = 0, t0 = 0;
    const step = t => {
      if (!t0) t0 = t; n++;
      if (t - t0 < 3000) return requestAnimationFrame(step);
      if (n / ((t - t0) / 1000) < 42) { root.classList.add('fx-lite'); store('fxLite', '1'); }
    };
    setTimeout(() => requestAnimationFrame(step), 1500);
  }
  if (reduce) return;
  const view = document.getElementById('view');

  /* 1) vstupní animace obrazovky při přepnutí záložky / stránky */
  let enterTimer;
  const enter = () => {
    if (!view) return;
    view.classList.remove('fx-enter'); void view.offsetWidth;
    view.classList.add('fx-enter');
    clearTimeout(enterTimer); enterTimer = setTimeout(() => view.classList.remove('fx-enter'), 700);
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-act="nav"], .tabs button, .catchips .chip, .inventory-filters .chip')) enter();
  }, true);

  /* 2) vlnka po klepnutí na tlačítka */
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('.btn, .chip, .tabs button');
    if (!el || el.disabled || el.classList.contains('off')) return;
    const r = el.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'fx-ripple'; s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px';
    el.appendChild(s); setTimeout(() => s.remove(), 650);
  }, {passive: true});

  /* 3) záblesk peněženky při změně peněz / tokenů */
  for (const id of ['hMoney', 'hTok']) {
    const node = document.getElementById(id); if (!node) continue;
    let last = node.textContent, t;
    new MutationObserver(() => {
      const now = node.textContent; if (now === last) return; last = now;
      const box = node.closest('.w'); if (!box) return;
      box.classList.remove('fx-bump'); void box.offsetWidth; box.classList.add('fx-bump');
      clearTimeout(t); t = setTimeout(() => box.classList.remove('fx-bump'), 600);
    }).observe(node, {childList: true, characterData: true, subtree: true});
  }
})();
