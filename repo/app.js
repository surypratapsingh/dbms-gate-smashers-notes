// Reads notes.md and units.md: renders the lecture cards with their chalkboard
// panels, plus unit intros, search, unit filter, scroll progress and a lightbox.
(async function () {
  const host = document.getElementById('lectures');
  const chips = document.getElementById('chips');
  const search = document.getElementById('search');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const progress = document.getElementById('progress');
  const unitNote = document.getElementById('unitNote');
  const board = window.DBMSBoard.board;

  const VARIANTS = ['maxresdefault', 'maxres1', 'maxres2', 'maxres3'];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  async function text(url) {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error(url + ' ' + res.status);
    return res.text();
  }

  let md = '';
  let guide = '';
  try {
    md = await text('notes.md');
    guide = await text('units.md');
  } catch (e) {
    host.innerHTML = '<p class="empty">Could not load the notes — open this page through a local server ' +
      '(<code>python3 -m http.server</code>) rather than the file directly.</p>';
    return;
  }

  const lectures = [];
  let unit = '';
  let current = null;
  md.split(/\r?\n/).forEach((line) => {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2 && !line.startsWith('###')) { unit = h2[1].trim(); current = null; return; }
    const h3 = line.match(/^###\s+Lec\s+(\d+)\s*·\s*(.+)$/);
    if (h3) {
      current = { n: +h3[1], title: h3[2].trim(), unit: unit, note: '', board: '', id: '' };
      lectures.push(current);
      return;
    }
    if (!current) return;
    const watch = line.match(/\[Watch[^\]]*\]\((https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11}))\)/);
    if (watch) { current.id = watch[2]; return; }
    const b = line.match(/^\*\*On the board:\*\*\s*(.+)$/);
    if (b) { current.board = b[1].trim(); return; }
    const t = line.trim();
    if (t && !current.note && !t.startsWith('#') && !t.startsWith('*')) current.note = t;
  });

  // units.md: "## Unit" followed by one paragraph, then the checklist bullets.
  const intros = {};
  let key = null;
  guide.split(/\r?\n/).forEach((line) => {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) { key = h2[1].trim(); return; }
    const t = line.trim();
    if (key && t && !intros[key] && !t.startsWith('-') && !t.startsWith('#') && !t.startsWith('One short')) {
      intros[key] = t;
    }
  });

  const units = [];
  lectures.forEach((l) => { if (!units.includes(l.unit)) units.push(l.unit); });

  function stills(l) {
    if (!l.id) return '';
    return VARIANTS.map((v, i) => {
      const url = 'https://i.ytimg.com/vi/' + l.id + '/' + v + '.jpg';
      return '<a class="still" href="' + url + '" data-label="Lec ' + l.n + ' · still ' + (i + 1) + ' of 4"' +
        ' data-title="' + esc(l.title) + '"><img src="' + url + '" alt="Video still ' + (i + 1) +
        ' of Lec ' + l.n + ': ' + esc(l.title) + '" loading="lazy"><span class="still-n">' + (i + 1) + '</span></a>';
    }).join('');
  }

  host.innerHTML = lectures.map((l) => (
    '<article class="lec" id="lec-' + l.n + '" data-unit="' + esc(l.unit) + '" data-search="' +
    esc((l.n + ' ' + l.title + ' ' + l.note + ' ' + l.board + ' ' + l.unit).toLowerCase()) + '">' +
      '<div class="lec-head"><span class="num">' + l.n + '</span><h3>' + esc(l.title) + '</h3></div>' +
      '<p class="unit-pill">' + esc(l.unit) + '</p>' +
      '<p class="note">' + esc(l.note).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') + '</p>' +
      board(l) +
      '<div class="stills">' + stills(l) + '</div>' +
      (l.id ? '<a class="watch" href="https://www.youtube.com/watch?v=' + l.id +
        '" target="_blank" rel="noopener">Watch Lec ' + l.n + ' on YouTube ↗</a>' : '') +
    '</article>'
  )).join('');

  chips.innerHTML = '<button class="chip active" data-filter="all">All <span>' + lectures.length + '</span></button>' +
    units.map((u) => {
      const c = lectures.filter((l) => l.unit === u).length;
      return '<button class="chip" data-filter="' + esc(u) + '">' + esc(u) + ' <span>' + c + '</span></button>';
    }).join('');

  const cards = Array.from(host.querySelectorAll('.lec'));
  const chipEls = Array.from(chips.querySelectorAll('.chip'));
  let activeUnit = 'all';

  function apply() {
    const q = (search.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const show = (activeUnit === 'all' || card.dataset.unit === activeUnit) &&
        (!q || card.dataset.search.includes(q));
      card.hidden = !show;
      if (show) shown++;
    });
    count.textContent = shown + (shown === 1 ? ' lecture' : ' lectures') +
      (activeUnit === 'all' ? '' : ' in ' + activeUnit) +
      (q ? ' matching “' + search.value.trim() + '”' : '');
    empty.hidden = shown !== 0;

    const intro = activeUnit === 'all' ? '' : (intros[activeUnit] || '');
    unitNote.hidden = !intro;
    unitNote.innerHTML = intro ? '<h2>' + esc(activeUnit) + '</h2><p>' + esc(intro) + '</p>' : '';
  }

  chipEls.forEach((chip) => chip.addEventListener('click', () => {
    chipEls.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    activeUnit = chip.dataset.filter;
    apply();
  }));

  search.addEventListener('input', apply);
  apply();

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== search) { e.preventDefault(); search.focus(); }
  });

  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }, { passive: true });

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');

  host.addEventListener('click', (e) => {
    const a = e.target.closest('.still');
    if (!a) return;
    e.preventDefault();
    lbImg.src = a.getAttribute('href');
    lbImg.alt = a.querySelector('img').alt;
    lbCap.textContent = a.dataset.label + ' — ' + a.dataset.title;
    lb.hidden = false;
  });

  function close() { lb.hidden = true; lbImg.src = ''; }
  document.getElementById('lbClose').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
