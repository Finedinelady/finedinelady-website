/* Finedinelady — shared behaviour for every page. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const D = window.FDL || {};
  /* ---------- navigation ---------- */
  const page = document.body.dataset.page;
  /* the real Michelin star only appears on the Michelin page itself;
     everywhere else (food guides, favourites, services) we use our own sparkle mark */
  const STAR = page === 'michelin' ? 'assets/img/ster.png' : 'assets/img/sparkle.svg';
  const stars = (n) => `<span class="stars" aria-label="${n} Michelin star${n > 1 ? "s" : ""}">${('<img src="' + STAR + '" alt="" width="18" height="18">').repeat(n)}</span>`;
  $$('[data-nav]').forEach((a) => { if (a.dataset.nav === page) a.setAttribute('aria-current', 'page'); });
  const menuBtn = $('.menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open'); menuBtn.setAttribute('aria-expanded', false); menuBtn.focus();
      }
    });
  }
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- reveal on scroll ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* ---------- counters ---------- */
  const R = D.restaurants || [];
  const count = {
    total: R.length,
    countries: new Set(R.map((r) => r.k)).size,
    three: R.filter((r) => r.s === 3).length,
    two: R.filter((r) => r.s === 2).length
  };
  $$('[data-count]').forEach((el) => (el.textContent = count[el.dataset.count]));

  /* ---------- home: three-star teaser ---------- */
  const teaser = $('#three-stars');
  if (teaser) {
    teaser.innerHTML = R.filter((r) => r.s === 3).map((r) =>
      `<li><span class="t-name">${esc(r.n)}</span><span class="t-city">${esc(r.c)}, ${esc(D.countries[r.k])}</span>${stars(r.s)}</li>`).join('');
  }

  /* ---------- Michelin list ---------- */
  const list = $('#mlist');
  if (list) {
    const state = { k: 'ALL', s: 0, q: '' };
    /* only list a country here once it actually has a starred restaurant —
       e.g. Curaçao has a food guide but no Michelin stars (yet), so it stays
       off this page without needing to remove it from D.countries, which the
       food guides page still relies on for its own country labels */
    const order = Object.keys(D.countries).filter((k) => R.some((r) => r.k === k));
    const cWrap = $('#mcountries'), sWrap = $('#mstars'), q = $('#msearch'), out = $('#mresult');
    const chip = (val, label, on, extra = '') => `<button type="button" class="chip" data-v="${val}" aria-pressed="${on}">${label}${extra}</button>`;
    const drawChips = () => {
      cWrap.innerHTML = chip('ALL', 'All countries', state.k === 'ALL', ` <span class="n">${R.length}</span>`) +
        order.map((k) => chip(k, esc(D.countries[k]), state.k === k, ` <span class="n">${R.filter((r) => r.k === k).length}</span>`)).join('');
      sWrap.innerHTML = chip(0, 'All stars', state.s === 0) + [3, 2, 1].map((n) => chip(n, stars(n), state.s === n)).join('');
    };
    const draw = () => {
      const term = state.q.trim().toLowerCase();
      const rows = R.filter((r) => (state.k === 'ALL' || r.k === state.k) && (!state.s || r.s === state.s) &&
        (!term || (r.n + ' ' + r.c).toLowerCase().includes(term)));
      out.textContent = rows.length === R.length ? `${R.length} restaurants` : `${rows.length} of ${R.length} restaurants`;
      if (!rows.length) { list.innerHTML = '<p class="empty">Not on my list yet. Send me a tip and I might book a table.</p>'; return; }
      list.innerHTML = order.filter((k) => rows.some((r) => r.k === k)).map((k) => {
        const g = rows.filter((r) => r.k === k).sort((a, b) => b.s - a.s || a.n.localeCompare(b.n));
        return `<section class="m-group${g.length > 12 ? ' wide' : ''}"><h3 class="m-country">${esc(D.countries[k])}<span>${g.length}</span></h3><ul class="m-rows">` +
          g.map((r) => `<li class="m-row">${stars(r.s)}<span class="m-name">${r.review ? `<a href="${esc(r.review)}" target="_blank" rel="noopener">${esc(r.n)}</a>` : esc(r.n)}${r.green ? ' <span class="green" title="Green star">green star</span>' : ''}</span><span class="m-city">${esc(r.c)}</span></li>`).join('') +
          '</ul></section>';
      }).join('');
    };
    cWrap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.k = b.dataset.v; drawChips(); draw(); });
    sWrap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.s = +b.dataset.v; drawChips(); draw(); });
    q.addEventListener('input', () => { state.q = q.value; draw(); });
    drawChips(); draw();
  }

  /* ---------- food guides with illustrated map ---------- */
  const guide = $('#guide');
  let guideSelect = null;
  if (guide) {
    const G = D.guides, C = D.categories, keys = Object.keys(G);
    const countries = [...new Set(keys.map((k) => G[k].country))];
    const tabs = $('#gtabs');
    const cityLabel = $('#gCityLabel');
    const ctabs = $('#gcountries');
    const citySection = $('#gCitySection');
    const is3d = document.body.dataset.three === 'on';
    /* a direct link to a known city (e.g. #delft) skips straight to it; otherwise
       the visitor picks a country first, and the city choice only appears after that */
    const linkedCity = keys.includes(location.hash.slice(1)) ? location.hash.slice(1) : null;
    let city = linkedCity;
    let country = linkedCity ? G[linkedCity].country : null;
    let hidden = new Set(); let active = null; let spin = -14;

    /* real coordinates -> illustrated map (viewBox 1000 x 800).
       Every guide now gets its own hand-drawn map, calibrated to a fixed box
       and built from real streets, water and landmarks near its spots.
       A city with no box of its own (e.g. a brand-new "coming soon" guide)
       falls back to a plain auto-framed map until it gets one. */
    const delftBbox = [4.34673, 4.37028, 52.0062, 52.0178]; // lngMin, lngMax, latMin, latMax
    const hagueBbox = [4.296, 4.330, 52.064, 52.090];
    const curacaoBbox = [-69.17, -68.74, 11.95, 12.40];
    const londonBbox = [-0.205, -0.068, 51.4935, 51.5305];
    const donostiaBbox = [-2.030, -1.900, 43.258, 43.333];
    const ibizaBbox = [1.14, 1.58, 38.80, 39.16];
    const CITY_BBOX = { delft: delftBbox, thehague: hagueBbox, curacao: curacaoBbox, london: londonBbox, donostia: donostiaBbox, ibiza: ibizaBbox };
    const autoBbox = (g) => {
      const mapped = g.spots.filter((s) => !s.offmap && !s.pinPos);
      const lats = mapped.map((s) => s.lat), lngs = mapped.map((s) => s.lng);
      const latMin = Math.min(...lats), latMax = Math.max(...lats), lngMin = Math.min(...lngs), lngMax = Math.max(...lngs);
      const latPad = (latMax - latMin) * 0.3 || 0.01, lngPad = (lngMax - lngMin) * 0.3 || 0.01;
      return [lngMin - lngPad, lngMax + lngPad, latMin - latPad, latMax + latPad];
    };
    /* a standalone projector for a fixed box, used to hand-build each city's
       static map artwork once, independent of whichever city is live */
    const projFor = (bbox) => {
      const [LNG0, LNG1, LAT0, LAT1] = bbox;
      const Pf = (lat, lng) => [((lng - LNG0) / (LNG1 - LNG0)) * 1000, ((LAT1 - lat) / (LAT1 - LAT0)) * 800];
      const ptf = (lat, lng) => Pf(lat, lng).map((v) => v.toFixed(0)).join(' ');
      return { P: Pf, pt: ptf };
    };
    let P = (lat, lng) => [((lng - 4.34673) / 0.02355) * 1000, ((52.0178 - lat) / 0.0116) * 800];
    const setMapFor = (key) => {
      const [LNG0, LNG1, LAT0, LAT1] = CITY_BBOX[key] || autoBbox(G[key]);
      P = (lat, lng) => [((lng - LNG0) / (LNG1 - LNG0)) * 1000, ((LAT1 - lat) / (LAT1 - LAT0)) * 800];
    };
    const pt = (lat, lng) => P(lat, lng).map((v) => v.toFixed(0)).join(' ');
    const compass = `<g class="m-compass" transform="translate(940 60)"><circle r="22"/><path d="M0 -15 L6 4 L0 0 L-6 4 Z"/><text y="38" text-anchor="middle">N</text></g>`;
    /* small landmark glyphs reused across the region-scale maps: a hill/peak and
       a tiny chapel silhouette, both filled in the same tan as the other m-mark
       footprints so they read as "notable point" rather than a pin */
    const peak = (x, y, big) => `<path d="M${x - (big ? 22 : 14)},${y + 10} L${x - 4},${y - (big ? 24 : 15)} L${x + 4},${y - (big ? 10 : 6)} L${x + (big ? 22 : 14)},${y + 10} Z"/>`;
    const chapel = (x, y) => `<path d="M${x - 9},${y + 10} L${x - 9},${y - 2} L${x},${y - 13} L${x + 9},${y - 2} L${x + 9},${y + 10} Z"/><rect x="${x - 1.5}" y="${y - 20}" width="3" height="8"/>`;
    const plainMap = `<rect width="1000" height="800" class="m-paper"/>${compass}`;

    const { P: Pd, pt: ptd } = projFor(delftBbox);
    const delftMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-street">
        <path d="M${ptd(52.0150, 4.3460)} L${ptd(52.0138, 4.3725)}"/><path d="M${ptd(52.0098, 4.3460)} L${ptd(52.0090, 4.3725)}"/>
        <path d="M${ptd(52.0182, 4.3605)} L${ptd(52.0048, 4.3622)}"/><path d="M${ptd(52.0182, 4.3520)} L${ptd(52.0048, 4.3528)}"/>
        <path d="M${ptd(52.0182, 4.3650)} L${ptd(52.0048, 4.3700)}"/>
      </g>
      <g class="m-water">
        <path class="ring" d="M${ptd(52.0172, 4.3530)} L${ptd(52.0170, 4.3660)} Q${ptd(52.0170, 4.3686)} ${ptd(52.0160, 4.3686)} L${ptd(52.0068, 4.3690)} Q${ptd(52.0056, 4.3690)} ${ptd(52.0056, 4.3668)} L${ptd(52.0058, 4.3528)} Q${ptd(52.0058, 4.3504)} ${ptd(52.0070, 4.3504)} L${ptd(52.0160, 4.3502)} Q${ptd(52.0172, 4.3502)} ${ptd(52.0172, 4.3530)} Z"/>
        <path d="M${ptd(52.0175, 4.3540)} Q${ptd(52.0128, 4.3546)} ${ptd(52.0100, 4.3552)} T${ptd(52.0058, 4.3561)}"/>
        <path d="M${ptd(52.0162, 4.3568)} L${ptd(52.0118, 4.3571)} L${ptd(52.0056, 4.3574)}"/>
        <path d="M${ptd(52.0106, 4.3627)} Q${ptd(52.0090, 4.3645)} ${ptd(52.0071, 4.3668)}"/>
        <path d="M${ptd(52.0130, 4.3596)} L${ptd(52.0130, 4.3640)}"/>
      </g>
      <g class="m-place">
        <rect x="${Pd(52.0120, 4.3578)[0]}" y="${Pd(52.0120, 4.3578)[1]}" width="${Pd(0, 4.3608)[0] - Pd(0, 4.3578)[0]}" height="${Pd(52.0113, 0)[1] - Pd(52.0120, 0)[1]}"/>
        <rect x="${Pd(52.0115, 4.3615)[0]}" y="${Pd(52.0115, 4.3615)[1]}" width="30" height="20"/>
      </g>
      <g class="m-mark">
        <circle cx="${Pd(52.01207, 4.36093)[0]}" cy="${Pd(52.01207, 4.36093)[1]}" r="9"/>
        <circle cx="${Pd(52.01295, 4.35517)[0]}" cy="${Pd(52.01295, 4.35517)[1]}" r="9"/>
        <rect x="${Pd(52.0068, 4.3560)[0]}" y="${Pd(52.0068, 4.3560)[1]}" width="56" height="16"/>
        <circle cx="${Pd(52.00715, 4.36669)[0]}" cy="${Pd(52.00715, 4.36669)[1]}" r="10"/>
      </g>
      <g class="m-label">
        <text x="${Pd(52.0118, 4.3593)[0]}" y="${Pd(52.0118, 4.3593)[1]}" text-anchor="middle">Markt</text>
        <text x="${Pd(52.0124, 4.3612)[0]}" y="${Pd(52.0124, 4.3612)[1]}">Nieuwe Kerk</text>
        <text x="${Pd(52.0134, 4.3550)[0]}" y="${Pd(52.0134, 4.3550)[1]}" text-anchor="end">Oude Kerk</text>
        <text x="${Pd(52.0064, 4.3560)[0]}" y="${Pd(52.0064, 4.3560)[1]}" text-anchor="end">Station</text>
        <text x="${Pd(52.0066, 4.3672)[0]}" y="${Pd(52.0066, 4.3672)[1]}">Oostpoort</text>
        <text x="${Pd(52.0104, 4.3626)[0]}" y="${Pd(52.0104, 4.3626)[1]}">Beestenmarkt</text>
        <text x="${Pd(52.0176, 4.3540)[0]}" y="${Pd(52.0176, 4.3540)[1]}" class="canal">Singel</text>
        <text x="${Pd(52.0160, 4.3528)[0]}" y="${Pd(52.0160, 4.3528)[1]}" class="canal" transform="rotate(84 ${ptd(52.0160, 4.3528).replace(' ', ' ')})">Oude Delft</text>
      </g>
      ${compass}`;

    const { pt: pth } = projFor(hagueBbox);
    const hagueMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-park"><rect x="665" y="150" width="190" height="110"/></g>
      <g class="m-street">
        <path d="M${pth(52.0803, 4.3115)} L${pth(52.0845, 4.3210)}"/>
        <path d="M${pth(52.0824, 4.3095)} L${pth(52.0803, 4.3135)}"/>
        <path d="M${pth(52.0838, 4.3150)} L${pth(52.0838, 4.3195)}"/>
      </g>
      <g class="m-water">
        <path class="ring" d="M${pth(52.0810, 4.3110)} L${pth(52.0810, 4.3140)} L${pth(52.0798, 4.3140)} L${pth(52.0798, 4.3110)} Z"/>
      </g>
      <g class="m-place">
        <rect x="${pth(52.0828, 4.3122).split(' ')[0]}" y="${pth(52.0828, 4.3122).split(' ')[1]}" width="34" height="22"/>
      </g>
      <g class="m-mark">
        <circle cx="${pth(52.0824, 4.3131).split(' ')[0]}" cy="${pth(52.0824, 4.3131).split(' ')[1]}" r="9"/>
        <circle cx="${pth(52.0799, 4.3132).split(' ')[0]}" cy="${pth(52.0799, 4.3132).split(' ')[1]}" r="9"/>
      </g>
      <g class="m-label">
        <text x="${pth(52.0820, 4.3160).split(' ')[0]}" y="${pth(52.0820, 4.3160).split(' ')[1]}">Lange Voorhout</text>
        <text x="${pth(52.0829, 4.3112).split(' ')[0]}" y="${pth(52.0829, 4.3112).split(' ')[1]}" text-anchor="end">Noordeinde</text>
        <text x="${pth(52.0798, 4.3095).split(' ')[0]}" y="${pth(52.0798, 4.3095).split(' ')[1]}" text-anchor="end" class="canal">Hofvijver</text>
        <text x="${pth(52.0860, 4.3210).split(' ')[0]}" y="${pth(52.0860, 4.3210).split(' ')[1]}">Malieveld</text>
        <text x="${pth(52.0841, 4.3178).split(' ')[0]}" y="${pth(52.0841, 4.3178).split(' ')[1]}">Denneweg</text>
      </g>
      ${compass}`;

    /* Curacao's island outline, hand-drawn as a plain polygon (no curve guesswork)
       and checked point-by-point against every real spot in the guide so none of
       them end up offshore. Willemstad's bay is the one real indent; the rest of
       the coast is kept generous on purpose. */
    const curacaoMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-water">
        <path class="ring" d="M23,9 L244,178 L372,249 L488,302 L628,329 L767,356 L884,391 L965,444 L1023,551 L1000,658 L884,702 L744,684 L628,640 L535,604 L488,578 L523,542 L551,516 L581,533 L586,560 L558,587 L488,604 L372,613 L256,587 L163,533 L93,444 L47,320 L28,178 Z"/>
      </g>
      <g class="m-street">
        <path d="M500,585 L620,575"/>
        <path d="M540,605 L540,545"/>
      </g>
      <g class="m-place"><rect x="618" y="590" width="30" height="18"/></g>
      <g class="m-mark">
        ${peak(280, 230)}
        <circle cx="558" cy="560" r="9"/>
      </g>
      <g class="m-label">
        <text x="558" y="605" text-anchor="middle">Willemstad</text>
        <text x="40" y="60">Westpunt</text>
        <text x="280" y="268" text-anchor="middle">Christoffelberg</text>
        <text x="733" y="640">Jan Thiel</text>
      </g>
      ${compass}`;

    const { pt: ptl } = projFor(londonBbox);
    const londonMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-park"><rect x="177" y="412" width="220" height="180"/></g>
      <g class="m-water">
        <path d="M${ptl(51.5010, -0.1246)} Q${ptl(51.5057, -0.1170)} ${ptl(51.5106, -0.1037)} T${ptl(51.5055, -0.0754)}"/>
      </g>
      <g class="m-label">
        <text x="${ptl(51.5128, -0.1416).split(' ')[0]}" y="${(+ptl(51.5128, -0.1416).split(' ')[1] - 48)}" text-anchor="middle">Mayfair</text>
        <text x="${ptl(51.5143, -0.0824).split(' ')[0]}" y="${ptl(51.5143, -0.0824).split(' ')[1]}" text-anchor="end">The City</text>
        <text x="${ptl(51.5073, -0.1657).split(' ')[0]}" y="${ptl(51.5073, -0.1657).split(' ')[1]}" text-anchor="middle">Hyde Park</text>
        <text x="${ptl(51.5057, -0.1170).split(' ')[0]}" y="${ptl(51.5057, -0.1170).split(' ')[1]}" class="canal">River Thames</text>
      </g>
      ${compass}`;

    /* Donostia's La Concha bay, also hand-drawn as a plain validated polygon:
       the coastline stays close to the top of the frame (the sea is a thin band
       up there) so the whole restaurant cluster around the bay sits safely on land. */
    const donostiaMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-water">
        <path d="M0,0 L146,139 L246,64 L346,75 L420,35 L520,20 L620,55 L731,32 L1000,0"/>
      </g>
      <g class="m-street">
        <path d="M300,110 L400,100"/>
        <path d="M350,130 L350,90"/>
      </g>
      <g class="m-mark">
        ${peak(135, 187)}
        ${chapel(350, 112)}
        <circle cx="350" cy="80" r="9"/>
      </g>
      <g class="m-label">
        <text x="346" y="150" text-anchor="middle" class="canal">La Concha</text>
        <text x="350" y="60" text-anchor="middle">Parte Vieja</text>
        <text x="135" y="215" text-anchor="middle">Monte Igeldo</text>
        <text x="373" y="78" text-anchor="middle">Monte Urgull</text>
        <text x="169" y="258" text-anchor="end">Antiguo</text>
        <text x="623" y="150">Gros</text>
      </g>
      ${compass}`;

    /* Ibiza's silhouette, same validated-polygon approach, including Es Vedra
       (the famous rock islet off the south-west coast) as a small peak glyph. */
    const ibizaMap = `
      <rect width="1000" height="800" class="m-paper"/>
      <g class="m-water">
        <path class="ring" d="M750,67 L852,111 L920,222 L927,356 L905,444 L868,533 L905,589 L868,644 L777,700 L636,722 L500,711 L364,689 L216,667 L125,644 L114,578 L148,500 L193,444 L261,422 L330,411 L352,389 L325,356 L348,311 L420,267 L511,222 L602,178 L670,122 L716,89 Z"/>
      </g>
      <g class="m-street">
        <path d="M630,545 L700,575"/>
        <path d="M666,590 L666,535"/>
      </g>
      <g class="m-mark">
        ${chapel(666, 560)}
        ${peak(150, 649)}
      </g>
      <g class="m-label">
        <text x="666" y="588" text-anchor="middle">Eivissa</text>
        <text x="150" y="678" text-anchor="middle">Es Vedr\u00e0</text>
        <text x="352" y="398" text-anchor="end">Sant Antoni</text>
        <text x="898" y="391">Santa Eulalia</text>
      </g>
      ${compass}`;

    const CITY_MAP = { delft: delftMap, thehague: hagueMap, curacao: curacaoMap, london: londonMap, donostia: donostiaMap, ibiza: ibizaMap };

    const CATORDER = ['fine', 'lunch', 'pintxos', 'sweet', 'drinks', 'stay', 'skip', 'beachclub'];
    const CORE_CATS = ['fine', 'lunch', 'sweet', 'drinks', 'stay', 'skip'];
    const CAT_ICON = {
      fine: `<path class="ico" d="M14.3 14 V18 M16 14 V26 M17.7 14 V18 M24 14 C22.5 15.5 22.5 17.5 24 18.5 V26"/>`,
      lunch: `<path class="ico" d="M14.3 14 V18 M16 14 V26 M17.7 14 V18 M24 14 C22.5 15.5 22.5 17.5 24 18.5 V26"/>`,
      sweet: `<path class="ico" d="M14.5 16 H23.5 L22.6 25 H15.4 Z M23.5 18.5 C26.3 18.5 26.3 22.5 23.5 22.5"/>`,
      drinks: `<path class="ico" d="M14 15 H26 M14 15 L20 21 M26 15 L20 21 M20 21 V26 M16 26 H24"/>`,
      stay: `<path class="ico" d="M13.5 25 V17 M13.5 21 H26.5 M26.5 21 V25 M14.5 19.3 H18.5 V17.7 H14.5 Z"/>`,
      beachclub: `<path class="ico" d="M13 20.5 C13 15.5 27 15.5 27 20.5 Z M20 20.5 V26.5 M18 26.5 H22"/>`,
      pintxos: `<path class="ico" d="M13.5 26.5 L26.5 13.5 M18 22 A2 2 0 1 0 18.01 22 M22 18 A2 2 0 1 0 22.01 18"/>`
    };
    const spotsOf = (g) => g.spots.map((s, i) => ({ ...s, i })).filter((s) => !hidden.has(s.cat) && !s.offmap);
    const pinHTML = (s) => {
      const [x, y] = s.pinPos ? [s.pinPos[0] * 10, s.pinPos[1] * 8] : P(s.lat, s.lng);
      const c = C[s.cat];
      const mark = s.cat === 'skip' ? '<path class="x" d="M14 14 L26 26 M26 14 L14 26"/>' : (CAT_ICON[s.cat] || '<circle cx="20" cy="20" r="6.5"/>');
      return `<button type="button" class="pin${active === s.i ? ' on' : ''}${s.area ? ' area' : ''}" data-i="${s.i}" style="left:${(x / 10).toFixed(2)}%;top:${(y / 8).toFixed(2)}%;--c:${c.color}" aria-label="${esc(s.name)}, ${esc(c.label)}">
        <span class="pin-in">${s.area ? '<span class="pin-area"></span>' : ''}<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 51 C13 41 2 32 2 20 A18 18 0 1 1 38 20 C38 32 27 41 20 51 Z"/>${mark}</svg></span>
        <span class="pin-tip">${esc(s.name)}</span></button>`;
    };

    const card = (s) => s ? `
      <article class="g-card">
        <button type="button" class="g-close" aria-label="Close">&times;</button>
        ${s.photo ? `<div class="g-photo${s.logo ? ' logo' : ''}${s.contain ? ' contain' : ''}"><img src="assets/img/${esc(s.photo)}" alt="${esc(s.name)}" loading="lazy"${s.focus ? ` style="object-position:${esc(s.focus)}"` : ''}></div>` : ''}
        <div class="g-body">
          <p class="label" style="color:${C[s.cat].color}">${s.cat === 'skip' ? 'Skip it' : esc(C[s.cat].label)}${s.stars ? ' &nbsp;' + stars(s.stars) : ''}</p>
          <h3>${esc(s.name)}</h3>
          <p class="g-addr">${esc(s.addr)}</p>
          <hr>
          <p>${esc(s.text)}</p>
          ${s.list ? `<ul class="g-order-list">${s.list.map((it) => `<li><strong>${esc(it.name)}</strong><br>Order: ${esc(it.order)}</li>`).join('')}</ul>` : ''}
          ${s.area ? '' : `<a class="btn btn-line" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.lat + ',' + s.lng)}">Directions</a>`}
          <a class="g-handle" href="https://www.instagram.com/finedinelady/">@finedinelady</a>
        </div>
      </article>` : `
      <article class="g-card g-hint"><div class="g-body">
        <p class="label">How it works</p>
        <h3>Tap a pin</h3>
        <p>Every pin is a place I've eaten. The colour tells you what it's for, from a tasting menu to a quick coffee. Grey means skip it.</p>
        ${is3d ? '<p class="muted-ivory">Drag the map to turn it, or switch to the flat view.</p>' : ''}
      </div></article>`;

    const render = () => {
      if (ctabs) ctabs.innerHTML = countries.map((c) => `<button type="button" role="tab" class="g-tab" data-c="${c}" aria-selected="${c === country}">${esc((D.countries && D.countries[c]) || c)}</button>`).join('');
      if (!country) { if (citySection) citySection.hidden = true; return; }
      if (citySection) citySection.hidden = false;
      const cityKeys = keys.filter((k) => G[k].country === country);
      /* a country with a single guide (e.g. an island) has no real "city" choice,
         so skip that step entirely: hide the picker and open its one guide directly */
      const skipCityPick = cityKeys.length <= 1;
      if (cityLabel) cityLabel.hidden = skipCityPick;
      tabs.hidden = skipCityPick;
      tabs.innerHTML = cityKeys.map((k) => `<button type="button" role="tab" class="g-tab" data-k="${k}" aria-selected="${k === city}">${esc(G[k].name)}</button>`).join('');
      if (skipCityPick && !city && cityKeys[0]) { city = cityKeys[0]; history.replaceState(null, '', '#' + city); }
      /* a country is chosen but no city yet — wait for an explicit city tap
         rather than guessing one, so the two steps stay genuinely separate */
      if (!city) {
        guide.innerHTML = `<div class="g-pick"><p class="label">Choose a city</p><p class="muted">Pick one of the cities above to open that guide.</p></div>`;
        return;
      }
      const g = G[city];
      if (g.soon) {
        guide.innerHTML = `<div class="g-head"><h2>${esc(g.name)}</h2></div>
          <div class="g-soon"><p>I'm writing this guide right now. Follow <a href="https://www.instagram.com/finedinelady/">@finedinelady</a> to be the first to know when it's live.</p></div>`;
        return;
      }
      setMapFor(city);
      const sp = spotsOf(g);
      guide.innerHTML = `
        <div class="g-head"><h2>${esc(g.name)}</h2></div>
        <div class="g-intro">${g.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="g-filter" role="group" aria-label="Show categories">${Object.keys(C).filter((c) => CORE_CATS.includes(c) || g.spots.some((s) => s.cat === c)).map((c) =>
          `<button type="button" class="chip" data-c="${c}" aria-pressed="${!hidden.has(c)}"><i style="background:${C[c].color}"></i>${esc(C[c].label)} <span class="n">${g.spots.filter((s) => s.cat === c).length}</span></button>`).join('')}
          ${is3d ? `<button type="button" class="chip view-toggle" aria-pressed="${document.body.classList.contains('flat')}">Flat view</button>` : ''}</div>
        <div class="g-map">
          <div class="g-canvas"><div class="g-stage"${is3d ? ` style="--spin:${spin}deg"` : ''}><div class="g-plane">
            <svg viewBox="0 0 1000 800" role="img" aria-label="Illustrated map of ${esc(g.name)}">${CITY_MAP[city] || plainMap}</svg>
            ${sp.map(pinHTML).join('')}</div></div>
            <p class="g-note">Illustrated map</p></div>
          <div class="g-side">${card(g.spots[active])}</div>
        </div>
        <ol class="g-list">${g.spots.map((s, i) => ({ ...s, i })).sort((a, b) => CATORDER.indexOf(a.cat) - CATORDER.indexOf(b.cat) || (b.stars || 0) - (a.stars || 0)).map((s) => `<li><button type="button" data-i="${s.i}"><i style="background:${C[s.cat].color}"></i><span>${esc(s.name)}${s.stars ? ' ' + stars(s.stars) : ''}</span><small>${esc(C[s.cat].label)}</small></button></li>`).join('')}</ol>`;
    };
    const open = (i) => { active = i; render(); const c = $('.g-card', guide); if (c && window.innerWidth < 900) c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); };
    if (ctabs) ctabs.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; country = b.dataset.c; city = null; active = null; hidden = new Set(); history.replaceState(null, '', location.pathname + location.search); render(); });
    tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; city = b.dataset.k; active = null; hidden = new Set(); history.replaceState(null, '', '#' + city); render(); });
    guide.addEventListener('click', (e) => {
      if (dragged) { dragged = false; return; }
      const p = e.target.closest('[data-i]'); if (p) return open(+p.dataset.i);
      if (e.target.closest('.view-toggle')) { document.body.classList.toggle('flat'); return render(); }
      const f = e.target.closest('[data-c]'); if (f) { const c = f.dataset.c; hidden.has(c) ? hidden.delete(c) : hidden.add(c); active = null; return render(); }
      if (e.target.closest('.g-close')) { active = null; render(); }
    });
    /* 3D: drag to turn the map */
    let dragged = false;
    if (is3d) {
      let x0 = null, s0 = 0;
      guide.addEventListener('pointerdown', (e) => { if (!e.target.closest('.g-canvas') || document.body.classList.contains('flat')) return; x0 = e.clientX; s0 = spin; const st = $('.g-stage', guide); if (st) st.classList.add('dragging'); });
      window.addEventListener('pointermove', (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0; if (Math.abs(dx) > 4) dragged = true;
        spin = Math.max(-60, Math.min(60, s0 + dx * 0.25));
        const st = $('.g-stage', guide); if (st) st.style.setProperty('--spin', spin + 'deg');
      });
      window.addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; const st = $('.g-stage', guide); if (st) st.classList.remove('dragging'); setTimeout(() => (dragged = false), 0); });
    }
    guideSelect = (k) => {
      if (!keys.includes(k)) return;
      city = k; country = G[city].country; active = null; hidden = new Set();
      history.replaceState(null, '', '#' + city);
      render();
    };
    window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (keys.includes(h)) { city = h; country = G[city].country; active = null; render(); } });
    render();
  }

  /* ---------- world map (Michelin only) ----------
     A flat, static equirectangular map replaces the earlier rotating 3D
     globe: that technique hid pins behind the sphere depending on rotation,
     and the tight cluster of Dutch/Belgian cities became an unreadable,
     untappable knot of overlapping stars. Here every city gets a fixed,
     generously-sized screen position; cities that still land within a few
     pixels of each other are merged into one numbered "cluster" badge that
     opens a scrollable pick-a-city list on tap — always legible, always
     tappable, regardless of how many starred tables sit in the same town. */
  const buildMap = (cfg) => {
    const stage = $(cfg.stageSel);
    if (!stage || !cfg.items.length) return;
    const pinsLayer = $(cfg.pinsSel);
    const jump = cfg.jumpSel ? $(cfg.jumpSel) : null;
    const panel = cfg.panelSel ? $(cfg.panelSel) : null;
    const sheet = cfg.sheetSel ? $(cfg.sheetSel) : null;
    const sheetList = cfg.sheetListSel ? $(cfg.sheetListSel) : null;
    const sheetClose = cfg.sheetCloseSel ? $(cfg.sheetCloseSel) : null;
    const items = cfg.items;

    if (jump) {
      jump.innerHTML = `<option value="">${esc(cfg.jumpLabel)}</option>` + items.slice().sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('');
    }

    /* cfg.bbox crops the flat map to the region that actually matters — every
       city Shelley has visited so far sits in Western Europe, so showing the
       whole globe just wasted space and forced every city into a few
       unreadable pixels. Must match the bbox make_map.js rendered assets/img/europe-map.svg with. */
    const [LNG0, LNG1, LAT0, LAT1] = cfg.bbox;
    items.forEach((c) => {
      c._xPct = (c.lng - LNG0) / (LNG1 - LNG0) * 100;
      c._yPct = (LAT1 - c.lat) / (LAT1 - LAT0) * 100;
    });

    let activeEl = null;
    const setActive = (el) => { if (activeEl) activeEl.classList.remove('on'); activeEl = el; if (el) el.classList.add('on'); };

    const openItem = (c, el) => {
      setActive(el);
      closeSheet();
      if (cfg.onOpen) cfg.onOpen(c);
      if (!panel) return;
      panel.classList.add('open');
      panel.querySelector('h3').textContent = c.name;
      if (cfg.describe) panel.querySelector('.muted').textContent = cfg.describe(c);
      if (cfg.list) panel.querySelector('ul').innerHTML = cfg.list(c);
    };

    const openSheet = (group) => {
      if (!sheet || !sheetList) return;
      const sorted = group.slice().sort((a, b) => a.name.localeCompare(b.name));
      sheetList.innerHTML = sorted.map((c, i) => `<li><button type="button" data-i="${i}"><span>${esc(c.name)}</span>${c.three ? '<img src="assets/img/ster.png" alt="three stars">' : ''}</button></li>`).join('');
      Array.from(sheetList.querySelectorAll('button')).forEach((btn, i) => btn.addEventListener('click', () => openItem(sorted[i], null)));
      sheet.hidden = false;
    };
    const closeSheet = () => { if (sheet) sheet.hidden = true; };
    if (sheetClose) sheetClose.addEventListener('click', closeSheet);
    if (sheet) sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

    /* greedy pixel-distance clustering, recomputed on resize since it depends
       on the stage's current rendered size. Distance is checked against each
       group's fixed anchor (its first point), not a running centroid — a
       drifting centroid lets a chain of just-barely-close pairs walk a
       cluster arbitrarily far (e.g. merging all of Western Europe into one
       badge), which defeats the point of clustering in the first place. */
    const render = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      const pts = items.map((c) => ({ c, x: c._xPct / 100 * w, y: c._yPct / 100 * h }));
      const THRESHOLD = Math.max(20, Math.min(w, h) * 0.05);
      const used = new Array(pts.length).fill(false);
      const groups = [];
      pts.forEach((p, i) => {
        if (used[i]) return;
        const group = [p]; used[i] = true;
        const cx = p.x, cy = p.y;
        let added = true;
        while (added) {
          added = false;
          pts.forEach((q, j) => {
            if (used[j]) return;
            if (Math.hypot(q.x - cx, q.y - cy) <= THRESHOLD) {
              group.push(q); used[j] = true; added = true;
            }
          });
        }
        const avgX = group.reduce((s, g) => s + g.x, 0) / group.length;
        const avgY = group.reduce((s, g) => s + g.y, 0) / group.length;
        groups.push({ items: group.map((g) => g.c), x: avgX, y: avgY });
      });

      /* second pass: two separate badges can still land close enough to
         visually overlap (even though neither individual city pair was close
         enough to merge in the first pass) — fold those together too, using
         the badges' own rendered size as the minimum gap, so two circles
         never sit on top of each other and become untappable. */
      const BADGE_GAP = 42;
      let mergedAny = true;
      while (mergedAny) {
        mergedAny = false;
        outer: for (let a = 0; a < groups.length; a++) {
          for (let b = a + 1; b < groups.length; b++) {
            if (Math.hypot(groups[a].x - groups[b].x, groups[a].y - groups[b].y) <= BADGE_GAP) {
              const merged = groups[a].items.concat(groups[b].items);
              const n = groups[a].items.length, m = groups[b].items.length;
              groups[a] = {
                items: merged,
                x: (groups[a].x * n + groups[b].x * m) / (n + m),
                y: (groups[a].y * n + groups[b].y * m) / (n + m),
              };
              groups.splice(b, 1);
              mergedAny = true;
              break outer;
            }
          }
        }
      }

      pinsLayer.innerHTML = '';
      groups.forEach((g) => {
        const leftPct = g.x / w * 100, topPct = g.y / h * 100;
        if (g.items.length === 1) {
          const c = g.items[0];
          const pin = document.createElement('button');
          pin.type = 'button';
          pin.className = 'map-pin' + (c.three ? ' three' : '');
          pin.style.left = leftPct + '%'; pin.style.top = topPct + '%';
          pin.innerHTML = `<img src="assets/img/ster.png" alt=""><span class="tip">${esc(c.name)}</span>`;
          pin.setAttribute('aria-label', c.name);
          pin.addEventListener('click', (e) => { e.stopPropagation(); openItem(c, pin); });
          pinsLayer.appendChild(pin);
          c.el = pin;
        } else {
          const badge = document.createElement('button');
          badge.type = 'button';
          badge.className = 'map-cluster';
          badge.style.left = leftPct + '%'; badge.style.top = topPct + '%';
          badge.textContent = String(g.items.length);
          badge.setAttribute('aria-label', `${g.items.length} cities here — choose one`);
          badge.addEventListener('click', (e) => { e.stopPropagation(); openSheet(g.items); });
          pinsLayer.appendChild(badge);
          g.items.forEach((c) => { c.el = badge; });
        }
      });
    };

    if (jump) jump.addEventListener('change', () => {
      const c = items.find((x) => x.name === jump.value);
      if (!c) return;
      openItem(c, c.el && c.el.classList.contains('map-pin') ? c.el : null);
    });

    render();
    let resizeT;
    window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(render, 150); });
  };

  buildMap({
    stageSel: '#mapStage', pinsSel: '#mapPins', jumpSel: '#globeJump', panelSel: '#globePanel',
    sheetSel: '#mapClusterSheet', sheetListSel: '#mapClusterList', sheetCloseSel: '#mapClusterClose',
    jumpLabel: 'Jump to your next destination',
    bbox: [-12, 20, 34, 58],
    items: Object.keys(D.cities || {}).map((name) => {
      const here = R.filter((r) => r.c === name);
      const maxStars = here.reduce((m, r) => Math.max(m, r.s), 0);
      return { name, lat: D.cities[name][0], lng: D.cities[name][1], three: maxStars === 3, restaurants: here };
    }).filter((c) => c.restaurants.length),
    describe: (c) => `${c.restaurants.length} starred restaurant${c.restaurants.length > 1 ? 's' : ''}`,
    list: (c) => c.restaurants.slice().sort((a, b) => b.s - a.s).map((r) => `<li><span>${esc(r.n)}</span>${stars(r.s)}</li>`).join(''),
  });

  /* ---------- photo carousels (home hero strip, single-restaurant galleries, ...) ---------- */
  $$('.carousel').forEach((car) => {
    const track = $('.car-track', car);
    if (!track) return;
    const slides = Array.from(track.children);
    const dotsWrap = $('.car-dots', car);
    if (dotsWrap) dotsWrap.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Go to photo ${i + 1}"></button>`).join('');
    const dots = dotsWrap ? Array.from(dotsWrap.children) : [];
    const step = () => slides[0].getBoundingClientRect().width + 12;
    const update = () => {
      const i = Math.round(track.scrollLeft / step());
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    track.addEventListener('scroll', () => { clearTimeout(track._t); track._t = setTimeout(update, 80); }, { passive: true });
    dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * step(), behavior: 'smooth' })));
    $('.car-prev', car)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('.car-next', car)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- chefs marquee: auto-scrolls, but visitors can grab/swipe it too ---------- */
  const chefsRail = $('.chefs-marquee');
  if (chefsRail) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dragging = false, dragMoved = false, startX = 0, startScroll = 0, resumeAt = 0;
    const loop = () => {
      const half = chefsRail.scrollWidth / 2;
      if (half > 0) {
        if (!dragging && !reduceMotion && performance.now() > resumeAt) chefsRail.scrollLeft += 0.5;
        if (chefsRail.scrollLeft >= half) chefsRail.scrollLeft -= half;
        else if (chefsRail.scrollLeft < 0) chefsRail.scrollLeft += half;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    const pause = () => { resumeAt = performance.now() + 2600; };
    chefsRail.addEventListener('pointerdown', (e) => {
      dragging = true; dragMoved = false;
      startX = e.clientX; startScroll = chefsRail.scrollLeft;
      chefsRail.classList.add('dragging');
      chefsRail.setPointerCapture(e.pointerId);
    });
    chefsRail.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) dragMoved = true;
      chefsRail.scrollLeft = startScroll - dx;
    });
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      chefsRail.classList.remove('dragging');
      pause();
      if (dragMoved) { const stop = (ev) => ev.preventDefault(); chefsRail.addEventListener('click', stop, { once: true, capture: true }); }
    };
    chefsRail.addEventListener('pointerup', endDrag);
    chefsRail.addEventListener('pointercancel', endDrag);
    chefsRail.addEventListener('wheel', pause, { passive: true });
    chefsRail.addEventListener('touchstart', pause, { passive: true });
  }

  /* ---------- clients marquee: same grab/swipe behaviour as the chefs rail ---------- */
  const clientsRail = $('.clients-marquee');
  if (clientsRail) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dragging = false, dragMoved = false, startX = 0, startScroll = 0, resumeAt = 0;
    const loop = () => {
      const half = clientsRail.scrollWidth / 2;
      if (half > 0) {
        if (!dragging && !reduceMotion && performance.now() > resumeAt) clientsRail.scrollLeft += 0.5;
        if (clientsRail.scrollLeft >= half) clientsRail.scrollLeft -= half;
        else if (clientsRail.scrollLeft < 0) clientsRail.scrollLeft += half;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    const pause = () => { resumeAt = performance.now() + 2600; };
    clientsRail.addEventListener('pointerdown', (e) => {
      dragging = true; dragMoved = false;
      startX = e.clientX; startScroll = clientsRail.scrollLeft;
      clientsRail.classList.add('dragging');
      clientsRail.setPointerCapture(e.pointerId);
    });
    clientsRail.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) dragMoved = true;
      clientsRail.scrollLeft = startScroll - dx;
    });
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      clientsRail.classList.remove('dragging');
      pause();
      if (dragMoved) { const stop = (ev) => ev.preventDefault(); clientsRail.addEventListener('click', stop, { once: true, capture: true }); }
    };
    clientsRail.addEventListener('pointerup', endDrag);
    clientsRail.addEventListener('pointercancel', endDrag);
    clientsRail.addEventListener('wheel', pause, { passive: true });
    clientsRail.addEventListener('touchstart', pause, { passive: true });
  }

  /* ---------- contact form (Netlify Forms) ---------- */
  const form = $('form[data-netlify]');
  if (form) {
    const msg = $('.form-msg', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const hosted = !/claude|localhost|^$/.test(location.hostname) && location.protocol.startsWith('http');
      if (!hosted) { msg.textContent = 'Preview only: this form starts sending once the site is live on Netlify. Until then, email contact@finedinelady.com.'; return; }
      try {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!res.ok) throw new Error(res.status);
        form.reset(); msg.textContent = 'Thank you. Your message is in, and I reply within 48 hours.';
      } catch (err) {
        msg.textContent = 'Something went wrong while sending. Please email contact@finedinelady.com.';
      }
    });
  }
}
