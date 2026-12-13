/* SPACE.CO – vektorové obrázky předmětů a lodí (kreslené kódem, bez externích souborů) */
(function () {
  const P = (d, extra = '') => `<path d="${d}" ${extra}/>`;
  const hi = d => `<path d="${d}" fill="#fff" opacity=".35"/>`;
  const lo = d => `<path d="${d}" fill="#000" opacity=".28"/>`;
  // glyfy 32×32; fill = barva předmětu (c)
  const G = {
    lump: c => `<g fill="${c}"><path d="M5 19 8 10l8-4 9 3 3 9-4 8-10 2-8-4z"/>${hi('M8 10l8-4 3 5-6 3z')}${lo('M28 18l-4 8-10 2 6-8z')}</g>`,
    rock: c => `<g fill="${c}"><path d="M4 22 9 11l8-3 8 4 4 10-5 4H9z"/>${hi('M9 11l8-3 2 6-7 2z')}${lo('M29 22l-5 4H9l9-6z')}<path d="M14 14l-2 6M21 13l2 5" stroke="#000" stroke-opacity=".3" fill="none"/></g>`,
    shard: c => `<g fill="${c}"><path d="M16 3l7 10-3 16h-8L9 13z"/>${hi('M16 3l-7 10 5 2z')}${lo('M23 13l-3 16h-6z')}</g>`,
    gem: c => `<g fill="${c}"><path d="M9 6h14l6 8-13 15L3 14z"/>${hi('M9 6h14l-3 8H12z')}${lo('M29 14 16 29l4-15z')}<path d="M3 14h26M12 14l4 15 4-15" stroke="#000" stroke-opacity=".25" fill="none"/></g>`,
    ice: c => `<g fill="${c}"><path d="M8 8l8-5 8 5v12l-8 9-8-9z"/>${hi('M8 8l8-5 8 5-8 5z')}${lo('M24 8v12l-8 9v-16z')}</g>`,
    crystal: c => `<g fill="${c}"><path d="M6 27 11 10l4 17zM13 27l5-22 5 22zM21 27l3-13 4 13z"/>${hi('M18 5l-3 12 3-1zM11 10l-2 9 3-3z')}</g>`,
    flask: c => `<g><path d="M12 4h8v8l7 14a2 2 0 0 1-2 3H7a2 2 0 0 1-2-3l7-14z" fill="none" stroke="${c}" stroke-width="2"/><path d="M8.5 20h15l3 6a1 1 0 0 1-1 1.5H6.5a1 1 0 0 1-1-1.5z" fill="${c}"/><circle cx="14" cy="23" r="1.6" fill="#fff" opacity=".5"/><circle cx="19" cy="21.5" r="1.2" fill="#fff" opacity=".5"/></g>`,
    drop: c => `<g fill="${c}"><path d="M16 3C11 11 7 15 7 20a9 9 0 0 0 18 0c0-5-4-9-9-17z"/>${hi('M12 14c-2 3-3 5-2 8 0-3 1-5 4-8z')}</g>`,
    atom: c => `<g fill="none" stroke="${c}" stroke-width="1.8"><ellipse cx="16" cy="16" rx="13" ry="5"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="3" fill="${c}"/></g>`,
    rad: c => `<g fill="${c}"><circle cx="16" cy="16" r="3"/><path d="M16 4a12 12 0 0 1 10.4 6L19 14.5a4 4 0 0 0-3-2z"/><path d="M26.4 22A12 12 0 0 1 16 28v-8.5a4 4 0 0 0 3-5z" transform="rotate(0)"/><path d="M5.6 22A12 12 0 0 1 5.6 10L13 14.5a4 4 0 0 0 0 3z" transform="rotate(0)"/></g>`,
    ingot: c => `<g fill="${c}"><path d="M3 22 8 11h16l5 11z"/>${hi('M8 11h16l-2 4H10z')}${lo('M3 22h26v3H3z')}</g>`,
    plate: c => `<g fill="${c}"><path d="M4 10l16-4 8 4v13l-16 4-8-4z"/>${hi('M4 10l16-4 8 4-16 4z')}${lo('M28 10v13l-16 4V14z')}<circle cx="9" cy="20" r="1.2" fill="#000" opacity=".4"/><circle cx="22" cy="19" r="1.2" fill="#000" opacity=".4"/></g>`,
    cable: c => `<g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M5 25c0-12 8-4 12-10s-2-9 3-10 7 8 7 14"/><path d="M5 25v3M27 19v5" stroke-width="4"/></g>`,
    chip: c => `<g fill="${c}"><rect x="8" y="8" width="16" height="16"/><g stroke="${c}" stroke-width="2">${[11,16,21].map(v=>`<path d="M${v} 4v4M${v} 24v4M4 ${v}h4M24 ${v}h4"/>`).join('')}</g><rect x="12" y="12" width="8" height="8" fill="#000" opacity=".45"/></g>`,
    battery: c => `<g fill="${c}"><rect x="6" y="9" width="18" height="15" rx="1"/><rect x="24" y="14" width="3" height="5"/><rect x="9" y="12" width="5" height="9" fill="#000" opacity=".4"/><rect x="15" y="12" width="5" height="9" fill="#000" opacity=".25"/></g>`,
    tool: c => `<g fill="${c}"><path d="M22 3a6 6 0 0 0-5 8L5 23a3 3 0 0 0 4 4l12-12a6 6 0 0 0 8-5l-4 3-4-1-1-4z"/></g>`,
    solar: c => `<g fill="${c}"><path d="M3 8h26l-3 14H6z"/><path d="M11 8 9 22M16 8v14M21 8l2 14M4.5 15h23" stroke="#000" stroke-opacity=".45" fill="none"/><path d="M16 22v5M10 28h12" stroke="${c}" stroke-width="2"/></g>`,
    medkit: c => `<g><rect x="4" y="9" width="24" height="17" rx="2" fill="${c}"/><path d="M12 9V6h8v3" fill="none" stroke="${c}" stroke-width="2"/><path d="M14 13h4v3h3v4h-3v3h-4v-3h-3v-4h3z" fill="#fff"/></g>`,
    food: c => `<g fill="${c}"><path d="M5 17h22a11 8 0 0 1-22 0z"/><path d="M8 14c0-4 4-5 8-5s8 1 8 5z"/>${hi('M8 14c0-3 3-4 6-4z')}<path d="M10 9c1-3 3-2 3-5" stroke="${c}" fill="none" stroke-width="1.6"/></g>`,
    fuel: c => `<g fill="${c}"><rect x="7" y="9" width="15" height="19" rx="2"/><path d="M12 9V6h5v3M22 12l4 2v9" stroke="${c}" stroke-width="2" fill="none"/><path d="M13 14l4 4-4 4" stroke="#000" stroke-opacity=".5" stroke-width="2" fill="none"/></g>`,
    jewel: c => `<g fill="${c}"><circle cx="16" cy="19" r="8" fill="none" stroke="${c}" stroke-width="3"/><path d="M12 5h8l3 4-7 7-7-7z"/>${hi('M12 5h8l-2 4h-4z')}</g>`,
    rod: c => `<g fill="${c}"><rect x="12" y="3" width="8" height="26" rx="2"/><rect x="12" y="9" width="8" height="3" fill="#000" opacity=".45"/><rect x="12" y="20" width="8" height="3" fill="#000" opacity=".45"/>${hi('M13 5h2v22h-2z')}</g>`,
    cpu: c => `<g fill="${c}"><rect x="7" y="7" width="18" height="18" rx="2"/><g stroke="${c}" stroke-width="2">${[11,16,21].map(v=>`<path d="M${v} 3v4M${v} 25v4M3 ${v}h4M25 ${v}h4"/>`).join('')}</g><path d="M11 21v-6l5-5 5 5v6z" fill="#000" opacity=".5"/></g>`,
    blob: c => `<g fill="${c}"><path d="M6 20c-2-6 3-12 9-12 4-3 11 0 11 7 3 4 0 11-7 11-3 3-11 2-13-6z"/>${hi('M10 12c2-3 6-3 8-2-3 0-6 1-8 2z')}</g>`,
    glass: c => `<g><path d="M6 6h20v20H6z" fill="${c}" opacity=".35"/><path d="M6 6h20v20H6z" fill="none" stroke="${c}" stroke-width="2"/><path d="M10 22 22 10M10 27 27 10" stroke="#fff" stroke-opacity=".7" stroke-width="2"/></g>`,
    composite: c => `<g fill="${c}"><path d="M4 12 16 5l12 7-12 7z"/><path d="M4 17l12 7 12-7M4 22l12 7 12-7" fill="none" stroke="${c}" stroke-width="2.4"/>${hi('M4 12 16 5l6 3.5-12 7z')}</g>`,
    board: c => `<g><rect x="4" y="6" width="24" height="20" rx="1" fill="${c}"/><path d="M8 12h6l3 4h7M8 20h5M18 21h6" stroke="#000" stroke-opacity=".55" stroke-width="1.6" fill="none"/><circle cx="8" cy="12" r="1.6" fill="#000" opacity=".55"/><circle cx="24" cy="16" r="1.6" fill="#000" opacity=".55"/></g>`,
    fiber: c => `<g fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M4 8c8 0 8 8 14 8s6-8 10-8M4 14c8 0 8 8 14 8s6-8 10-8M4 20c8 0 8 8 14 8s6-8 10-8"/></g>`,
    capacitor: c => `<g fill="${c}"><rect x="9" y="4" width="14" height="20" rx="3"/><path d="M13 24v5M19 24v5" stroke="${c}" stroke-width="2.4"/><rect x="9" y="8" width="14" height="3" fill="#000" opacity=".4"/>${hi('M11 6h2v16h-2z')}</g>`,
    gear: c => `<g fill="${c}"><path d="M14 3h4l1 4 3 1 3-2 3 3-2 3 1 3 4 1v4l-4 1-1 3 2 3-3 3-3-2-3 1-1 4h-4l-1-4-3-1-3 2-3-3 2-3-1-3-4-1v-4l4-1 1-3-2-3 3-3 3 2 3-1z"/><circle cx="16" cy="16" r="5" fill="#000" opacity=".5"/></g>`,
    cell: c => `<g fill="${c}"><rect x="6" y="9" width="20" height="14" rx="7"/><circle cx="16" cy="16" r="3.2" fill="#000" opacity=".5"/></g>`,
    wire: c => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M4 22 12 8l5 12 5-12 6 14"/><circle cx="4" cy="22" r="2" fill="${c}"/><circle cx="28" cy="22" r="2" fill="${c}"/></g>`,
    gel: c => `<g fill="${c}"><path d="M7 14h18l-2 14H9z"/><rect x="11" y="6" width="10" height="8" rx="1"/>${hi('M10 17h3v8h-3z')}<circle cx="19" cy="21" r="2" fill="#fff" opacity=".5"/></g>`,
    drill: c => `<g fill="${c}"><path d="M13 3h6l1 4h-8z"/><path d="M12 7h8l-1 6h-6zM13 13h6l-1 6h-4zM14 19h4l-2 10z"/>${hi('M13 7h2l-1 6h-1z')}<path d="M10 9h12M11 15h10" stroke="#000" stroke-opacity=".35"/></g>`,
    generator: c => `<g fill="${c}"><rect x="4" y="8" width="24" height="17" rx="2"/><path d="M18 11l-6 6h4l-2 5 7-7h-4z" fill="#000" opacity=".55"/><rect x="8" y="25" width="4" height="3"/><rect x="20" y="25" width="4" height="3"/></g>`,
    laser: c => `<g fill="${c}"><rect x="3" y="12" width="14" height="8" rx="1"/><rect x="17" y="14" width="6" height="4"/><path d="M23 16h6" stroke="${c}" stroke-width="2"/><path d="M26 10l3 6-3 6" stroke="${c}" stroke-width="2" fill="none"/></g>`,
    leaf: c => `<g fill="${c}"><path d="M5 27C4 12 13 4 27 4c0 14-7 22-20 22z"/><path d="M6 26C12 17 17 13 23 9" stroke="#000" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>`,
    reactor: c => `<g><circle cx="16" cy="16" r="12" fill="none" stroke="${c}" stroke-width="2.4"/><circle cx="16" cy="16" r="6" fill="${c}"/><path d="M16 2v5M16 25v5M2 16h5M25 16h5" stroke="${c}" stroke-width="2.4"/><circle cx="16" cy="16" r="2.4" fill="#fff" opacity=".7"/></g>`,
    shield: c => `<g fill="${c}"><path d="M16 3 27 7v8c0 7-5 12-11 15C10 27 5 22 5 15V7z"/>${hi('M16 3 5 7v8c0 3 1 6 3 8 0-8 3-16 8-20z')}</g>`,
    cargo: c => `<g fill="${c}"><path d="M4 10 16 4l12 6v13l-12 6-12-6z"/><path d="M4 10l12 6 12-6M16 16v13" stroke="#000" stroke-opacity=".4" fill="none" stroke-width="1.6"/>${hi('M4 10 16 4l12 6-12 6z')}</g>`,
    weapon: c => `<g fill="${c}"><path d="M16 2l3 11h10l-8 6 3 10-8-6-8 6 3-10-8-6h10z"/>${hi('M16 2l3 11-3 3-3-3z')}</g>`,
    robot: c => `<g fill="${c}"><rect x="8" y="9" width="16" height="13" rx="2"/><rect x="13" y="4" width="6" height="5"/><rect x="5" y="12" width="3" height="7"/><rect x="24" y="12" width="3" height="7"/><rect x="11" y="22" width="3" height="6"/><rect x="18" y="22" width="3" height="6"/><circle cx="13" cy="15" r="2" fill="#000" opacity=".6"/><circle cx="19" cy="15" r="2" fill="#000" opacity=".6"/></g>`,
    warp: c => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M16 16m0 0a2 2 0 0 1 4 0 5 5 0 0 1-8 0 9 9 0 0 1 14 0 13 13 0 0 1-22 0"/><circle cx="16" cy="16" r="1.4" fill="${c}"/></g>`,
    qcore: c => `<g><path d="M16 2 28 9v14l-12 7L4 23V9z" fill="none" stroke="${c}" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="${c}"/><circle cx="16" cy="16" r="2.4" fill="#fff"/><path d="M16 2v8M4 23l8-4M28 23l-8-4" stroke="${c}" stroke-width="1.6"/></g>`
  };
  // přiřazení id -> glyf
  const MAP = {
    stone:'rock', coal:'rock', graphite:'rock', obsidian:'shard', ice:'ice', cryonite:'ice', diamond:'gem', silicon:'crystal', lithium:'crystal', ropadium:'gem',
    iron:'lump', copper:'lump', aluminum:'lump', titanium:'lump', gold:'lump', platinum:'lump', cobalt:'lump', nickel:'lump', tungsten:'lump', iridium:'lump', osmium:'lump',
    uranium:'rad', helium3:'atom', xenon:'atom', water:'drop', oxygen:'flask', coolant:'flask',
    food:'food', fuel:'fuel', iron_plate:'plate', steel:'ingot', cable:'cable', chip:'chip', alloy:'ingot', medkit:'medkit', battery:'battery', tool:'tool', solar:'solar', li_battery:'battery',
    jewel:'jewel', fuel_rod:'rod', cpu:'cpu', polymer:'blob', glass:'glass', composite:'composite', circuit_board:'board', nanofiber:'fiber', capacitor:'capacitor', servo:'gear',
    isotope_cell:'cell', iridium_wire:'wire', cryo_gel:'gel', drill:'drill', generator:'generator', mlaser:'laser', hydro:'leaf', reactor:'reactor', shield:'shield', robot:'robot', warp:'warp', qcore:'qcore'
  };
  function itemArt(id, it) {
    const lvl = /^(shield|cargo|weapon)_l(\d+)$/.exec(id);
    let g = MAP[id], extra = '';
    if (lvl) { g = lvl[1]; extra = `<text x="30" y="30" text-anchor="end" font-size="11" font-weight="800" fill="#fff" stroke="#000" stroke-width="2.4" paint-order="stroke" font-family="monospace">${lvl[2]}</text>`; }
    if (!g || !G[g]) g = it.t === 'ruda' ? 'lump' : 'cargo';
    return `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">${G[g](it.c || '#ccc')}${extra}</svg>`;
  }
  // loď podle Mk: tvar se zvětšuje a přibývají křídla a motory
  function shipArt(mk, color, role) {
    const c = color || '#ff5a00', t = mk >= 16 ? 5 : Math.min(5, Math.ceil(mk / 3));
    const eng = mk >= 16 ? 4 : mk >= 10 ? 3 : mk >= 5 ? 2 : 1;
    let s = `<g fill="${c}">`;
    if (t >= 2) s += `<path d="M16 12 3 ${22 + (t > 3 ? 4 : 0)}l${t > 2 ? 3 : 1} 3 13-6zM16 12l13 ${10 + (t > 3 ? 4 : 0)}-${t > 2 ? 3 : 1} 3-13-6z" opacity=".85"/>`;
    s += `<path d="M16 2c3 4 5 10 5 17l-2 5h-6l-2-5c0-7 2-13 5-17z"/>`;
    s += `<path d="M16 2c-3 4-5 10-5 17l2 5h3z" fill="#fff" opacity=".28"/>`;
    s += `<path d="M16 8c1.6 0 2.4 1.5 2.4 3.4S17.6 14 16 14s-2.4-1.1-2.4-2.6S14.400 8 16 8z" fill="#000" opacity=".6"/>`;
    if (t >= 3) s += `<path d="M13 18h6M13.600 21h4.800" stroke="#000" stroke-opacity=".4" fill="none"/>`;
    const xs = eng === 1 ? [16] : eng === 2 ? [13, 19] : eng === 3 ? [11, 16, 21] : [9.5, 13.2, 18.8, 22.5];
    xs.forEach(x => { s += `<rect x="${x - 1.4}" y="24" width="2.8" height="3" fill="${c}"/><path d="M${x - 1.2} 27h2.4L${x} 31z" fill="#ffd27a"/>`; });
    if (role === 'defense') s += `<path d="M16 15l3 1.500v3l-3 2-3-2v-3z" fill="#fff" opacity=".8"/>`;
    if (role === 'mining') s += `<path d="M14 2h4v3h-4z" fill="#fff" opacity=".85"/>`;
    return `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">${s}</g></svg>`;
  }
  window.SPACECO_ART = { itemArt, shipArt };

  // ikona hry: přebarví nahranou ikonu podle zvolené barvy rozhraní
  const srcCache = {};
  function loadIcon(size) {
    return srcCache[size] || (srcCache[size] = new Promise((res, rej) => {
      const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = `./icon-${size}.png`;
    }));
  }
  async function tinted(size, hex) {
    const im = await loadIcon(size), c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0, size, size);
    const d = x.getImageData(0, 0, size, size), p = d.data;
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    for (let i = 0; i < p.length; i += 4) {
      const t = Math.min(1, Math.max(p[i], p[i + 1], p[i + 2]) / 255);   // jas = míra „rakety“ proti černému pozadí
      p[i] = r * t; p[i + 1] = g * t; p[i + 2] = b * t; p[i + 3] = 255;
    }
    x.putImageData(d, 0, 0); return c.toDataURL('image/png');
  }
  let busy = 0;
  async function recolorIcons() {
    const hex = (window.SPACECO_THEME && SPACECO_THEME.accent) || '#ff5a00', my = ++busy;
    try {
      const [u192, u512] = await Promise.all([tinted(192, hex), tinted(512, hex)]);
      if (my !== busy) return; SPACECO_ART.lastIcon = u192;
      document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(l => { l.href = u192; });
      document.querySelectorAll('.bootlogo,.gameicon').forEach(i => { i.src = u512; });
      const base = new URL('./', location.href).href;
      const man = { name: 'SPACE.CO', short_name: 'SPACE.CO', description: 'Vesmírné objednávky, těžba, craft a obchod mezi planetami',
        start_url: base + 'index.html', scope: base, display: 'standalone', orientation: 'portrait', background_color: '#000000', theme_color: '#000000',
        icons: [{ src: u192, sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: u512, sizes: '512x512', type: 'image/png', purpose: 'any' }] };
      const url = URL.createObjectURL(new Blob([JSON.stringify(man)], { type: 'application/manifest+json' }));
      const lm = document.querySelector('link[rel="manifest"]'); if (lm) lm.href = url;
    } catch (e) { /* např. file:// – zůstane původní ikona */ }
  }
  window.SPACECO_ART.recolorIcons = recolorIcons;
  if (window.SPACECO_THEME) {
    const orig = SPACECO_THEME.set; SPACECO_THEME.set = function (c) { orig.call(SPACECO_THEME, c); recolorIcons(); };
  }
  recolorIcons();
})();
