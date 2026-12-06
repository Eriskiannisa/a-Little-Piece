/* ========== EDIT DI SINI ========== */
const NAMA = "Ragi";       // nama yang ulang tahun
const PIN = "041200";        // tanggal lahir DDMMYY
const PESAN = "🌸";   // setelah "Happy Birthday! NAMA ..."
/* ================================== */

const $ = id => document.getElementById(id);
const show = id => { document.querySelectorAll('.scene').forEach(s => s.classList.remove('on')); $(id).classList.add('on'); if (['s7','s8','s9'].includes(id)) startFW(); };
const BLN = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const rand = (a, b) => a + Math.random() * (b - a);

$('nm').textContent = NAMA;
$('bd').textContent = BLN[+PIN.slice(2,4) - 1] + " " + +PIN.slice(0,2) + " · THE MOST SPECIAL DAY";
$('tkn').textContent = "Happy Birthday, " + NAMA + " · " + BLN[+PIN.slice(2,4) - 1] + " " + +PIN.slice(0,2);
$('m1').textContent = "Happy Birthday! " + NAMA + " " + PESAN;

/* bunga (SVG) */
const ring = (n,cy,rx,ry,f,off=0) => Array.from({length:n},(_,i) => `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${off+i*360/n} 50 50)"/>`).join('');
const sym = {
  sun:  ring(14,20,8,18,'#f59e0b') + ring(14,22,7,15,'#ffc21a',13) + '<circle cx="50" cy="50" r="19" fill="#5a3010"/><circle cx="50" cy="50" r="12" fill="#2e1606"/>',
  rose: ring(7,24,17,20,'#ff9bb8') + ring(7,30,13,15,'#ff6f9a',26) + '<circle cx="50" cy="50" r="13" fill="#e0457b"/><circle cx="50" cy="50" r="6" fill="#ff8fb1"/>',
  blue: ring(5,26,20,22,'#3d7bff') + ring(5,30,12,14,'#8fc2ff',36) + '<circle cx="50" cy="50" r="7" fill="#fff"/>',
  peony:ring(10,22,11,20,'#ffd0e0') + ring(10,28,9,14,'#fff',18) + '<circle cx="50" cy="50" r="8" fill="#ffb0c8"/>'
};
const KEYS = Object.keys(sym);
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute">' + KEYS.map(k => `<symbol id="f-${k}" viewBox="0 0 100 100">${sym[k]}</symbol>`).join('') + '</svg>');
const flower = (k, size, unit) => `<svg viewBox="0 0 100 100" style="width:${size}${unit};height:${size}${unit};animation-duration:${rand(9,18)}s;animation-direction:${Math.random()<.5?'normal':'reverse'}"><use href="#f-${k}"/></svg>`;

/* 1 -> 2 */
$('duo').onclick = () => { const a = $('bgm'); if (a.paused) a.play().catch(() => {}); show('s2'); };

/* 2. keypad */
let code = "";
const dots = [...$('dots').children];
["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach((k, n) => {
  const b = document.createElement('button');
  b.textContent = k;
  if (!k) { b.disabled = true; b.style.visibility = 'hidden'; }
  if (k === "⌫") b.className = 'ghost';
  b.style.setProperty('--i', n);
  b.onclick = () => { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); press(k); };
  $('pad').appendChild(b);
});
document.onkeydown = e => {
  if (!$('s2').classList.contains('on')) return;
  if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press("⌫");
};
function press(k){
  $('err').textContent = "";
  if (k === "⌫") code = code.slice(0, -1); else if (code.length < 6) code += k;
  dots.forEach((d, i) => d.classList.toggle('on', i < code.length));
  if (code.length === 6) setTimeout(check, 200);
}
function check(){
  if (code === PIN) {
    $('lock').textContent = '🔓'; $('lock').style.animation = 'tuing .6s';
    dots.forEach(d => d.style.animation = 'tuing .6s');
    setTimeout(() => show('s3'), 800); return;
  }
  $('lock').style.animation = 'shake .4s';
  $('err').textContent = "The code isn’t quite right yet; please try again.";
  $('dots').classList.add('shake');
  setTimeout(() => { $('dots').classList.remove('shake'); $('lock').style.animation = ''; code = ""; dots.forEach(d => d.classList.remove('on')); }, 450);
}

/* 3. kado -> bunga menutupi layar -> halaman ucapan */
let opened = false;
$('gift').onclick = () => {
  if (opened) return; opened = true;
  $('gift').classList.add('open');
  const ov = document.createElement('div'); ov.id = 'bloom'; document.body.appendChild(ov);
  for (let i = 0; i < 220; i++) {
    const s = document.createElement('span');
    s.innerHTML = flower(KEYS[i % 4], rand(12, 28), 'vmax');
    s.style.setProperty('--tx', rand(-58, 58) + 'vw');
    s.style.setProperty('--ty', rand(-58, 58) + 'vh');
    s.style.setProperty('--r', rand(-90, 90) + 'deg');
    s.style.animationDelay = rand(0, .35) + 's';
    ov.appendChild(s);
  }
  setTimeout(() => ov.classList.add('in'), 100);
  setTimeout(() => { show('s4'); ov.style.transition = 'opacity 1s'; ov.style.opacity = 0; }, 2400);
  setTimeout(() => ov.remove(), 3600);
};

/* 4. kue */
const COL = ['#7ec8ff','#ff9ec0','#ffd23f'], XS = [88,100,112];
const flame = x => `<g class="fire"><path d="M${x} 22C${x-6} 15 ${x-2} 8 ${x} 3 ${x+2} 8 ${x+6} 15 ${x} 22Z" fill="#ffb02e"/><path d="M${x} 21C${x-3} 17 ${x-1} 12 ${x} 9 ${x+1} 12 ${x+3} 17 ${x} 21Z" fill="#fff2a8"/></g>`;
let svg = '<ellipse cx="100" cy="128" rx="96" ry="9" fill="#f5dcd6"/>'
  + '<rect x="24" y="88" width="152" height="38" rx="12" fill="#f7cfd0"/><rect x="24" y="88" width="152" height="14" rx="8" fill="#ff8fb8"/>'
  + '<rect x="46" y="64" width="108" height="30" rx="9" fill="#ff8fb8"/><rect x="46" y="76" width="108" height="6" fill="#fff6f2"/>'
  + '<rect x="66" y="44" width="68" height="24" rx="8" fill="#fff"/><rect x="66" y="55" width="68" height="5" fill="#ffb3cf"/>';
XS.forEach((x, i) => {
  svg += `<g class="cg" tabindex="0" role="button" aria-label="Tiup lilin"><rect x="${x-2.5}" y="22" width="5" height="22" rx="1.5" fill="${COL[i]}"/>${flame(x)}<rect x="${x-7}" y="0" width="14" height="46" fill="#000" fill-opacity="0"/></g>`;
});
$('cake').innerHTML = svg;

const warna = ["#ff6f9a","#ffd23f","#3fbf86","#7ec8ff","#b69cff","#ff7a3d"], hias = ["✨","💖","⭐","🌸","🎀","💫"];
function pop(x, y){
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('i'); p.className = 'pop';
    if (i % 3 === 0) p.textContent = hias[i % hias.length];
    else Object.assign(p.style, {width:'7px', height:'14px', borderRadius:'3px', background:warna[i % warna.length]});
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.setProperty('--dx', rand(-110, 110) + 'px');
    p.style.setProperty('--dy', rand(-150, 60) + 'px');
    p.style.setProperty('--r', rand(-360, 360) + 'deg');
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}
let padam = 0;
document.querySelectorAll('.cg').forEach(g => {
  const tiup = () => {
    if (g.classList.contains('out')) return;
    g.classList.add('out');
    const b = g.getBoundingClientRect();
    pop(b.left + b.width / 2, b.top + b.height / 3);
    if (++padam === 3) { $('h4').textContent = "Yay! Selamat ulang tahun! 🎉"; setTimeout(() => show('s5'), 1200); }
  };
  g.onclick = tiup;
  g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') tiup(); };
});

/* musik (taruh file music.mp3 di folder yang sama) */
$('mus').onclick = () => { const a = $('bgm'); if (a.paused) a.play().catch(() => {}); else a.pause(); };
$('bgm').onplay = () => $('mus').classList.remove('off');
$('bgm').onpause = () => $('mus').classList.add('off');

/* 5. amplop -> album */
$('env').onclick = () => {
  const e = $('env'); if (e.classList.contains('open')) return;
  e.classList.add('open');
  setTimeout(() => show('s6'), 1500);
};

/* 6. album polaroid: ganti src & wish di sini (taruh foto di folder photos/) */
const PHOTOS = [
  {src:"photos/photo1.jpeg", emo:"🧸", cap:"#1", wish:"Semoga umurmu panjang, rezekimu deras kayak notifikasi diskon, dan semua hal buruk nyasar ke alamat yang salah."},
  {src:"photos/photo2.jpeg", emo:"🐥", cap:"#2", wish:"Semoga sinyalmu selalu penuh, harimu gak senin terus dan doa-doa kecilmu nggak nyangkut di langit."},
  {src:"photos/photo3.jpeg", emo:"🐰", cap:"#3", wish:"Semoga setiap langkahmu ketemu jalan yang mulus, dan kalau nyasar atau salah belok coba pake google maps aja"},
  {src:"photos/photo4.jpeg", emo:"🐻", cap:"#4", wish:"Semoga semua kerja kerasmu dibayar lunas, tanpa cicilan dan tanpa biaya admin"},
  {src:"photos/photo5.jpeg", emo:"🦄", cap:"#5", wish:"Semoga kamu sehat dan bahagia. Makan yang bener, tidur yang cukup. Kalau capek, ingat: istirahat itu bukan menyerah, itu ngecas baterai"},
  {src:"photos/photo6.jpeg", emo:"🐱", cap:"#6", wish:"Terima kasih sudah jadi kamu. Selamat ulang tahun, tambah umur, tambah ganteng, tapi tetap aku yang paling lucu"}
];
let cur = 0;
function render(i, dir = 1){
  cur = i; const p = PHOTOS[i], pg = $('pg');
  pg.innerHTML = `<div class="pol" style="--rot:${i % 2 ? 3 : -3}deg"><img src="${p.src}" alt="" onerror="this.outerHTML='<div class=ph>${p.emo}</div>'"><span class="cap">${p.cap}</span></div><p class="wish">${p.wish}</p>`;
  pg.style.setProperty('--dir', dir * 30 + 'px');
  pg.classList.remove('turn'); void pg.offsetWidth; pg.classList.add('turn');
  $('cnt').textContent = (i + 1) + " / " + PHOTOS.length;
  $('nxt').textContent = i === PHOTOS.length - 1 ? "Lanjut 💌" : "›";
  $('prev').style.visibility = i === 0 ? 'hidden' : 'visible';
  fitPage();
}
const bukaAlbum = () => { if ($('book').classList.contains('open')) return; $('book').classList.add('open'); $('ctl').classList.add('on'); render(0); };
$('cover').onclick = bukaAlbum;
$('cover').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') bukaAlbum(); };
$('prev').onclick = () => { if (cur > 0) render(cur - 1, -1); };
$('nxt').onclick = () => { if (cur < PHOTOS.length - 1) render(cur + 1); else show('s7'); };

/* 7. ticket + kembang api (tap layar untuk menembak) */
const cv = $('fw'), cx = cv.getContext('2d');
let FW = 0, parts = [], rk = [], last = 0;
const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener('resize', () => { if (FW) fit(); });
function boom(x, y){
  const h = rand(0, 360);
  for (let i = 0; i < 70; i++) { const a = rand(0, 6.283), s = rand(1, 5.5);
    parts.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c: `hsl(${h + rand(-25, 25)},100%,${rand(60, 80)}%)`}); }
}
const launch = () => rk.push({x: rand(.15, .85) * cv.width, y: cv.height, vy: -rand(8, 11), ty: rand(.12, .4) * cv.height});
function loop(t){
  if (!['s7','s8','s9'].some(id => $(id).classList.contains('on'))) { FW = 0; return; }
  cx.globalCompositeOperation = 'destination-out'; cx.fillStyle = 'rgba(0,0,0,.2)'; cx.fillRect(0, 0, cv.width, cv.height);
  cx.globalCompositeOperation = 'source-over';
  if (t - last > 650) { launch(); last = t; }
  rk = rk.filter(r => { r.y += r.vy; cx.fillStyle = '#fff'; cx.fillRect(r.x, r.y, 3, 8); if (r.y <= r.ty) { boom(r.x, r.y); return false; } return true; });
  parts = parts.filter(p => { p.x += p.vx; p.y += p.vy; p.vx *= .98; p.vy = p.vy * .98 + .06; p.l -= .012;
    if (p.l <= 0) return false; cx.globalAlpha = p.l; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.4, 0, 6.283); cx.fill(); return true; });
  cx.globalAlpha = 1; requestAnimationFrame(loop);
}
function startFW(){ fit(); if (FW) return; FW = 1; parts = []; rk = []; [0, 250, 500].forEach(d => setTimeout(launch, d)); requestAnimationFrame(loop); }
$('s7').addEventListener('pointerdown', e => boom(e.clientX, e.clientY));

/* otomatis mengecilkan foto/tulisan supaya isi halaman album selalu muat tanpa scroll */
function fitPage(){
  const box = document.querySelector('.pgx'), pg = $('pg'), pol = pg.querySelector('.pol'), w = pg.querySelector('.wish');
  if (!pol || !w) return;
  pol.style.width = ''; w.style.fontSize = '';
  const base = parseFloat(getComputedStyle(w).fontSize);
  let s = 1;
  while (pg.offsetHeight > box.clientHeight - 28 && s > .5) {
    s -= .05; pol.style.width = (66 * s) + '%'; w.style.fontSize = (base * Math.max(s, .85)) + 'px';
  }
}
addEventListener('resize', () => fitPage());
if (document.fonts) document.fonts.ready.then(() => fitPage());

$('s9').addEventListener('pointerdown', e => boom(e.clientX, e.clientY));

/* 7 -> 8: buka tiket */
const tk = $('tkw');
const bukaTiket = () => { if (tk.classList.contains('open')) return; tk.classList.add('open'); setTimeout(() => show('s8'), 800); };
tk.onclick = bukaTiket;
tk.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') bukaTiket(); };

/* 8. kupon: ganti teks/emoji di sini, pilihan maksimal 2 */
const VOUCHERS = [
  {e:"🍜", t:"Dinner on Me"},
  {e:"🎬", t:"Cinema Date"},
  {e:"💞", t:"One Full Day Together"},
  {e:"🍳", t:"Homecooked Meal"},
  {e:"🎁", t:"Little Secret Gift"},
  {e:"🧳", t:"Trip Date"}
];
const picked = new Set();
const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
VOUCHERS.forEach((v, n) => {
  const b = document.createElement('button'); b.className = 'vc'; b.style.setProperty('--i', n);
  b.innerHTML = `<div class="vi"><div class="vm"><span class="em">${v.e}</span><span>${v.t}</span></div><div class="vs"><span class="bar"></span><small>NO.0${n + 1}</small></div></div>`;
  b.onclick = () => {
    if (!picked.has(n) && picked.size >= 2) { replay(b, 'no'); $('pickinfo').textContent = "Maksimal 2 ya 😊 lepas salah satu dulu"; return; }
    if (picked.has(n)) picked.delete(n); else picked.add(n);
    b.classList.toggle('sel', picked.has(n)); replay(b, 'hit');
    $('pickinfo').textContent = "Dipilih " + picked.size + " / 2";
    $('vok').disabled = picked.size !== 2;
  };
  $('vgrid').appendChild(b);
});
$('vok').onclick = () => {
  $('vres').innerHTML = [...picked].sort().map((n, i) => `<div class="vr" style="--i:${i}"><div class="vri"><div class="vl"><span class="em">${VOUCHERS[n].e}</span><div><small>VOUCHER ♥</small><b>${VOUCHERS[n].t}</b></div></div><div class="vrs"><span class="bar"></span><small>NO.0${n + 1}</small></div></div></div>`).join('');
  show('s9');
};

/* confetti di latar halaman kue */
const CC = ["#ff8fb1","#ffd23f","#8fe3c9","#ffffff","#b69cff","#ff7a3d"];
for (let i = 0; i < 46; i++) {
  const s = document.createElement('i'); s.className = 'cfx'; const w = rand(6, 11);
  s.style.cssText = `left:${rand(0,100)}%;width:${w}px;height:${Math.random() < .5 ? w : w * 2}px;background:${CC[i % 6]};border-radius:${Math.random() < .4 ? '50%' : '2px'};animation-duration:${rand(6,13)}s;animation-delay:${-rand(0,13)}s`;
  s.style.setProperty('--dx', rand(-60, 60) + 'px'); s.style.setProperty('--r', rand(180, 900) + 'deg');
  $('conf').appendChild(s);
}
