// Rutas vigiladas: cada noche se mira en Google Flights una ruta elegida (todo un mes o unas fechas) y, una vez por semana, también en Skyscanner.
// Una búsqueda trae los precios de todo el mes; otra, las compañías de un día. Se alternan para gastar una por ruta y noche.
// Solo las puede usar la cuenta apuntada en ajustes como «dueno», porque el cupo gratuito es de todos. r: lo que se ha pedido; res: lo que se ha encontrado
import { quien } from './cuenta.js';
import { manda, novedad } from './avisos.js';
export const CABEN = 2;
const DIA = 864e5, hoy = () => new Date().toISOString().slice(0, 10), mas = (s, n) => new Date(Date.parse(s) + n * DIA).toISOString().slice(0, 10);
const fecha = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s, entero = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
const iata = s => /^[A-Z]{3}$/.test(s || ''), aeros = s => /^[A-Z]{3}(,[A-Z]{3}){0,5}$/.test(s || ''), viva = r => r.mes ? r.mes >= hoy().slice(0, 7) : r.ida > hoy();

function rutaOk(r) {
  if (!r || ![r.o, r.d, r.oc, r.dc].every(iata) || r.o === r.d || ![r.oa, r.da].every(aeros)) return null;
  if (r.mes ? !/^\d{4}-(0[1-9]|1[0-2])$/.test(r.mes) || r.mes < hoy().slice(0, 7) || r.mes > mas(hoy(), 320).slice(0, 7) || !entero(r.n, 1, 40) : !fecha(r.ida) || !fecha(r.vuelta) || r.ida <= hoy() || r.vuelta < r.ida || r.vuelta > mas(hoy(), 329)) return null;
  return { o: r.o, d: r.d, oa: r.oa, da: r.da, oc: r.oc, dc: r.dc, mes: r.mes || '', n: r.mes ? r.n : Math.round((Date.parse(r.vuelta) - Date.parse(r.ida)) / DIA), ida: r.mes ? '' : r.ida, vuelta: r.mes ? '' : r.vuelta, esc: entero(r.esc, 0, 2) ? r.esc : 2, sky: !!r.sky,
    lim: Math.min(1e5, Math.max(0, Math.round(+r.lim) || 0)), t: String(r.t || '').replace(/[\u0000-\u001f]/g, ' ').slice(0, 60), mo: /^[A-Z]{3}$/.test(r.mo || '') ? r.mo : 'EUR', l: r.l === 'en' ? 'en' : 'es' };
}
const clave = r => [r.o, r.d, r.mes, r.n, r.ida, r.vuelta, r.esc].join();

export async function rutas(req, env) {
  const cuerpo = await req.text(); let j = null;
  try { j = cuerpo.length < 5000 ? JSON.parse(cuerpo) : null; } catch {}
  const c = j && await quien(env, j.sesion); if (!c) return [{ error: 'La sesión ha caducado. Vuelve a entrar' }, 401];
  const lista = async () => (await env.DB.prepare('SELECT id, r, res FROM rutas WHERE cuenta = ? ORDER BY t').bind(c).all()).results.map(x => { const { T, dia, fin, pend, ul, ...res } = JSON.parse(x.res); return { id: x.id, r: JSON.parse(x.r), res }; });
  if ((await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'dueno'").first())?.v !== c) return [{ caben: 0, rutas: [] }];
  if (j.borra) await env.DB.prepare('DELETE FROM rutas WHERE id = ? AND cuenta = ?').bind(String(j.borra), c).run();
  if (j.ruta) {
    const r = rutaOk(j.ruta), id = /^r[0-9a-f]{8}$/.test(j.id || '') ? j.id : ''; if (!r || !id) return [{ error: 'Los datos de la ruta no son válidos' }, 400];
    const L = await lista(), ya = L.find(x => x.id === id);
    if (ya) { if (clave(ya.r) !== clave(r)) return [{ error: 'Para cambiar la ruta, crea otra' }, 400]; await env.DB.prepare('UPDATE rutas SET r = ?, res = CASE WHEN ? THEN json_remove(res, \'$.ul\') ELSE res END WHERE id = ? AND cuenta = ?').bind(JSON.stringify(r), ya.r.lim !== r.lim ? 1 : 0, id, c).run(); }
    else { if (L.length >= CABEN) return [{ error: 'Solo caben ' + CABEN + ' rutas' }, 403]; await env.DB.prepare('INSERT INTO rutas (id, cuenta, r, res, t) VALUES (?, ?, ?, ?, ?)').bind(id, c, JSON.stringify(r), '{"h":[],"dias":{},"ops":{}}', Date.now()).run(); }
  }
  return [{ caben: CABEN, rutas: await lista() }];
}

// De una lista de vuelos, el mejor de cada compañía
const porCia = L => { const m = {}; for (const x of L) if (!(m[x.a]?.p <= x.p)) m[x.a] = x; return Object.values(m).sort((a, b) => a.p - b.p).slice(0, 8); };
const unidas = l => [...new Set(l.filter(Boolean))].join(' y ').slice(0, 60);
const guardaOps = (e, dep, x) => { const h = hoy(); e.ops[dep] = { ...e.ops[dep], ...x }; e.ops = Object.fromEntries(Object.entries(e.ops).filter(([d]) => d > h).sort((a, b) => Math.max(b[1].t || 0, b[1].ts || 0) - Math.max(a[1].t || 0, a[1].ts || 0)).slice(0, 10)); };
const mejor = e => Object.entries(e.dias).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1))[0];

const TAREAS = {
  // Todo el mes de una vez
  async mes(env, r, e, K) {
    const j = await K.calendario({ oa: r.oc, da: r.dc, ida: r.mes + '-01', n: r.n, directo: r.esc === 0, una: r.esc === 1, auto: false, fresco: true }, env), d = Object.entries(j.dias || {}).filter(([k]) => k.startsWith(r.mes) && k > hoy());
    e.ult = 'mes'; if (!d.length) return 'vacio'; e.dias = Object.fromEntries(d);
  },
  // Las compañías de un día: de los tres más económicos, el que lleva más sin mirarse
  async dia(env, r, e, K) {
    const top = Object.entries(e.dias).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 3), dep = r.mes ? top.sort((a, b) => (e.ops[a[0]]?.t || 0) - (e.ops[b[0]]?.t || 0))[0]?.[0] : r.ida;
    if (!dep) return 'vacio';
    const j = await K.google({ oa: r.oa, da: r.da, ida: dep, vuelta: r.mes ? mas(dep, r.n) : r.vuelta, directo: r.esc === 0, una: r.esc === 1, auto: false }, env), L = j.vuelos.filter(v => r.esc === 2 || v.escalas.length <= r.esc);
    e.ult = 'dia'; guardaOps(e, dep, { t: Date.now(), g: porCia(L.map(v => ({ a: unidas(v.tramos.map(x => x.air)), e: v.escalas.length, m: v.min, p: v.p }))) });
    if (L.length) e.dias[dep] = Math.min(...L.map(v => v.p)); else delete e.dias[dep];
  },
  async sky(env, r, e, K) {
    const dep = r.mes ? mejor(e)?.[0] : r.ida; if (!dep) return 'vacio';
    const j = await K.skyscanner({ o: r.o, d: r.d, ida: dep, vuelta: r.mes ? mas(dep, r.n) : r.vuelta, directo: false }, env), n = v => Math.max(...v.tramos.map(l => l.esc)), L = j.vuelos.filter(v => r.esc === 2 || n(v) <= r.esc);
    e.sky = hoy(); guardaOps(e, dep, { ts: Date.now(), s: porCia(L.map(v => ({ a: unidas(v.tramos.flatMap(l => l.air)), e: n(v), m: v.tramos[0].min, p: v.p, w: v.web, l: /^https:\/\//.test(v.link) ? v.link : '' }))) });
  }
};

// Cada llamada hace una búsqueda. Devuelve true si ha hecho algo; si no, cuántas rutas hay
export async function noche(env, K) {
  const { results } = await env.DB.prepare('SELECT id, r, res FROM rutas ORDER BY t').all(), h = hoy(), hay = [];
  for (const x of results) { const r = JSON.parse(x.r); if (viva(r)) hay.push({ id: x.id, r, e: JSON.parse(x.res) }); else await env.DB.prepare('DELETE FROM rutas WHERE id = ?').bind(x.id).run(); }
  const x = hay.find(x => x.e.dia !== h || !x.e.fin); if (!x) return hay.length;
  const { id, r, e } = x, guarda = () => env.DB.prepare("UPDATE rutas SET res = json_set(?1, '$.ul', CASE WHEN ?3 = json_extract(r, '$.lim') THEN json_extract(?1, '$.ul') END) WHERE id = ?2").bind(JSON.stringify(e), id, r.lim).run();
  if (e.dia !== h) { e.dia = h; e.fin = 0; delete e.pend; delete e.err; delete e.ok; e.dias = Object.fromEntries(Object.entries(e.dias).filter(([d]) => d > h));
    e.T = [...(!r.mes ? ['dia'] : !Object.keys(e.dias).length ? ['mes', 'dia'] : [e.ult === 'mes' ? 'dia' : 'mes']), ...(r.sky && !(e.sky > mas(h, -7)) ? ['sky'] : [])]; }
  const que = e.T.shift(); await guarda(); // lo pendiente se apunta antes de empezar, para que un fallo no la atasque
  if (que) {
    const c = await K.cuantas(env);
    if (c && c.quedan < 10) { e.err = 'cupo'; e.T = []; }
    else try { const v = await TAREAS[que](env, r, e, K); if (v) e.err ||= v; else if (que !== 'sky') { e.ok = 1; e.t = Date.now(); delete e.err; } } catch (z) { if (que !== 'sky') e.err ||= z?.lleno ? 'cupo' : 'fallo'; }
  }
  if (!e.T.length) { e.fin = 1; const m = mejor(e);
    if (e.ok && m) { const a = { id, h: e.h, limit: r.lim, step: 1e9, on: { limit: r.lim > 0 }, ul: e.ul, t: r.t, s: '', mo: r.mo, l: r.l }, g = await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'cambio'").first();
      e.pend = novedad(a, m[1], h, mas(h, -1), g ? JSON.parse(g.v).r : {}); e.ul = a.ul; e.h = [...e.h.filter(y => y[0] !== h), [h, m[1]]].slice(-90); } }
  await guarda(); return true;
}

// Por la mañana, a los móviles de la cuenta
export async function avisa(env) {
  const { results } = await env.DB.prepare("SELECT id, cuenta, json_extract(res, '$.pend') p FROM rutas WHERE json_extract(res, '$.pend') IS NOT NULL").all();
  for (const x of results) {
    await env.DB.prepare("UPDATE rutas SET res = json_remove(res, '$.pend') WHERE id = ?").bind(x.id).run();
    const M = (await env.DB.prepare('SELECT id, sub FROM moviles WHERE cuenta = ? LIMIT 5').bind(x.cuenta).all()).results;
    for (const m of M) if (await manda(env, JSON.parse(m.sub), JSON.parse(x.p)).catch(() => false) === null) await env.DB.prepare('DELETE FROM moviles WHERE id = ?').bind(m.id).run();
  }
}
