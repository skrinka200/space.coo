/* SPACE.CO – generativní ambientní hudba (Web Audio, bez souborů) */
(function () {
  const KEY = 'spaceco-music', VOL = 'spaceco-music-vol';
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  let on = get(KEY, 'on') !== 'off', vol = Math.min(1, Math.max(0, parseFloat(get(VOL, '0.5')))), ctx = null, master = null, timer = null, started = false;
  const ROOT = 110, SCALE = [0, 3, 5, 7, 10, 12, 15];                    // A mollová pentatonika+
  const CH = [[0, 7, 15], [-2, 5, 12], [-4, 3, 10], [-5, 2, 7]];        // pomalé akordy (půltóny)
  const f = (n) => ROOT * Math.pow(2, n / 12);
  let step = 0;
  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = .6;
    const dl = ctx.createDelay(1.5); dl.delayTime.value = .55; const fb = ctx.createGain(); fb.gain.value = .38;
    const wet = ctx.createGain(); wet.gain.value = .35;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(ctx.destination);
    master.connect(lp); lp.connect(comp); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(comp);
    master._lp = lp; return true;
  }
  function pad(freq, t, dur, g) {
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = freq; o.detune.value = det;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + dur * .45); a.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(a); a.connect(master); o.start(t); o.stop(t + dur + .1);
    }
  }
  function ping(freq, t) {
    const o = ctx.createOscillator(), a = ctx.createGain(); o.type = 'sine'; o.frequency.value = freq;
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.2, t + .02); a.gain.exponentialRampToValueAtTime(.0001, t + 1.8);
    o.connect(a); a.connect(master); o.start(t); o.stop(t + 2);
  }
  function bar() {
    if (!ctx || !on) return;
    const t = ctx.currentTime + .05, ch = CH[step++ % CH.length];
    master._lp.frequency.setTargetAtTime(600 + Math.random() * 700, t, 1.5);
    ch.forEach((n, i) => pad(f(n - (i === 0 ? 12 : 0)), t, 8.5, .1));
    for (let i = 0; i < 4; i++) if (Math.random() < .55) ping(f(SCALE[Math.floor(Math.random() * SCALE.length)] + 12 + (Math.random() < .3 ? 12 : 0)), t + i * 1.9 + Math.random() * .6);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime, want = on && !document.hidden ? vol * 1.8 : 0;
    master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(want, t, .8);
    if (on && !timer) { bar(); timer = setInterval(bar, 8000); }
    if (!on && timer) { clearInterval(timer); timer = null; }
  }
  function start() {                      // první uživatelský vstup odemkne audio
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    started = true; apply();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(e => document.addEventListener(e, () => { if (!started || (ctx && ctx.state === 'suspended')) start(); }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend && setTimeout(() => document.hidden && ctx.suspend(), 1500); else { ctx.resume(); } apply(); });
  window.SPACECO_MUSIC = {
    get on() { return on; }, get vol() { return vol; },
    toggle() { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} if (on) start(); apply(); return on; },
    setVol(v) { vol = Math.min(1, Math.max(0, v)); try { localStorage.setItem(VOL, String(vol)); } catch (e) {} apply(); }
  };
})();
