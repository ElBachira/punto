/* ============ EDITA SOLO ESTA PARTE ============ */
const BOT = {
  name: "Felipe Moreno Gonzaga",
  url: "Calendario de Adviento I",
  img: "stellan.png",
  data: [
    ["Nombre", "Felipe Alonso Moreno Gonzaga"],
    ["Edad", "25 años"],
    ["Ocupación", "Hacendado"],
    ["Altura", "1.82 m"],
    ["Última actualización", "18/11/2026"]
  ],
  note: "Calendario de Adviento",
  quote: "¿Cómo puede el corazón albergar un sentimiento *tan profundo* y, al mismo tiempo, *tan prohibido*?",
  desc: [],
  role: "",
  side: [],
  inspired: "",
  rating: [["🎭", "Drama", 5], ["🥀", "Angst", 4], ["🚩", "Red Flags", 0], ["🌶️", "Spicy", 2], ["✨", "Fantasía", 0], ["💌", "Amor", 5]],
  plats: [
    ["SillyTavern", "fa-beer-mug-empty", "https://drive.google.com/file/d/1jG1AeGkG21d85K3GVyW4mvuj0R_URvVW/view?usp=drivesdk"],
    ["Janitor", "fa-robot", "https://janitorai.com/characters/e3ece49e-056a-4b69-ab26-966043738ba1_character-felipe"],
    ["Caveduck", "fa-dungeon", "https://caveduck.io/es/share/characters/ec8ec5ec-d03b-4fb3-9eb4-06ca9c1fc50b?_share_hash="],
    ["Dokichat", "fa-comments", "https://www.dokichat.club/es/chat/01a18efc-d70b-710e-bd9c-fe20d5a28dd9"]
  ],
  tags: ["América del siglo XIX", "Hacendado", "Amor Prohibido"],
  songs: [{
    title: "Flawless",
    artist: "The Neighbourhood",
    src: "song.mp3",
    cover: "https://www.image2url.com/r2/default/images/1796237032988-0f33da6b-24b0-4d86-ac4c-78dc114f90bd.jpeg",
    lyrics: { "time": 19, "line": "Ella planeó un año por adelantado" },
  { "time": 22, "line": "Él dijo: «vamos viendo sobre la marcha»" },
  { "time": 23, "line": "Ella no quería que él huyera" },
  { "time": 25, "line": "Él no quería que ella tuviera miedo" },
  { "time": 28, "line": "Nadie dijo que sería fácil, sabían que era duro" },
  { "time": 32, "line": "Pero qué mala suerte" },
  { "time": 35, "line": "Hoy me enamoré, no hay muchas palabras que puedas decir" },
  { "time": 42, "line": "Que logren hacerme cambiar de opinión" },
  { "time": 47, "line": "Ella es suficiente para mí, está enamorada de mí" },
  { "time": 53, "line": "Eres una muñeca, eres perfecta" },
  { "time": 60, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 65, "line": "Ya no puedo esperar al amor" },
  { "time": 70, "line": "El único defecto es que eres perfecta" },
  { "time": 77, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 81, "line": "Ya no puedo esperar al amor" },
  { "time": 84, "line": "Así que ella guardó su corazón en una bolsa" },
  { "time": 87, "line": "Él no se lo pediría de vuelta" },
  { "time": 90, "line": "Él no quería que ella llorara" },
  { "time": 92, "line": "Ella no quería estar triste" },
  { "time": 93, "line": "Ella dijo: «más te vale no dejarme»" },
  { "time": 96, "line": "Todo se va a ir a la mierda por días, semanas y meses, pero..." },
  { "time": 101, "line": "Hoy me enamoré, no hay ni una palabra que puedas decir" },
  { "time": 108, "line": "Que logre hacerme cambiar de opinión" },
  { "time": 113, "line": "Ella es suficiente para mí, está enamorada de mí" },
  { "time": 119, "line": "Eres una muñeca, eres perfecta" },
  { "time": 126, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 131, "line": "Ya no puedo esperar al amor" },
  { "time": 136, "line": "El único defecto es que eres perfecta" },
  { "time": 143, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 148, "line": "Ya no puedo esperar al amor" },
  { "time": 152, "line": "Cuando lo sumo todo, logro verlo" },
  { "time": 156, "line": "El problema del amor es que me ciega" },
  { "time": 160, "line": "Me sacude los pulmones, pero mi mente está" },
  { "time": 164, "line": "Enredada entre tus pequeños defectos" },
  { "time": 170, "line": "Tus defectos, tus defectos, tus defectos" },
  { "time": 185, "line": "Eres una muñeca, eres perfecta" },
  { "time": 192, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 197, "line": "Ya no puedo esperar al amor" },
  { "time": 201, "line": "El único defecto es que eres perfecta" },
  { "time": 209, "line": "Pero ya no puedo esperar a que el amor nos destruya" },
  { "time": 213, "line": "Ya no puedo esperar al amor" },
  { "time": 216, "line": "Esperar al amor, no esperaré al amor" },
  { "time": 224, "line": "Esperar al amor, no esperaré al amor" },
  { "time": 232, "line": "Esperar al amor" }
]
};

const BIENVENIDA = {
  saludo: "Bienvenidos",
  intro: "Disfruté muchísimo hacer este calendario para ustedes. Ojalá disfruten todas estas tramas tan distintas, y todo lo que todavía está por venir.",
  foto: "",
  nombre: "Bachira",
  alias: "RoostBach",
  tags: ["procrastinador", "creador de bots", "He/Him/Él"],
  porque: "¿Por qué hago bots?",
  mensaje: "Porque tengo mucha ensoñación excesiva y siempre me la paso imaginando historias. Me encanta convertirlas en bots para que los demás puedan disfrutarlas, aunque muchas sean proyectadas.",
  si: "leer, charla casual, natación, caminar, drama, batidos, The Neighbourhood",
  no: "mucha gente, anuncios, batería baja, comida caliente, ansiedad, TOC, prisas",
  cierre: "Gracias por quedarse, por leer y por darle vida a cada personaje."
};

const AMIGOS = {
  titulo: "amigos creadores",
  texto: "Gente talentosa que admiro. ¡Pasa a ver sus bots!",
  lista: [
    ["Dorethey", "Creadora de bots", "", ""],
    ["Annetts",  "Creadora de bots", "", ""],
    ["Isa",      "Creadora de bots", "", ""],
    ["Nero",     "Creador de bots",  "", ""]
  ],
  gracias: "Los quiero mucho ♡",
  mensaje: "Admiro su talento y el cariño que le ponen a cada personaje. Gracias por ser mis amigos, ¡son lo mejor!"
};
/* ============================================= */

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');
const list = v => [].concat(v || []).filter(Boolean);

document.title = BOT.name + ' · Bachira';
$('#url').textContent = BOT.url;
$('#name').textContent = BOT.name;

const im = $('#img');
im.alt = 'Retrato de ' + BOT.name;
im.src = BOT.img;
im.onerror = () => im.style.opacity = 0;

const up = '<i class="fas fa-angles-down" aria-hidden="true"></i>';
if (BOT.note) $('#note').innerHTML = up + '<span>' + fmt(BOT.note) + '</span>' + up; else $('#note').remove();

const isUpd = k => /actualiz/i.test(k);
const ICO = [
  [/nombre/i, 'fa-signature'],
  [/edad/i, 'fa-cake-candles'],
  [/ocupaci|trabajo|oficio/i, 'fa-briefcase'],
  [/altura|estatura/i, 'fa-ruler-vertical'],
  [/g[eé]nero|sexo/i, 'fa-venus-mars'],
  [/cumple|nacimiento/i, 'fa-gift'],
  [/origen|pa[ií]s/i, 'fa-earth-americas'],
  [/preferencia|orientaci/i, 'fa-heart']
];
const info = (BOT.data || []).filter(([k]) => !isUpd(k));
if (info.length) $('#dat').innerHTML = info.map(([k, v, c]) =>
  `<div class="d"><span class="di"><i class="fas ${esc(c || (ICO.find(([r]) => r.test(k)) || [0, 'fa-star'])[1])}" aria-hidden="true"></i></span><div><em>${esc(k)}</em><b>${fmt(v)}</b></div></div>`).join('');
else $('#dat').remove();

const paras = list(BOT.desc).concat(list(BOT.role));
$('#desc').innerHTML =
  (BOT.quote ? `<p class="q">${fmt(BOT.quote)}</p>` : '') +
  paras.map(p => `<p>${fmt(p)}</p>`).join('');

const upd = (BOT.data || []).find(([k]) => isUpd(k));
$('#ver').innerHTML =
  [...(BOT.side || []), ...(upd ? [upd] : [])].map(([k, v]) => `<p><b>${fmt(k)}</b> <span>${fmt(v)}</span></p>`).join('') +
  (BOT.inspired ? `<p class="mark"><span>Bot inspirado en ${fmt(BOT.inspired)}.</span></p>` : '');

/* Paleta de barras: azul niebla, pizarra, púrpura medianoche, vino ciruela y lila plata */
const PAL = [
  ['#9CC0D6', '#456B82'],
  ['#B3A4D4', '#4B2F6F'],
  ['#B96B90', '#592444'],
  ['#86A5BE', '#2E4156'],
  ['#DED4EC', '#7E6A99'],
  ['#C78FB0', '#693055'],
  ['#A4C2D4', '#39556E'],
  ['#C9BDD6', '#4B2F6F']
];
const RT = BOT.rating || [];
if (RT.length) {
  $('#rating').innerHTML = RT.map(([i, n, v], k) => {
    const x = Number(v) || 0, s = Math.max(0, Math.min(5, Math.round((x > 5 ? x / 20 : x) * 2) / 2)), [c1, c2] = PAL[k % PAL.length];
    const bars = [0, 1, 2, 3, 4].map(j => {
      const f = Math.max(0, Math.min(1, s - j));
      return `<i${f > 0 && f < 1 ? ' class="h"' : ''} style="--f:${f * 100}%;--d:${(.5 + (k * 5 + j) * .05).toFixed(2)}s"></i>`;
    }).join('');
    return `<div class="r a${k % 6}" style="--c1:${c1};--c2:${c2};--k:${k}" title="${esc(n)} ${s}/5">` +
      `<div class="rn"><span class="ri" aria-hidden="true">${i}</span><b>${esc(n)}</b><em><i class="fas fa-star" aria-hidden="true"></i> ${s}/5</em></div>` +
      `<div class="bars" role="img" aria-label="${esc(n)}: ${s} de 5">${bars}</div></div>`;
  }).join('');
} else { $('#rating').remove(); $('.rt').remove(); }

$('#plats').innerHTML = (BOT.plats || []).map(([n, i, u]) =>
  `<a class="pl" href="${esc(u)}" target="_blank" rel="noopener"><i class="fas ${esc(i)}"></i><span>${esc(n)}</span></a>`).join('');
$('#tags').innerHTML = (BOT.tags || []).map(t => `<span>${esc(t)}</span>`).join('');
if (!(BOT.tags || []).length) $('#tags').remove();

const BL = (typeof BOTS_LIST !== 'undefined' && Array.isArray(BOTS_LIST)) ? BOTS_LIST : [];
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const sinBot = b => !b || !b.url || !b.imagen || /ejemplo|your_|pr[oó]ximamente/i.test(b.nombre + b.imagen);
const regalo = '<svg class="g" aria-hidden="true"><use href="#gift"/></svg>';
const strip = $('#strip');

strip.addEventListener('error', e => {
  if (e.target.tagName !== 'IMG') return;
  e.target.parentNode.classList.add('gf');
  e.target.outerHTML = regalo;
}, true);

strip.onclick = e => {
  const g = e.target.closest('.gf[data-d]');
  if (!g) return;
  $('#gt').textContent = 'Regalo sorpresa';
  open('#m-gift');
};

const GR = [['Masculinos', 'm', b => norm(b.genero) !== 'femenino'], ['Femeninos', 'f', b => norm(b.genero) === 'femenino']];
strip.innerHTML = GR.map(([t, k, f]) => {
  const l = BL.filter(f);
  return l.length ? `<section class="grp ${k}"><h2 class="sec"><span>${t}</span></h2><div class="tiles">` +
    l.map((b, i) => sinBot(b)
      ? `<button class="bt gf" type="button" data-d="${i + 1}" aria-label="Regalo sorpresa: llegará pronto">${regalo}<span>Pronto</span></button>`
      : `<a class="bt" href="${esc(b.url)}" title="${esc(b.nombre)}"><img src="${esc(b.imagen)}" alt="" decoding="async"><span>${esc(b.nombre)}</span></a>`).join('') + '</div></section>' : '';
}).join('') || '<p class="empty">Los bots aparecerán aquí ♡</p>';

/* elige columnas y alto de las tarjetas para que TODOS los bots quepan sin scroll */
const fit = () => {
  const gs = [...strip.querySelectorAll('.grp')];
  if (!gs.length || !strip.clientWidth) return;
  const gap = parseFloat(getComputedStyle(gs[0].lastElementChild).rowGap) || 3;
  const gg = parseFloat(getComputedStyle(gs[0]).rowGap) || 3;
  const sg = parseFloat(getComputedStyle(strip).rowGap) || 3;
  const hh = gs.reduce((a, g) => a + g.firstElementChild.offsetHeight, 0);
  const ns = gs.map(g => g.lastElementChild.children.length);
  const W = strip.clientWidth, H = strip.clientHeight - hh - gg * gs.length - sg * (gs.length - 1);
  let best = null;
  for (let c = 3; c <= 20; c++) {
    const R = ns.reduce((a, n) => a + Math.ceil(n / c), 0);
    const w = (W - gap * (c - 1)) / c, h = (H - gap * R) / R, s = Math.min(w, h);
    if (!best || s > best.s) best = { s, c, h: Math.min(h, w * 1.35) };
  }
  strip.style.setProperty('--c', best.c);
  strip.style.setProperty('--th', Math.max(best.h, 30) + 'px');
};
new ResizeObserver(fit).observe(strip);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
fit();

/* cielo nocturno: gotas de rocío + destellos plateados + luciérnagas */
const rnd = (a, b) => a + Math.random() * (b - a);
$('#sky').innerHTML = Array.from({ length: 28 }, (_, k) => k < 10
  ? `<i class="sp dw fas ${k % 2 ? 'fa-droplet' : 'fa-star'}" style="left:${rnd(2, 96)}%;top:${rnd(0, 94)}%;font-size:${rnd(9, 17)}px;--r:${rnd(-25, 25)}deg;animation-duration:${rnd(9, 16)}s;animation-delay:-${rnd(0, 12)}s"></i>`
  : `<i class="sp ff" style="left:${rnd(2, 98)}%;top:${rnd(2, 98)}%;--s:${rnd(3, 7)}px;animation-duration:${rnd(2.6, 5.2)}s;animation-delay:-${rnd(0, 5)}s"></i>`).join('');

const au = $('#au'), S = BOT.songs || [], cv = $('#dimg'), LB = $('#lall');
let si = 0, li = -1;
const fm = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
const secs = t => typeof t === 'string' ? t.split(':').reduce((a, n) => a * 60 + (parseFloat(n) || 0), 0) : t;
const ly = () => ((S[si] && S[si].lyrics) || []).map(l =>
  Array.isArray(l) ? { time: secs(l[0]), line: l[1] } :
  typeof l === 'string' ? { line: l } : { ...l, time: l.time == null ? null : secs(l.time) });

cv.onload = () => cv.classList.add('ok');
cv.onerror = () => cv.classList.remove('ok');
const setCover = src => {
  if (!src) { cv.classList.remove('ok'); cv.removeAttribute('src'); return; }
  if (cv.getAttribute('src') !== src) { cv.classList.remove('ok'); cv.src = src; }
};

function load(i) {
  si = (i + S.length) % S.length;
  const s = S[si], L = ly();
  au.src = s.src;
  $('#st').textContent = s.title;
  $('#sa').textContent = s.artist;
  setCover(s.cover);
  LB.innerHTML = L.length
    ? L.map(l => l.line ? `<p${l.time != null ? ` data-t="${l.time}"` : ''}>${esc(l.line)}</p>` : '<p class="gap"></p>').join('')
    : '<p class="soon">La letra aparecerá aquí ♪</p>';
  LB.scrollTop = 0; li = -1;
  $('#fill').style.width = '0'; $('#cur').textContent = '0:00'; $('#dur').textContent = '0:00';
  $('#trk').setAttribute('aria-valuenow', 0);
}
const go = d => { load(si + d); au.play().catch(() => {}); };

if (S.length) {
  const fav = $('.fav-btn');
  fav.onclick = () => {
    const on = fav.classList.toggle('active');
    fav.setAttribute('aria-pressed', on);
    fav.firstElementChild.className = (on ? 'fas' : 'far') + ' fa-heart';
  };
  LB.onclick = e => {
    const p = e.target.closest('p[data-t]');
    if (p && au.duration) au.currentTime = +p.dataset.t;
  };
  $('#pp').onclick = () => au.paused ? au.play().catch(() => {}) : au.pause();
  $('#prev').onclick = () => go(-1);
  $('#next').onclick = () => go(1);
  au.onplay = au.onpause = () => {
    const p = !au.paused;
    document.querySelector('.player-card').classList.toggle('playing', p);
    $('#pp i').className = 'fas fa-' + (p ? 'pause' : 'play');
  };
  au.onended = () => go(1);
  au.onloadedmetadata = () => $('#dur').textContent = fm(au.duration);
  au.ontimeupdate = () => {
    $('#cur').textContent = fm(au.currentTime);
    const pc = au.duration ? au.currentTime / au.duration * 100 : 0;
    $('#fill').style.width = pc + '%';
    $('#trk').setAttribute('aria-valuenow', Math.round(pc));
    let k = -1;
    ly().forEach((l, j) => { if (l.time != null && au.currentTime >= l.time) k = j; });
    if (k !== li) {
      li = k;
      [...LB.children].forEach((p, j) => p.classList.toggle('on', j === k));
      const p = LB.children[k];
      if (p) LB.scrollTo({ top: p.offsetTop - LB.clientHeight / 2 + p.offsetHeight / 2, behavior: 'smooth' });
    }
  };

  const trk = $('#trk');
  let drag = false;
  const seek = e => {
    if (!au.duration) return;
    const r = trk.getBoundingClientRect();
    au.currentTime = Math.min(Math.max(e.clientX - r.left, 0), r.width) / r.width * au.duration;
  };
  trk.onpointerdown = e => { drag = true; trk.setPointerCapture(e.pointerId); seek(e); };
  trk.onpointermove = e => { if (drag) seek(e); };
  trk.onpointerup = trk.onpointercancel = () => { drag = false; };
  trk.onkeydown = e => {
    const d = e.key === 'ArrowRight' ? 5 : e.key === 'ArrowLeft' ? -5 : 0;
    if (d && au.duration) { au.currentTime = Math.min(Math.max(au.currentTime + d, 0), au.duration); e.preventDefault(); }
  };
  load(0);
} else {
  $('.music-section').remove();
}

let last;
const open = id => {
  last = document.activeElement;
  const m = $(id);
  m.classList.add('open');
  document.documentElement.classList.add('lock');
  m.querySelector('.x').focus();
};
const close = () => {
  const m = document.querySelector('.modal.open');
  if (!m) return;
  m.classList.remove('open');
  document.documentElement.classList.remove('lock');
  if (last) last.focus();
};

$('#wb').onclick = () => open('#m-wel');

$('#ft').textContent = AMIGOS.titulo; $('#fs').textContent = AMIGOS.texto;
$('#fh').textContent = AMIGOS.gracias; $('#fm').textContent = AMIGOS.mensaje;
$('#fl').innerHTML = (AMIGOS.lista || []).map(([n, r, f, u]) => {
  const t = u ? 'a' : 'div';
  return `<${t} class="fc"${u ? ` href="${esc(u)}" target="_blank" rel="noopener" aria-label="Visitar a ${esc(n)}"` : ''}>` +
    `<span class="av"><b aria-hidden="true">${esc(String(n).charAt(0).toUpperCase())}</b>${f ? `<img src="${esc(f)}" alt="" onerror="this.remove()">` : ''}</span>` +
    `<strong>${esc(n)}</strong><small>${esc(r)}</small></${t}>`;
}).join('');
$('#fb').onclick = () => open('#m-fr');

const BV = BIENVENIDA;
$('#wbody').innerHTML =
  `<div class="orn" aria-hidden="true">❄ ♡ ❄</div><h3 class="hello">${esc(BV.saludo)}</h3><p class="intro">${fmt(BV.intro)}</p>` +
  `<section class="pres"><div class="ptb"><span aria-hidden="true"><i class="fas fa-xmark"></i><i class="fas fa-rotate"></i><i class="fas fa-calendar-days"></i></span><b>${esc(BV.nombre)} ✧</b></div>` +
  `<figure class="pf"><span aria-hidden="true">♡</span>${BV.foto ? `<img src="${esc(BV.foto)}" alt="${esc(BV.nombre)}" onerror="this.remove()">` : ''}</figure>` +
  `<h2 class="alias">${esc(BV.alias)}</h2><div class="ptags">${list(BV.tags).map(t => `<span>${esc(t)}</span>`).join('')}</div></section>` +
  `<section class="why"><h4><i class="fas fa-heart" aria-hidden="true"></i>${esc(BV.porque)}</h4><p>${fmt(BV.mensaje)}</p></section>` +
  `<div class="sn"><section><h4>(ˊ▽ˋ)! sí</h4><p>${esc(BV.si)}</p></section><section class="no"><h4>(;ˊ∀ˋ) no</h4><p>${esc(BV.no)}</p></section></div>` +
  `<p class="intro cierre">${fmt(BV.cierre)}</p><p class="sign">con mucho amor,<br><span>${esc(BV.nombre)}</span> ♡</p>`;

document.querySelectorAll('.modal').forEach(m => m.onclick = e => { if (e.target === m || e.target.closest('.x')) close(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') return close();
  if (e.key !== 'Tab') return;
  const m = document.querySelector('.modal.open');
  if (!m) return;
  const f = [...m.querySelectorAll('button,a[href]')];
  if (!f.length) return;
  const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); }
  else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
});
