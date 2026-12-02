const SISTEMICAS = [
  { t: 'Hipertensión arterial', g: [['Cavidad oral', ['Xerostomía', 'Agrandamiento gingival', 'Sangrado']], ['Sistémico', ['Bacterias al torrente sanguíneo', 'Daño vascular', 'Riesgo de infarto/ACV']]] },
  { t: 'Osteoporosis', g: [['Efecto de los bifosfonatos', ['Inhiben la angiogénesis y la formación ósea']], ['Cicatrización', ['Osteonecrosis maxilar post-quirúrgica']]] },
  { t: 'Antidepresivos', g: [['Mecanismo', ['Anticolinérgico: bloqueo SNC/SNP']], ['Cavidad oral', ['Xerostomía', 'Bruxismo', 'Disgeusia', 'Baja higiene por apatía']], ['Oftalmológico', ['Ojo seco', 'Visión borrosa', 'Midriasis', 'Glaucoma agudo']]] },
  { t: 'Enfermedades respiratorias (asma/EPOC)', g: [['Cavidad oral', ['Xerostomía', 'Candidiasis por inhaladores', 'Caries', 'Gingivitis por pH']]] },
  { t: 'Enfermedades renales', g: [['Cavidad oral', ['Osteodistrofia renal: pérdida de hueso alveolar y de dientes']], ['Sangrado', ['Alteración plaquetaria', 'Sangrado gingival']]] },
  { t: 'Oncológico', g: [['Quimioterapia', ['Mucositis oral', 'Úlceras dolorosas', 'Disgeusia', 'Infecciones por cándida']], ['Maxilares', ['Osteonecrosis de los maxilares']], ['Oftalmológico', ['Ojo seco', 'Queratitis', 'Retinopatía']]] },
  { t: 'Diabetes', g: [['Cavidad oral', ['Inflamación y pérdida de hueso/dientes', 'Retraso de la cicatrización']], ['Saliva', ['Exceso de glucosa', 'Caries', 'Cándida']]] },
  { t: 'Consumo problemático', g: [['Drogas', ['Xerostomía', 'Caries', 'Periodontitis', 'Bruxismo y ATM', 'Perforación nasal/paladar']], ['Tabaquismo', ['Lesiones precancerosas']]] }
];

const $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// Repercusiones sistémicas: pestañas accesibles
const tabs = $('#sis-tabs'), panel = $('#sis-panel');
function showSis(i) {
  tabs.querySelectorAll('button').forEach((b, k) => {
    b.setAttribute('aria-selected', k === i);
    b.tabIndex = k === i ? 0 : -1;
  });
  const d = SISTEMICAS[i];
  panel.setAttribute('aria-labelledby', 'tab' + i);
  panel.innerHTML = '<h4>' + esc(d.t) + '</h4>' + d.g.map(([h, l]) =>
    '<div class="sis-group"><h5>' + esc(h) + '</h5><ul>' + l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>').join('');
}
SISTEMICAS.forEach((d, i) => {
  const b = document.createElement('button');
  b.id = 'tab' + i; b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = d.t;
  b.addEventListener('click', () => showSis(i));
  b.addEventListener('keydown', e => {
    const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!n) return;
    e.preventDefault();
    const j = (i + n + SISTEMICAS.length) % SISTEMICAS.length;
    showSis(j); tabs.children[j].focus();
  });
  tabs.appendChild(b);
});
showSis(0);

// Defunciones por año (estadísticas vitales)
const ANIOS = [[2021, 109, 38], [2022, 84, 59], [2023, 96, 77], [2024, 61, 18], [2025, 147, null]];
const MAXA = 173;
$('#anios').innerHTML = '<p class="leyenda"><i class="d"></i> Diabetes <i class="h"></i> Hipertensión</p>' + ANIOS.map(([a, d, h]) =>
  '<div class="fila"><span class="y">' + a + '</span><span class="barra"><i class="d" style="width:' + (d / MAXA * 100) + '%"></i>' +
  (h ? '<i class="h" style="width:' + (h / MAXA * 100) + '%"></i>' : '') + '</span><span class="n">' + d + (h ? ' + ' + h + ' = ' + (d + h) : ' diabetes (HTA no codificada*)') + '</span></div>').join('');

// Navegación: sección activa
const links = [...document.querySelectorAll('.nav a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach(s => io.observe(s));

// Modo presentación: oculta las notas de revisión
const pres = $('#pres');
function setPres(on) {
  document.body.classList.toggle('presentando', on);
  pres.setAttribute('aria-pressed', on);
  pres.textContent = on ? 'Mostrar notas de revisión' : 'Modo presentación';
  try { localStorage.setItem('pres', on ? '1' : '0'); } catch (_) {}
}
pres.addEventListener('click', () => setPres(!document.body.classList.contains('presentando')));
try { if (localStorage.getItem('pres') === '1') setPres(true); } catch (_) {}

// Pantalla completa
const full = $('#full');
if (!document.documentElement.requestFullscreen) full.hidden = true;
full.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa'; });

// Estado de conexión
const net = $('#net');
const upd = () => { net.textContent = navigator.onLine ? 'En línea' : 'Sin conexión (modo offline)'; net.classList.toggle('off', !navigator.onLine); };
addEventListener('online', upd); addEventListener('offline', upd); upd();

// Instalación
let ev;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; $('#instalar').hidden = false; });
$('#instalar').addEventListener('click', async () => { if (ev) { ev.prompt(); ev = null; $('#instalar').hidden = true; } });

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
