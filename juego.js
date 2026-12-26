{
const $ = s => document.querySelector(s), app = $('#app'), au = $('#au');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('gramola.' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('gramola.' + k, JSON.stringify(v)); } catch {} };

// ---------- Canciones ----------
const lines = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim())).filter(l => l.length > 3);
const SONGS = [
  ...lines(POP).map(([title, artist, y, lang]) => ({ title, artist, year: +y, lang, cat: String(Math.floor(y / 10) * 10 - 1900), q: artist + ' ' + title.replace(/[()¿?]/g, ' ') })),
  ...lines(CLASICA).map(([title, artist, y, era, q, words]) => ({ title, artist, year: +y.replace('h', ''), about: y[0] === 'h', era, cat: 'clasica', lang: 'cl', q, words: words.split(',') }))
];
SONGS.forEach(s => s.id = norm(s.title + ' ' + s.artist));
const DEC = ['50', '60', '70', '80'];
const ERAS = [['barroco', 'Barroco', '1600 a 1750'], ['clasicismo', 'Clasicismo', '1750 a 1820'], ['romanticismo', 'Romanticismo', '1820 a 1900'], ['sigloxx', 'Siglo XX', 'desde 1900']];
const MUSIC = { mix: 'Años 50 a 80', clasica: 'Música clásica', 50: 'Años 50', 60: 'Años 60', 70: 'Años 70', 80: 'Años 80' };
const GAMES = {
  elegir: ['¿Qué canción es?', 'Escucha y elige entre tres'],
  decada: ['¿De qué época es?', 'Escucha y adivina la década'],
  linea: ['Ordena por años', 'Coloca cada canción antes o después']
};
let off = new Set(load('off', []));

// ---------- Buscar el fragmento (Deezer y, si no está, Apple) ----------
let jn = 0;
const jsonp = (url, cb) => new Promise((ok, no) => {
  const f = '__g' + (++jn), s = document.createElement('script');
  const end = () => { clearTimeout(t); s.remove(); window[f] = () => {}; };
  const t = setTimeout(() => { end(); no(Error('tiempo')); }, 8000);
  window[f] = d => { end(); ok(d); };
  s.onerror = () => { end(); no(Error('red')); };
  s.src = url + '&' + cb + '=' + f;
  document.head.append(s);
});
const BAD = /karaoke|tribute|made famous|originally performed|in the style|cover|lullaby|ringtone|8 bit|instrumental|backing|playback|remix|\bmix\b|workout|techno|trap|lofi|lo fi|\bbabies\b|\bbaby\b/;
const WEAK = /\blive\b|en vivo|en directo|directo|dal vivo|concert|medley|acoustic|version/;
const toks = s => norm(s).split(' ').filter(w => w.length > 1 && !/^(the|and|los|las|el|la|le|les|il|de|di|y|e)$/.test(w));
const share = (want, got) => { const g = new Set(norm(got).split(' ')); return want.length ? want.filter(w => g.has(w)).length / want.length : 1; };
function score(s, r) {
  const t = norm(r.title), all = t + ' ' + norm(r.album || '') + ' ' + norm(r.artist);
  if (!r.url) return -1;
  if (BAD.test(all) && !BAD.test(norm(s.title))) return -1;
  let p = 10;
  if (s.words) { if (!s.words.some(w => t.split(' ').includes(w))) return -1; if (/jazz|rock|guitar cover|dance mix/.test(all)) p -= 5; }
  else {
    const core = s.title.replace(/\(.*?\)/g, ' ');
    const w = toks(core).length ? toks(core) : norm(core).split(' ');
    const main = Math.max(share(w, r.title), norm(r.title).replace(/ /g, '').includes(norm(core).replace(/ /g, '')) ? 1 : 0);
    if (main < .7 || share(toks(s.artist), r.artist) < .5) return -1;
    p += main * 3 - Math.max(0, t.split(' ').length - norm(s.title).split(' ').length) * .3;
  }
  if (WEAK.test(all)) p -= 4;
  return p;
}
const best = (s, rs) => rs.map((r, i) => [score(s, r) - i * .05, r]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0])[0]?.[1];
let appleCalls = [];
async function find(s, skipDeezer, wait) {
  let answered = false, r;
  if (!skipDeezer) try {
    const d = await jsonp('https://api.deezer.com/search?limit=25&output=jsonp&q=' + encodeURIComponent(s.q), 'callback');
    if (d.data) { answered = true; r = best(s, d.data.map(x => ({ title: x.title, artist: x.artist?.name || '', album: x.album?.title, url: x.preview, link: x.link, shop: 'Deezer' }))); }
  } catch {}
  if (r) return r;
  let now; const recent = () => { now = Date.now(); appleCalls = appleCalls.filter(t => now - t < 60000); return appleCalls.length; };
  while (recent() >= 18 && wait && wait()) await new Promise(r => setTimeout(r, 1000));
  if (appleCalls.length < 18) try { // Apple admite unas 20 búsquedas por minuto
    appleCalls.push(now);
    const d = await jsonp('https://itunes.apple.com/search?country=ES&media=music&entity=song&limit=25&term=' + encodeURIComponent(s.q), 'callback');
    answered = true;
    r = best(s, d.results.map(x => ({ title: x.trackName || '', artist: x.artistName || '', album: x.collectionName, url: x.previewUrl, link: x.trackViewUrl, shop: 'Apple Music' })));
  } catch {}
  if (r) return r;
  if (!answered) throw Error('red');
  return null;
}

// ---------- Partida ----------
let g = null, setup = load('last', null), token = 0;
let players = load('players', ['', '']);
const pool = (game, music) => SONGS.filter(s => !off.has(s.id) &&
  (music === 'mix' ? s.cat !== 'clasica' : s.cat === music) &&
  !(game === 'linea' && s.about) && !(game === 'decada' && music === 'clasica' && !ERAS.some(e => e[0] === s.era)));

function start(o) {
  setup = o; save('last', o);
  const names = o.names.length ? o.names : [''], all = pool(o.game, o.music);
  const heard = load('heard', []), rank = new Map(heard.map((id, i) => [id, i + 1]));
  // Primero lo que hace más tiempo que no suena; mezclando décadas por igual
  const groups = shuffle([...new Set(all.map(s => o.game === 'decada' && s.era ? s.era : s.cat))]).map(k =>
    shuffle(all.filter(s => s.cat === k || s.era === k)).sort((a, b) => (rank.has(a.id) ? 1 : 0) - (rank.has(b.id) ? 1 : 0) || (rank.get(a.id) || 0) - (rank.get(b.id) || 0)));
  const queue = [];
  while (groups.some(x => x.length)) queue.push(...shuffle(groups.filter(x => x.length).map(x => x.shift())));
  g = { ...o, solo: !o.names.length, queue, turn: 0, total: names.length * (o.names.length ? 6 : 10), ps: names.map(n => ({ n, pts: 0, line: [] })), next: null };
  if (o.game === 'linea') g.ps.forEach(p => p.line.push(g.queue.shift()));
  history.pushState({ g: 1 }, '');
  g.solo ? round() : pass();
}
const cur = () => g.ps[g.turn % g.ps.length];
const fetchNext = () => { // devuelve {s, r}; salta las que no se encuentran
  const me = g;
  return (async () => {
    let fails = 0;
    while (me.queue.length) {
      const s = me.queue.shift();
      try { const r = await find(s); if (r) return { s, r }; fails = 0; }
      catch { me.queue.push(s); if (++fails > 2) throw Error('red'); }
    }
    return null;
  })();
};
const prefetch = () => { if (g && !g.next) { g.next = fetchNext(); g.next.catch(() => {}); } };
const render = (h, keep) => { app.innerHTML = h; if (!keep) scrollTo(0, 0); };
const on = (sel, f) => app.querySelectorAll(sel).forEach(b => b.onclick = () => f(b.dataset.v, b));

function pass() {
  token++; stop(); prefetch();
  render(`${head()}<div class="center" style="margin:auto 0;display:grid;gap:18px"><p>Le toca a</p><h1>${esc(cur().n)}</h1><p>Pásale el móvil</p><button class="go" id="r">Escuchar la canción</button></div>`);
  bindHead(); $('#r').onclick = round;
}
const head = () => `<div class="top"><b>${g.solo ? `Canción ${g.turn + 1} de ${g.total}` : esc(cur().n)}<br>Aciertos: ${cur().pts}</b><button id="x">Salir</button></div>`;
const bindHead = () => $('#x').onclick = () => $('#exit').showModal();
$('#exit').addEventListener('close', e => { if (e.target.returnValue === 'yes') { g = null; home(); } e.target.returnValue = ''; });
addEventListener('popstate', () => {
  if (g) { history.pushState({ g: 1 }, ''); if (!$('#exit').open) $('#exit').showModal(); }
  else home();
});

async function round() {
  const my = ++token; stop();
  prefetch();
  const slow = setTimeout(() => { if (my === token) { render(head() + '<h2 class="center" style="margin:auto">Buscando una canción…</h2>'); bindHead(); } }, 250);
  let x; const p = g.next; g.next = null;
  try { x = await p; } catch { x = 'red'; }
  clearTimeout(slow);
  if (my !== token || !g) return;
  if (x === 'red') {
    render(head() + `<div class="res" style="margin:auto 0"><h2>No llega la música</h2><p>Comprueba que el móvil tiene internet y vuelve a probar.</p><button class="go" id="r">Probar otra vez</button></div>`);
    bindHead(); $('#r').onclick = round; return;
  }
  if (!x) return end();
  g.now = x; g.done = false;
  ask(); play(x.r.url); prefetch();
}

// ---------- Sonido ----------
const PLAY = '<path d="M7 4l14 8-14 8z"/>', PAUSE = '<path d="M5 4h5v16H5zM14 4h5v16h-5z"/>';
const disc = () => `<button class="disc" id="d" aria-label="Escuchar o parar"><span><svg viewBox="0 0 24 24" aria-hidden="true">${PLAY}</svg></span></button><div class="bar"><i id="b"></i></div>`;
const paint = () => { const d = $('#d'); if (!d) return; d.classList.toggle('on', !au.paused); d.querySelector('svg').innerHTML = au.paused ? PLAY : PAUSE; };
const stop = () => { au.pause(); };
const play = u => { au.src = u; au.play().catch(() => {}); };
const bindDisc = () => { paint(); $('#d').onclick = () => { if (au.paused) au.play().catch(() => {}); else au.pause(); }; };
['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, paint));
au.addEventListener('timeupdate', () => { const b = $('#b'); if (b) b.style.width = 100 * au.currentTime / (au.duration || 30) + '%'; });
au.addEventListener('error', async () => { // el fragmento no carga: probar en Apple o cambiar de canción
  if (!g || !g.now || g.done) return;
  const x = g.now, my = token;
  if (x.r.shop === 'Deezer') { try { const r = await find(x.s, true); if (my !== token) return; if (r) { x.r = r; play(r.url); return; } } catch {} }
  if (my === token) round();
});

// ---------- Preguntas ----------
function options(s) {
  const all = shuffle(SONGS.filter(o => o.cat === s.cat && o.id !== s.id && !off.has(o.id)));
  const near = [...all.filter(o => o.lang === s.lang), ...all.filter(o => o.lang !== s.lang)], out = [s];
  for (const o of near) if (out.length < 3 && !out.some(z => z.artist === o.artist && s.lang !== 'cl')) out.push(o);
  return shuffle(out);
}
function ask() {
  const { s } = g.now; let h = '';
  if (g.game === 'elegir') h = '<h2 class="center">¿Cuál es?</h2>' + options(s).map(o => `<button class="a" data-v="${esc(o.id)}">${esc(o.title)}<small>${esc(o.artist)}</small></button>`).join('');
  if (g.game === 'decada') h = g.music === 'clasica'
    ? '<h2 class="center">¿De qué época es?</h2>' + ERAS.map(e => `<button class="a" data-v="${e[0]}">${e[1]}<small>${e[2]}</small></button>`).join('')
    : '<h2 class="center">¿De qué década es?</h2><div class="grid">' + DEC.map(d => `<button class="a" data-v="${d}">Años ${d}</button>`).join('') + '</div>';
  if (g.game === 'linea') {
    const L = cur().line; h = '<h2 class="center">¿Dónde la pones?</h2>';
    for (let i = 0; i <= L.length; i++) {
      const a = L[i - 1]?.year, b = L[i]?.year;
      if (a !== b) h += `<button class="gap a" data-v="${i}">${a == null ? 'Antes de ' + b : b == null ? 'Después de ' + a : `Entre ${a} y ${b}`}</button>`;
      if (L[i]) h += rowOf(L[i]);
    }
  }
  render(head() + disc() + h + '<button class="link" id="k">Cambiar de canción</button>');
  bindHead(); bindDisc(); on('.a', answer); $('#k').onclick = round;
}
const rowOf = (s, c = '') => `<div class="row ${c}"><b>${s.year}</b><span>${esc(s.title)}<br>${esc(s.artist)}</span></div>`;
function answer(v) {
  if (g.done) return; g.done = true;
  const { s, r } = g.now, p = cur(); let ok;
  if (g.game === 'elegir') ok = v === s.id;
  if (g.game === 'decada') ok = v === (g.music === 'clasica' ? s.era : s.cat);
  if (g.game === 'linea') {
    const L = p.line, i = +v; ok = (i === 0 || L[i - 1].year <= s.year) && (i === L.length || L[i].year >= s.year);
    if (ok) L.splice(i, 0, s);
  }
  if (ok) p.pts++;
  save('heard', [...load('heard', []).filter(x => x !== s.id), s.id].slice(-150));
  const last = g.turn + 1 >= g.total;
  const good = ['¡Muy bien!', '¡Eso es!', '¡Qué oído!', '¡Estupendo!'], bad = ['¡Casi!', 'Esta era difícil', 'No era esa'];
  const pick = a => a[Math.random() * a.length | 0];
  const era = g.game === 'decada' && s.cat === 'clasica' ? `<p>${ERAS.find(e => e[0] === s.era)[1]}</p>` : '';
  render(head() + `<div class="res"><h2 class="${ok ? 'good' : ''}">${pick(ok ? good : bad)}</h2><p class="big year">${s.about ? 'Hacia ' : ''}${s.year}</p><h2>${esc(s.title)}</h2><p>${esc(s.artist)}</p>${era}</div>`
    + `<button class="go" id="n">${last ? 'Ver el resultado' : 'Siguiente'}</button>` + disc()
    + (g.game === 'linea' ? '<h2>' + (g.solo ? 'Tus canciones' : 'Canciones de ' + esc(p.n)) + '</h2>' + p.line.map(z => rowOf(z, z === s ? 'new' : '')).join('') : '')
    + (/^https:/.test(r.link || '') ? `<p class="center"><a href="${esc(r.link)}" target="_blank" rel="noopener">Escucharla en ${r.shop}</a></p>` : ''));
  bindHead(); bindDisc();
  $('#n').onclick = () => { g.turn++; last ? end() : g.solo ? round() : pass(); };
}

function end() {
  token++; stop();
  const o = setup, ps = [...g.ps].sort((a, b) => b.pts - a.pts), top = ps[0].pts, n = g.total / g.ps.length; let h;
  if (g.solo) {
    const k = o.game + o.music, rec = load('rec', {}), old = rec[k]; if (old == null || top > old) { rec[k] = top; save('rec', rec); }
    h = `<h1>${top >= 8 ? '¡Qué memoria!' : top >= 5 ? '¡Muy bien!' : '¡Buena partida!'}</h1><p>Has acertado</p><p class="big year">${top} de ${n}</p><p>${old == null ? '' : top > old ? '¡Es tu mejor marca!' : 'Tu mejor marca: ' + old}</p>`;
  } else {
    const w = ps.filter(p => p.pts === top).map(p => esc(p.n));
    h = `<h1>${w.length > 1 ? '¡Empate!' : '¡Gana ' + w[0] + '!'}</h1>` + ps.map(p => `<div class="row"><b>${p.pts}</b><span style="font-size:22px">${esc(p.n)}</span></div>`).join('');
  }
  g = null;
  render(`${juke()}<div class="res">${h}</div><button class="go" id="r">Jugar otra vez</button><button id="h" class="center">Elegir otro juego</button>`);
  $('#r').onclick = () => start(o); $('#h').onclick = home;
}

// ---------- Pantallas de inicio ----------
const juke = () => `<svg class="juke" viewBox="0 0 240 250" role="img" aria-label="Gramola"><ellipse cx="120" cy="242" rx="104" ry="8" fill="#2e0d1c" opacity=".25"/><path d="M20 240V112a100 100 0 0 1 200 0v128z" fill="#b3123b"/><path d="M196 48a100 100 0 0 1 24 64v128h-24z" fill="#860c2b"/><path d="M34 232V112a86 86 0 0 1 172 0v120h-20V112a66 66 0 0 0-132 0v120z" fill="#ff8a3d"/><path d="M43 232V112a77 77 0 0 1 154 0v120h-5V112a72 72 0 0 0-144 0v120z" fill="#fff3c4"/><path d="M62 134v-22a58 58 0 0 1 116 0v22z" fill="#00504f"/><circle cx="120" cy="106" r="40" fill="#26121b"/><g fill="none" stroke="#5b3748" stroke-width="1.5"><circle cx="120" cy="106" r="34"/><circle cx="120" cy="106" r="28"/><circle cx="120" cy="106" r="22"/></g><circle cx="120" cy="106" r="15" fill="#ffd34d"/><circle cx="120" cy="106" r="3" fill="#26121b"/><path d="M166 80l-26 18" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/><rect x="62" y="140" width="116" height="22" rx="5" fill="#fffaf0"/><g fill="#006d6b"><rect x="68" y="146" width="18" height="10" rx="3"/><rect x="90" y="146" width="18" height="10" rx="3"/><rect x="112" y="146" width="18" height="10" rx="3"/></g><g fill="#b3123b"><rect x="134" y="146" width="18" height="10" rx="3"/><rect x="156" y="146" width="16" height="10" rx="3"/></g><rect x="62" y="170" width="116" height="62" rx="8" fill="#860c2b"/><g stroke="#ffd34d" stroke-width="5" stroke-linecap="round"><path d="M76 180v42M94 180v42M112 180v42M130 180v42M148 180v42M166 180v42"/></g></svg>`;
function home() {
  token++; stop(); g = null;
  const l = setup && GAMES[setup.game] && MUSIC[setup.music] ? setup : null;
  render(`<div class="center">${juke()}<h1>La Gramola</h1></div>`
    + (l ? `<button class="go" id="l">Jugar como la última vez<small>${GAMES[l.game][0]} · ${MUSIC[l.music]}${l.names.length ? ' · ' + l.names.length + ' jugadores' : ''}</small></button>` : '')
    + '<h2>Elige un juego</h2>' + Object.entries(GAMES).map(([k, v]) => `<button class="m" data-v="${k}">${v[0]}<small>${v[1]}</small></button>`).join('')
    + '<button class="link push" id="c">Revisar la lista de canciones</button>');
  if (l) $('#l').onclick = () => start(l);
  on('.m', music); $('#c').onclick = check;
}
const back = f => { $('#v').onclick = f; };
const backBtn = '<div class="top"><button id="v">Volver</button></div>';
function music(game) {
  const ks = game === 'decada' ? ['mix', 'clasica'] : ['mix', '50', '60', '70', '80', 'clasica'];
  render(`${backBtn}<h1>¿Qué música?</h1><div class="grid">` + ks.map(k => `<button class="m ${k.length > 2 ? 'wide' : ''} ${k === 'mix' ? 'go' : k === 'clasica' ? 'alt' : ''}" data-v="${k}">${MUSIC[k]}</button>`).join('') + '</div>');
  back(home); on('.m', m => who(game, m));
}
function who(game, m) {
  render(`${backBtn}<h1>¿Quién juega?</h1><button class="go" id="s">Juego sola</button><button class="alt center" id="p">Con más gente</button>`);
  back(() => music(game)); $('#s').onclick = () => start({ game, music: m, names: [] }); $('#p').onclick = () => people(game, m);
}
function people(game, m) {
  const read = () => players = [...app.querySelectorAll('input')].map(i => i.value);
  render(`${backBtn}<h1>Jugadores</h1><p>Escribe los nombres. El móvil se va pasando.</p>` + players.map((n, i) => `<div class="name"><input id="j${i}" maxlength="14" autocomplete="off" aria-label="Jugador ${i + 1}" placeholder="Jugador ${i + 1}" value="${esc(n)}">${players.length > 2 ? `<button class="q" data-v="${i}" aria-label="Quitar jugador ${i + 1}">✕</button>` : ''}</div>`).join('')
    + (players.length < 8 ? '<button id="a" class="center">Añadir jugador</button>' : '') + '<button class="go" id="s">Empezar</button>');
  back(() => who(game, m)); on('.q', i => { read(); players.splice(i, 1); people(game, m); });
  if ($('#a')) $('#a').onclick = () => { read(); players.push(''); people(game, m); };
  $('#s').onclick = () => { read(); save('players', players); start({ game, music: m, names: players.map((n, i) => n.trim() || 'Jugador ' + (i + 1)) }); };
}

// ---------- Revisar canciones ----------
const found = new Map();
function check() {
  const my = ++token;
  const row = s => { const r = found.get(s.id); return `<b>${s.about ? 'h. ' : ''}${s.year}</b><span>${esc(s.title)}<br>${esc(s.artist)}${r === null ? '<br><strong>No encontrada</strong>' : r ? `<br><small>Suena: ${esc(r.title)}, ${esc(r.artist)}</small>` : ''}</span><button data-p="${esc(s.id)}">Oír</button><button data-o="${esc(s.id)}">${off.has(s.id) ? 'Poner' : 'Quitar'}</button>`; };
  const cls = s => 'row' + (found.get(s.id) === null ? ' bad' : '') + (off.has(s.id) ? ' off' : '');
  render(`${backBtn}<h1>Canciones</h1><p>Hay ${SONGS.length}. Comprobarlas todas tarda unos minutos. «Oír» sirve para comprobar que suena la correcta. «Quitar» hace que no vuelva a salir en este móvil.</p><button class="go" id="t">Comprobar todas</button><p id="st" role="status"></p>`
    + ['50', '60', '70', '80', 'clasica'].map(c => `<h2>${MUSIC[c]}</h2><div class="list">` + SONGS.filter(s => s.cat === c).sort((a, b) => a.year - b.year).map(s => `<div class="${cls(s)}" data-id="${esc(s.id)}">${row(s)}</div>`).join('') + '</div>').join(''));
  back(home);
  const upd = s => { if (my !== token) return; const e = app.querySelector(`[data-id="${s.id}"]`); e.className = cls(s); e.innerHTML = row(s); };
  const st = t => { if (my === token) $('#st').textContent = t; };
  app.querySelectorAll('.list').forEach(l => l.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    const s = SONGS.find(x => x.id === (b.dataset.p || b.dataset.o));
    if (b.dataset.o) { off.has(s.id) ? off.delete(s.id) : off.add(s.id); save('off', [...off]); return upd(s); }
    if (b.textContent === 'Parar') { stop(); b.textContent = 'Oír'; return; }
    b.textContent = '…';
    try { const r = await find(s); if (my !== token) return; found.set(s.id, r); upd(s); if (r) { app.querySelectorAll('[data-p]').forEach(x => x.textContent = 'Oír'); play(r.url); app.querySelector(`[data-p="${s.id}"]`).textContent = 'Parar'; } }
    catch { b.textContent = 'Oír'; st('No hay conexión con la música. Prueba otra vez en un minuto.'); }
  });
  $('#t').onclick = async ev => {
    ev.target.disabled = true; let i = 0, err = 0;
    for (const s of SONGS) {
      if (my !== token) return;
      st(`Comprobando ${++i} de ${SONGS.length}…`);
      try { found.set(s.id, await find(s, false, () => my === token)); upd(s); } catch { err++; }
      await new Promise(r => setTimeout(r, 150));
    }
    if (my !== token) return;
    const bad = SONGS.filter(s => found.get(s.id) === null);
    st(`Terminado. Encontradas: ${SONGS.length - bad.length - err} de ${SONGS.length}.` + (bad.length ? ` No encontradas: ${bad.map(s => s.title).join(', ')}. El juego se las salta solo.` : '') + (err ? ` Sin respuesta: ${err}. Prueba más tarde.` : ''));
    ev.target.disabled = false;
  };
}
home();
}
