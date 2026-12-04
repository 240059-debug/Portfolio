const $ = id => document.getElementById(id);
$('jahr').textContent = new Date().getFullYear();

// Flashbang statt hellem Modus
let audio;
function flashSound() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio = new Ctx();
  const t = audio.currentTime;
  // Knall: abklingendes Rauschen
  const puffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const daten = puffer.getChannelData(0);
  for (let n = 0; n < daten.length; n++) daten[n] = (Math.random() * 2 - 1) * Math.exp(-n / (audio.sampleRate * 0.12));
  const knall = audio.createBufferSource(), laut = audio.createGain();
  knall.buffer = puffer; laut.gain.value = 0.5;
  knall.connect(laut).connect(audio.destination); knall.start(t);
  // Ohrenpfeifen
  const ton = audio.createOscillator(), g = audio.createGain();
  ton.frequency.value = 3500;
  g.gain.setValueAtTime(0.12, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 3.5);
  ton.connect(g).connect(audio.destination); ton.start(t); ton.stop(t + 3.5);
}
$('theme').onclick = () => {
  $('flash').style.display = 'block';
  $('zurueck').focus();
  flashSound();
};
$('zurueck').onclick = () => {
  $('flash').style.display = 'none';
  if (audio) { audio.close(); audio = null; }
};

// Schreibmaschinen-Effekt
const rollen = ['HTL-Schüler', 'Informatik-Fan'];
let r = 0, i = 0, loeschen = false;
(function tippen() {
  const wort = rollen[r];
  i += loeschen ? -1 : 1;
  $('typing').textContent = wort.slice(0, i) || ' ';
  let pause = loeschen ? 50 : 110;
  if (!loeschen && i === wort.length) { loeschen = true; pause = 1500; }
  else if (loeschen && i === 0) { loeschen = false; r = (r + 1) % rollen.length; }
  setTimeout(tippen, pause);
})();

// Einblenden beim Scrollen
const beobachter = new IntersectionObserver(eintraege => eintraege.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.remove('hidden');
  e.target.querySelectorAll('[data-wert]').forEach(b => b.style.width = b.dataset.wert + '%');
  beobachter.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => { el.classList.add('hidden'); beobachter.observe(el); });

// Mobiles Menü nach Klick schließen
document.querySelectorAll('#menu .nav-link').forEach(a => a.addEventListener('click', () => {
  if ($('menu').classList.contains('show')) bootstrap.Collapse.getOrCreateInstance($('menu')).hide();
}));

// Discord-Tag kopieren
$('kopieren').onclick = async () => {
  try { await navigator.clipboard.writeText('syntex2699'); $('kopieren').textContent = 'Kopiert!'; }
  catch { $('kopieren').textContent = 'Bitte den Tag markieren und kopieren'; }
};
