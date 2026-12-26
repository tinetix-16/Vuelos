// Intermediario de Vuelos (Cloudflare Worker): lee precios de Aviasales sin enseñar la clave.
// La clave NO va aquí: se guarda en Cloudflare como secreto con el nombre TRAVELPAYOUTS_TOKEN.
import * as avisos from './avisos.js';
import { cuenta, cliente } from './cuenta.js';
import * as clima from './clima.js';
import * as noche from './noche.js';
import * as rutas from './rutas.js';
const API = 'https://api.travelpayouts.com/aviasales/v3/';
const WEBS = ['https://tinetix-16.github.io'];
const DIA = 864e5;

const fecha = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const mas = (s, n) => new Date(Date.parse(s) + n * DIA).toISOString().slice(0, 10);
const mes = s => s.slice(0, 7);
const iata = s => /^[A-Z]{3}$/.test(s || '');
const hoy = () => new Date().toISOString().slice(0, 10);

async function pedir(env, que, params) {
  const u = new URL(API + que);
  for (const [k, v] of Object.entries({ currency: 'eur', market: env.mk || 'es', ...params })) if (v !== '' && v != null) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { 'X-Access-Token': env.TRAVELPAYOUTS_TOKEN.trim() }, cf: { cacheTtlByStatus: { '200-299': 1800, '300-599': 0 }, cacheEverything: true } });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.success === false) throw { estado: r.status, detalle: String(j?.error || 'sin detalle').slice(0, 200) };
  return Object.values(j.data || {});
}

// Día en que alguien vio el precio: viene en el enlace como DDMMAAAA
const visto = l => { const m = /search_date=(\d{2})(\d{2})(\d{4})/.exec(l || ''); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
const limpio = x => ({ o: x.origin, d: x.destination, p: x.price, air: x.airline, dep: x.departure_at, ret: x.return_at || '', esc: x.transfers || 0, escV: x.return_transfers || 0, min: x.duration_to || (x.return_at ? 0 : x.duration) || 0, minV: x.duration_back || 0, web: x.gate || '', v: visto(x.link), link: x.link || '' });

// Horario: cuatro márgenes de horas (sale y llega la ida, sale y llega la vuelta). La llegada sale de la duración y de la hora local que trae el otro trayecto; su día va de las 5 h a las 29 h, para que las 2 de la madrugada cuenten como tarde y no como pronto
const leerH = s => /^(\d{1,2}-\d{1,2})(,\d{1,2}-\d{1,2}){3}$/.test(s || '') ? s.split(',').map(x => x.split('-').map(n => n * 60)) : null;
const minu = s => +s.slice(11, 13) * 60 + +s.slice(14, 16);
const zona = s => { const m = /([+-])(\d\d):(\d\d)$/.exec(s); return m ? (m[1] === '-' ? -1 : 1) * (m[2] * 60 + +m[3]) : 0; };
const entre = (t, [a, b]) => (a === 0 && b === 1440) || (t !== null && t >= a && t <= b);
const llega = (dep, min, otra) => min ? (((minu(dep) - zona(dep) + min + zona(otra)) % 1440) + 1440) % 1440 : null;
const tope = (t, x) => entre(t === null ? null : t < 300 ? t + 1440 : t, x[0] <= 300 && x[1] >= 1740 ? [0, 1440] : x);
const cabe = (v, h) => !h || (entre(minu(v.dep), h[0]) && (!v.ret || (tope(llega(v.dep, v.min, v.ret), h[1]) && entre(minu(v.ret), h[2]) && tope(llega(v.ret, v.minV, v.dep), h[3]))));

// Varias consultas a la vez. Si falla alguna se sigue con el resto; si fallan todas, se avisa.
async function varias(env, lista) {
  const rs = await Promise.allSettled(lista.map(([que, ps]) => pedir(env, que, ps))), mal = rs.filter(r => r.status === 'rejected');
  if (mal.length === rs.length) throw mal[0].reason;
  return { filas: rs.map(r => (r.value || []).map(limpio)), fallos: mal.length };
}

// Todos los destinos. Con entero, lo mejor del mes sin mirar los días. Si no, primero las fechas pedidas (x: 1) y, donde no hay precio, el mejor viaje de ese mismo mes (x: 0)
async function explorar({ o, ida, vuelta, margen, directo, entero, h }, env) {
  const base = { origin: o, direct: directo, sorting: 'price', limit: 1000, one_way: !vuelta }, lista = [], unicos = h ? [true, false] : [true]; // con horario hacen falta también los vuelos que no son el de mejor precio
  if (!entero) for (let i = -margen; i <= margen; i++) if (mas(ida, i) >= hoy()) for (const unique of unicos) lista.push(['prices_for_dates', { ...base, unique, departure_at: mas(ida, i), return_at: vuelta && mas(vuelta, i) }]);
  const exactas = lista.length;
  for (const unique of unicos) lista.push(['prices_for_dates', { ...base, unique, departure_at: mes(ida), return_at: vuelta && mes(vuelta) }]);
  const { filas, fallos } = await varias(env, lista), mejor = {};
  filas.forEach((f, i) => { for (const v of f) {
    if (!cabe(v, h)) continue;
    v.x = entero || i < exactas ? 1 : 0; delete v.link;
    const m = mejor[v.d]; if (v.d !== o && (!m || (v.x === m.x && v.p < m.p))) mejor[v.d] = v;
  } });
  return { vuelos: Object.values(mejor).sort((a, b) => a.p - b.p), fallos };
}

// Un mes entero con los días que se quiere estar en destino: pregunta por cada día de salida (parte 1: del 1 al 15; parte 2: el resto) y se queda con el mejor viaje de cada destino que cumple los días
const sigue = m => { const d = new Date(Date.parse(m + '-01')); d.setUTCMonth(d.getUTCMonth() + 1); return d.toISOString().slice(0, 7); };
const dias = v => Math.round((Date.parse(v.ret.slice(0, 10)) - Date.parse(v.dep.slice(0, 10))) / DIA);
async function estancia({ o, ida, min, max, pag, directo, h }, env) {
  const m = mes(ida), base = { origin: o, one_way: false, direct: directo, sorting: 'price', limit: 1000 }, mejor = {}, lista = [];
  for (const r of pag === 1 ? [m, sigue(m)] : []) lista.push(['prices_for_dates', { ...base, departure_at: m, return_at: r, unique: false }]);
  for (let f = pag === 1 ? m + '-01' : m + '-16'; mes(f) === m && (pag !== 1 || f <= m + '-15'); f = mas(f, 1)) if (f >= hoy())
    for (const r of new Set([mes(mas(f, min)), mes(mas(f, max))])) lista.push(['prices_for_dates', { ...base, departure_at: f, return_at: r, unique: !h }]);
  if (!lista.length) return { vuelos: [], fallos: 0 };
  const { filas, fallos } = await varias(env, lista);
  for (const f of filas) for (const v of f) { const n = dias(v); if (v.d !== o && n >= min && n <= max && !(mejor[v.d]?.p <= v.p) && cabe(v, h)) { delete v.link; v.x = 1; mejor[v.d] = v; } }
  return { vistos: filas.reduce((s, f) => s + f.length, 0), destinos: Object.keys(mejor).length, vuelos: Object.values(mejor).sort((a, b) => a.p - b.p), fallos };
}

// El mes, paso a paso: 1) para cada destino, el día de ida con mejor precio del mes; 2) desde ese día, la vuelta con mejor precio dentro de los días pedidos.
// Las vueltas se piden por día hacia la ciudad de origen, en dos partes (3 y 4), y la app se queda con la mejor de cada destino.
async function pasos({ o, ida, min, max, pag, directo, h }, env) {
  const m = mes(ida), base = { one_way: true, unique: true, direct: directo, sorting: 'price', limit: 1000 }, fin = mas(sigue(m) + '-01', max - 1);
  const lista = [['prices_for_dates', { ...base, origin: o, departure_at: m }], ['prices_for_dates', { ...base, unique: !h, origin: o, departure_at: m }]], corte = mas(m + '-01', 31);
  for (let f = pag === 3 ? mas(m + '-01', min) : corte; f <= fin && (pag !== 3 || f < corte); f = mas(f, 1)) if (f >= hoy()) lista.push(['prices_for_dates', { ...base, destination: o, departure_at: f }]);
  const { filas: [i1, i2, ...vueltas], fallos } = await varias(env, lista), a = {}, mejor = {}, idas = [...i1, ...i2];
  for (const v of idas) if (v.d !== o && (!h || entre(minu(v.dep), h[0])) && v.dep.slice(0, 10) >= hoy() && !(a[v.d]?.p <= v.p)) a[v.d] = v;
  for (const f of vueltas) for (const b of f) { const i = a[b.o], n = i && dias({ dep: i.dep, ret: b.dep }); if (i && n >= min && n <= max && !(mejor[b.o]?.p <= i.p + b.p) && cabe({ dep: i.dep, ret: b.dep, min: i.min, minV: b.min }, h)) mejor[b.o] = { d: b.o, p: i.p + b.p, air: i.air, airV: b.air, dep: i.dep, ret: b.dep, esc: i.esc, escV: b.esc, min: i.min, minV: b.min, v: i.v, x: 1, s: 1 }; }
  return { idas: Object.keys(a).length, vueltas: vueltas.reduce((s, f) => s + f.length, 0), destinos: Object.keys(mejor).length, vuelos: Object.values(mejor).sort((x, y) => x.p - y.p), fallos };
}

// Viajes de semanas: también valen los que salen a finales del mes anterior si al menos la mitad del viaje cae en el mes pedido. Parte 5: viajes cerrados; parte 6: ida y vuelta por separado
const medio = (a, b, i, f) => Math.min(b, f) - Math.max(a, i) >= (b - a) / 2, limites = m => [Date.parse(m + '-01'), Date.parse(sigue(m) + '-01')], previo = m => mes(mas(m + '-01', -1));
async function antes({ o, ida, min, max, pag, directo, h }, env) {
  const m = mes(ida), d0 = m + '-01', [ini, fin] = limites(m), lista = [], mejor = {}, dia = s => Date.parse(s.slice(0, 10)), base = { direct: directo, sorting: 'price', limit: 1000 }; let ni = 0;
  for (let f = mas(d0, -Math.floor(max / 2)); f < d0; f = mas(f, 1)) if (f >= hoy()) {
    if (pag === 5) for (const r of new Set([mes(mas(f, min)), mes(mas(f, max))])) { if (r >= m) lista.push(['prices_for_dates', { ...base, origin: o, one_way: false, departure_at: f, return_at: r, unique: !h }]); }
    else { lista.push(['prices_for_dates', { ...base, origin: o, one_way: true, departure_at: f, unique: !h }]); ni++; }
  }
  if (!lista.length) return { vuelos: [], fallos: 0 };
  if (pag !== 5) for (let f = d0; f < mas(d0, 31); f = mas(f, 1)) lista.push(['prices_for_dates', { ...base, destination: o, one_way: true, departure_at: f, unique: !h }]);
  const { filas, fallos } = await varias(env, lista), bien = (a, b) => { const n = Math.round((b - a) / DIA); return n >= min && n <= max && medio(a, b, ini, fin); };
  if (pag === 5) { for (const f of filas) for (const v of f) if (v.d !== o && !(mejor[v.d]?.p <= v.p) && bien(dia(v.dep), dia(v.ret)) && cabe(v, h)) { delete v.link; v.x = 1; mejor[v.d] = v; } }
  else {
    const idas = {}; for (const f of filas.slice(0, ni)) for (const v of f) if (v.d !== o) { v.t = dia(v.dep); (idas[v.d] ||= []).push(v); }
    for (const f of filas.slice(ni)) for (const b of f) { const t = dia(b.dep); for (const i of idas[b.o] || []) { const p = i.p + b.p; if (mejor[b.o]?.p <= p || !bien(i.t, t) || !cabe({ dep: i.dep, ret: b.dep, min: i.min, minV: b.min }, h)) continue; mejor[b.o] = { d: b.o, p, air: i.air, airV: b.air, dep: i.dep, ret: b.dep, esc: i.esc, escV: b.esc, min: i.min, minV: b.min, v: i.v, x: 1, s: 1 }; } }
  }
  return { vistos: filas.reduce((s, f) => s + f.length, 0), destinos: Object.keys(mejor).length, vuelos: Object.values(mejor).sort((a, b) => a.p - b.p), fallos };
}

// Aeropuertos cercanos: tienen menos vuelos, así que basta con pedir el mes de una vez. Junta idas y vueltas sueltas y añade los viajes cerrados
const porDest = f => { const r = {}; for (const v of f) (r[v.d] ||= []).push(v); return r; };
function parejas(idas, vueltas, cerradas, o, vale, h) {
  const I = porDest(idas), mejor = {}, sem = {}, pon = v => { if (v.d === o || !vale(v) || !cabe(v, h)) return; (sem[v.d] ||= new Set()).add(v.dep.slice(0, 10)); if (!(mejor[v.d]?.p <= v.p)) mejor[v.d] = v; };
  for (const b of vueltas) for (const i of I[b.o] || []) pon({ d: b.o, p: i.p + b.p, air: i.air, airV: b.air, dep: i.dep, ret: b.dep, esc: i.esc, escV: b.esc, min: i.min, minV: b.min, v: i.v, x: 1, s: 1 });
  for (const v of cerradas) if (v.ret) { delete v.link; v.x = 1; pon(v); }
  return { mejor: Object.values(mejor).sort((a, b) => a.p - b.p), sem };
}
async function vecino({ o, ida, min, max, directo, h }, env) {
  const m = mes(ida), hay = min >= 7 && previo(m) >= mes(hoy()), salen = hay ? [previo(m), m] : [m], base = { direct: directo, sorting: 'price', limit: 1000, unique: false }, q = (x) => ['prices_for_dates', { ...base, ...x }], [ini, fin] = limites(m), dia = s => Date.parse(s.slice(0, 10));
  const idas = salen.map(f => q({ origin: o, departure_at: f, one_way: true })), vueltas = [m, sigue(m)].map(f => q({ destination: o, departure_at: f, one_way: true })), juntos = salen.flatMap(f => [f, sigue(f)].map(r => q({ origin: o, departure_at: f, return_at: r, one_way: false })));
  const { filas, fallos } = await varias(env, [...idas, ...vueltas, ...juntos]), a = idas.length, b = a + vueltas.length;
  return { vuelos: parejas(filas.slice(0, a).flat(), filas.slice(a, b).flat(), filas.slice(b).flat(), o, v => { const n = dias(v), s = v.dep.slice(0, 10); return n >= min && n <= max && s >= hoy() && (mes(s) === m || medio(dia(v.dep), dia(v.ret), ini, fin)); }, h).mejor, fallos };
}
async function vecinoFin({ o, sal, hs, vue, hv, directo, h }, env) {
  const ms = [mes(hoy())], n = (vue - sal + 7) % 7 || 7; while (ms.length < 12) ms.push(sigue(ms[ms.length - 1]));
  const base = { direct: directo, sorting: 'price', limit: 1000, unique: false }, q = x => ['prices_for_dates', { ...base, ...x }], dw = s => new Date(s.slice(0, 10)).getUTCDay();
  const { filas, fallos } = await varias(env, [...ms.map(m => q({ origin: o, departure_at: m, one_way: true })), ...ms.map(m => q({ destination: o, departure_at: m, one_way: true })), ...ms.map(m => q({ origin: o, departure_at: m, return_at: m, one_way: false }))]);
  const r = parejas(filas.slice(0, 12).flat().filter(f => dw(f.dep) === sal && hora(f.dep) >= hs), filas.slice(12, 24).flat().filter(f => dw(f.dep) === vue && hora(f.dep) >= hv), filas.slice(24).flat(), o, v => dw(v.dep) === sal && hora(v.dep) >= hs && dias(v) === n && hora(v.ret) >= hv && v.dep.slice(0, 10) > hoy(), h);
  return { vuelos: r.mejor.map(v => ({ ...v, sem: r.sem[v.d].size })), fallos };
}

// Escapadas: todas las semanas del año con el día y la hora de salida y de vuelta que se quieran (0 domingo ... 6 sábado). Sin destino va en 4 partes de 13 semanas
const hora = s => Number(s.slice(11, 13));
async function escapadas({ o, d, sal, hs, vue, hv, pag, directo, h }, env) {
  const n = (vue - sal + 7) % 7 || 7, va = f => new Date(f.dep.slice(0, 10)).getUTCDay() === sal && hora(f.dep) >= hs && (!h || entre(minu(f.dep), h[0])), vb = f => new Date(f.dep.slice(0, 10)).getUTCDay() === vue && hora(f.dep) >= hv;
  const vj = f => va(f) && dias(f) === n && hora(f.ret) >= hv, base = { direct: directo, sorting: 'price', limit: 1000 }, lista = [];
  let f = mas(hoy(), 1); while (new Date(f).getUTCDay() !== sal) f = mas(f, 1);
  if (d) {
    // Un destino, en 2 partes de 26 semanas: viajes cerrados de cada escapada y, por meses, las idas (parte 1) y las vueltas (parte 2) sueltas
    for (let i = 0, m = mes(hoy()); i < 12; i++, m = sigue(m)) lista.push(['prices_for_dates', { ...base, origin: pag === 1 ? o : d, destination: pag === 1 ? d : o, departure_at: m, one_way: true }]);
    f = mas(f, (pag - 1) * 182);
    for (let i = 0; i < 26; i++, f = mas(f, 7)) lista.push(['prices_for_dates', { ...base, origin: o, destination: d, departure_at: f, return_at: mas(f, n), one_way: false }]);
    const { filas, fallos } = await varias(env, lista), s = filas.slice(0, 12).flat();
    return { ida: pag === 1 ? s.filter(va) : [], vuelta: pag === 1 ? [] : s.filter(vb), juntos: filas.slice(12).flat().filter(vj), fallos };
  }
  f = mas(f, (pag - 1) * 91);
  for (let i = 0; i < 13; i++, f = mas(f, 7)) lista.push(['prices_for_dates', { ...base, origin: o, departure_at: f, one_way: true, unique: true }], ['prices_for_dates', { ...base, destination: o, departure_at: mas(f, n), one_way: true, unique: true }], ['prices_for_dates', { ...base, origin: o, departure_at: f, return_at: mas(f, n), one_way: false }]);
  const { filas, fallos } = await varias(env, lista), mejor = {}, sem = {};
  for (let i = 0; i < filas.length; i += 3) {
    const a = {}, w = {}, pon = v => { if (!(w[v.d]?.p <= v.p) && cabe(v, h)) w[v.d] = v; };
    for (const v of filas[i]) if (va(v) && !(a[v.d]?.p <= v.p)) a[v.d] = v;
    for (const b of filas[i + 1]) { const x = a[b.o]; if (x && vb(b)) pon({ d: b.o, p: x.p + b.p, air: x.air, airV: b.air, dep: x.dep, ret: b.dep, esc: x.esc, escV: b.esc, min: x.min, minV: b.min, v: x.v, x: 1, s: 1 }); }
    for (const v of filas[i + 2]) if (vj(v)) { delete v.link; v.x = 1; pon(v); }
    for (const v of Object.values(w)) { if (v.d === o) continue; sem[v.d] = (sem[v.d] || 0) + 1; if (!(mejor[v.d]?.p <= v.p)) mejor[v.d] = v; }
  }
  return { vuelos: Object.values(mejor).map(v => ({ ...v, sem: sem[v.d] })).sort((x, y) => x.p - y.p), fallos };
}

// ¿Es buen precio?: cada día se mira lo mejor de cada destino en los próximos 12 meses y se va afinando lo que es normal. tipo 1: ida y vuelta; 0: solo ida
async function normal(o, tipo, env, uso) {
  const k = 'base|' + o + '|' + tipo, g = await env.DB.prepare('SELECT r FROM busquedas WHERE k = ?').bind(k).first(), dia = hoy();
  const b = g ? JSON.parse(g.r) : { desde: dia, dias: 0, dia: '', uso: dia, d: {} };
  if (b.dia !== dia) {
    const ms = [mes(dia)]; while (ms.length < 12) ms.push(sigue(ms[ms.length - 1]));
    const { filas } = await varias(env, ms.map(m => ['prices_for_dates', { origin: o, departure_at: m, return_at: tipo ? m : '', one_way: !tipo, unique: true, sorting: 'price', limit: 1000 }])), hoyP = {};
    ms.forEach((m, i) => { for (const v of filas[i]) { const c = hoyP[v.d] ||= {}; if (v.d !== o && !(c[m] <= v.p)) c[m] = v.p; } });
    for (const [d, c] of Object.entries(hoyP)) for (const [m, p] of Object.entries(c)) { const x = (b.d[d] ||= {})[m]; b.d[d][m] = x ? [Math.round((x[0] + (p - x[0]) * Math.max(.1, 1 / (x[1] + 1))) * 10) / 10, x[1] + 1] : [p, 1]; }
    for (const c of Object.values(b.d)) for (const m of Object.keys(c)) if (m < ms[0]) delete c[m];
    b.dia = dia; b.dias++; if (uso) b.uso = dia; if (env.mk) b.mk = env.mk;
    await env.DB.batch([env.DB.prepare('INSERT OR REPLACE INTO busquedas (k, t, r) VALUES (?, ?, ?)').bind(k, 9e15, JSON.stringify(b)), env.DB.prepare('INSERT OR REPLACE INTO precios (o, tipo, dia, r) VALUES (?, ?, ?, ?)').bind(o, tipo, dia, JSON.stringify(hoyP))]);
  }
  else if (uso && b.uso !== dia) await env.DB.prepare("UPDATE busquedas SET r = json_set(r, '$.uso', ?) WHERE k = ?").bind(dia, k).run();
  const med = {};
  for (const [d, c] of Object.entries(b.d)) { const l = Object.values(c).map(x => x[0]).sort((x, y) => x - y); if (l.length >= 3) med[d] = Math.round((l[(l.length - 1) >> 1] + l[l.length >> 1]) / 2); }
  return { desde: b.desde, dias: b.dias, normal: med };
}
// Cada madrugada, de una en una, las ciudades de origen usadas en el último mes
async function madrugada(env) {
  const { results } = await env.DB.prepare("SELECT k, json_extract(r, '$.dia') dia, json_extract(r, '$.uso') uso, json_extract(r, '$.mk') mk FROM busquedas WHERE k LIKE 'base|%'").all();
  const x = results.filter(r => r.dia !== hoy() && r.uso >= mas(hoy(), -30)).sort((a, b) => a.uso < b.uso ? 1 : -1)[0];
  if (x) await normal(x.k.split('|')[1], Number(x.k.split('|')[2]), { ...env, mk: x.mk }, false);
}

// Ciudades con viajes a la venta, para el mapa: se mira a dónde hay precios desde 45 grandes ciudades. Cuantas más llegan a un sitio, más importante es. Cada semana se mira otro mes y lo que no sale en dos meses se olvida
const GRANDES = 'BCN MAD LON PAR FRA AMS ROM MIL BER VIE LIS DUB STO WAW ATH IST MOW DXB DOH CAI CMN JNB NBO ADD LOS NYC LAX CHI MIA YTO MEX BOG LIM SAO BUE BKK SIN HKG TYO SEL DEL JKT SYD AKL MNL'.split(' ');
const leeVivas = async env => { const g = await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'vivas'").first(); return g ? JSON.parse(g.v) : { t: 0, n: 0, d: {} }; };
const tocaVivas = v => Date.now() - v.t > 6 * DIA || v.n < 4; // las cuatro primeras van seguidas, para empezar con una lista completa
async function vivas(env, v) {
  let m = mes(hoy()); for (let i = 0; i <= [0, 2, 4, 1, 3, 5][v.n % 6]; i++) m = sigue(m);
  const { filas } = await varias(env, GRANDES.map(o => ['prices_for_dates', { origin: o, departure_at: m, one_way: true, unique: true, sorting: 'price', limit: 1000 }])), n = {}, dia = hoy();
  filas.forEach((f, i) => { for (const c of new Set(f.map(x => x.d))) if (c !== GRANDES[i]) n[c] = (n[c] || 0) + 1; });
  for (const [c, x] of Object.entries(n)) v.d[c] = [Math.max(x, v.d[c]?.[0] || 0), dia];
  for (const c of Object.keys(v.d)) if (v.d[c][1] < mas(dia, -60)) delete v.d[c];
  v.t = Date.now(); v.n++;
  await env.DB.prepare("INSERT OR REPLACE INTO ajustes (k, v) VALUES ('vivas', ?)").bind(JSON.stringify(v)).run();
  return v;
}

// Un destino: lo mejor de cada día para la ida y para la vuelta, y los viajes de ida y vuelta vistos ese mes
async function ruta({ o, d, ida, vuelta, directo, entero }, env) {
  const meses = f => (entero ? f === ida ? [mes(f)] : [mes(ida), sigue(mes(ida))] : [...new Set([mas(f, -3), mas(f, 3)].map(mes))]).filter(m => m >= mes(hoy())), lista = [], tipo = [], suelta = (a, b, m) => ['prices_for_dates', { origin: a, destination: b, departure_at: m, one_way: true, direct: directo, sorting: 'price', limit: 1000 }]; // una da el mejor de cada día y la otra, más vuelos; juntas dejan menos huecos
  for (const m of meses(ida)) { lista.push(['grouped_prices', { origin: o, destination: d, departure_at: m, group_by: 'departure_at', direct: directo }], suelta(o, d, m)); tipo.push('ida', 'ida'); }
  if (vuelta) {
    for (const m of meses(vuelta)) { lista.push(['grouped_prices', { origin: d, destination: o, departure_at: m, group_by: 'departure_at', direct: directo }], suelta(d, o, m)); tipo.push('vuelta', 'vuelta'); }
    for (const m of entero ? [mes(ida), sigue(mes(ida))] : [mes(vuelta)]) { lista.push(['prices_for_dates', { origin: o, destination: d, departure_at: mes(ida), return_at: m, one_way: false, direct: directo, sorting: 'price', limit: entero ? 400 : 100 }]); tipo.push('juntos'); }
  }
  if (!lista.length) return { ida: [], vuelta: [], juntos: [], fallos: 0 };
  const { filas, fallos } = await varias(env, lista), r = { ida: [], vuelta: [], juntos: [], fallos };
  filas.forEach((f, i) => r[tipo[i]].push(...f));
  for (const k of ['ida', 'vuelta']) { const n = {}, ya = new Set(); r[k] = r[k].filter(f => f.dep).sort((a, b) => a.p - b.p).filter(f => { const c = f.air + f.dep, q = f.dep.slice(0, 10); if (ya.has(c) || (n[q] || 0) >= (entero ? 2 : 6)) return false; ya.add(c); n[q] = (n[q] || 0) + 1; return true; }); }
  return r;
}

// Google Flights (SerpApi): precios de ahora. Cada búsqueda gasta del cupo gratuito, así que se guarda 6 horas y hay un tope diario.
const TOPE = 60, POR_VISITA = 25;
// Apunta cada búsqueda que gasta cupo: hay un tope al día para todos y otro por visitante, para que nadie lo agote. Del visitante solo se guarda una huella que cambia cada día
async function gasta(env) {
  const suma = k => env.DB.prepare('INSERT INTO uso (dia, n) VALUES (?, 1) ON CONFLICT (dia) DO UPDATE SET n = n + 1 RETURNING n').bind(k).first();
  if (env.ip) {
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(hoy() + env.ip + env.SERPAPI_KEY)))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
    if ((await suma('v|' + hoy() + '|' + h)).n > POR_VISITA) throw { lleno: 1, propio: 'Hoy ya has hecho las ' + POR_VISITA + ' búsquedas de precios de ahora. Mañana tendrás más' };
  }
  if ((await suma(hoy())).n > TOPE) throw { lleno: 1, propio: 'Hoy ya se han hecho las ' + TOPE + ' búsquedas permitidas. Mañana habrá más' };
}
async function google({ ida, vuelta, directo, una, oa, da, auto }, env) {
  const k = [oa, da, ida, vuelta, directo ? 1 : una ? 2 : 0].join('|'), ya = Date.now();
  const g = await env.DB.prepare('SELECT t, r FROM busquedas WHERE k = ?').bind(k).first();
  if (g && ya - g.t < 12 * 36e5) return { ...JSON.parse(g.r), t: g.t };
  if (auto && !await cupo(env)) return { cupo: true };
  try { await gasta(env); } catch (e) { if (auto) return { cupo: true }; throw e; }
  const u = new URL('https://serpapi.com/search.json');
  for (const [a, b] of Object.entries({ engine: 'google_flights', departure_id: oa, arrival_id: da, outbound_date: ida, return_date: vuelta, type: vuelta ? 1 : 2, stops: directo ? 1 : una ? 2 : 0, sort_by: 2, show_hidden: true, currency: 'EUR', hl: 'es', gl: 'es', api_key: env.SERPAPI_KEY.trim() })) if (b !== '') u.searchParams.set(a, b);
  const r = await fetch(u), j = await r.json().catch(() => null), vacio = /any results/i.test(j?.error || '');
  if (!j || (j.error && !vacio) || (!r.ok && !vacio)) throw { propio: /run out|searches/i.test(j?.error || '') ? 'Se han acabado las búsquedas gratuitas de este mes en Google Flights' : r.status === 401 ? 'SerpApi no acepta la clave' : 'Google Flights no responde bien', detalle: String(j?.error || r.status).replace(/[0-9a-f]{32,}/gi, '***').slice(0, 160) };
  const vuelos = [...(j.best_flights || []), ...(j.other_flights || [])].filter(f => f.price).sort((a, b) => a.price - b.price).slice(0, 60).map(f => ({
    p: f.price, min: f.total_duration, tramos: f.flights.map(s => ({ air: s.airline, de: s.departure_airport.id, a: s.arrival_airport.id, t1: s.departure_airport.time, t2: s.arrival_airport.time, min: s.duration })),
    escalas: (f.layovers || []).map(e => ({ id: e.id, n: e.name, min: e.duration })) }));
  const i = j.price_insights || {}, out = { vuelos, nivel: i.price_level || '', normal: i.typical_price_range || null, historia: (i.price_history || []).slice(-60) };
  await env.DB.batch([env.DB.prepare('INSERT OR REPLACE INTO busquedas (k, t, r) VALUES (?, ?, ?)').bind(k, ya, JSON.stringify(out)), env.DB.prepare('DELETE FROM busquedas WHERE t < ?').bind(ya - 7 * DIA)]);
  return { ...out, t: ya };
}

// Skyscanner (también por SerpApi): precios de ahora con las webs que venden cada viaje. El identificador de cada ciudad se busca una vez y se guarda para siempre
async function serp(env, ps, quien = 'Skyscanner') {
  await gasta(env);
  const u = new URL('https://serpapi.com/search.json');
  for (const [a, b] of Object.entries({ ...ps, gl: 'es', hl: quien === 'Skyscanner' ? 'es-ES' : 'es', api_key: env.SERPAPI_KEY.trim() })) if (b !== '') u.searchParams.set(a, b);
  const r = await fetch(u), j = await r.json().catch(() => null), vacio = /any results/i.test(j?.error || '');
  if (!j || (j.error && !vacio) || (!r.ok && !vacio)) throw { propio: /run out|searches/i.test(j?.error || '') ? 'Se han acabado las búsquedas gratuitas de este mes' : quien + ' no responde bien', detalle: String(j?.error || r.status).replace(/[0-9a-f]{32,}/gi, '***').slice(0, 160) };
  return j;
}
async function lugar(c, env) {
  const g = await env.DB.prepare('SELECT r FROM busquedas WHERE k = ?').bind('sky|' + c).first();
  if (g) return g.r;
  const s = (await serp(env, { engine: 'skyscanner_autocomplete', q: c })).suggestions || [], x = s.find(l => l.type === 'city' && (l.iata_code === c || l.code === c)) || s.find(l => l.code === c || l.iata_code === c);
  if (!x) throw { propio: 'Skyscanner no reconoce el código ' + c };
  const id = String(x.iata_code === c || x.type === 'city' ? x.id : x.city_id || x.id);
  await env.DB.prepare('INSERT OR REPLACE INTO busquedas (k, t, r) VALUES (?, ?, ?)').bind('sky|' + c, 9e15, id).run();
  return id;
}
async function skyscanner({ o, d, ida, vuelta, directo }, env) {
  const k = ['skyf', o, d, ida, vuelta].join('|'), ya = Date.now(), g = await env.DB.prepare('SELECT t, r FROM busquedas WHERE k = ?').bind(k).first();
  let out = g && ya - g.t < 6 * 36e5 ? { ...JSON.parse(g.r), t: g.t } : null;
  if (!out) {
    const de = await lugar(o, env), a = await lugar(d, env), j = await serp(env, { engine: 'skyscanner_flights', departure_id: de, arrival_id: a, outbound_date: ida, return_date: vuelta, currency: 'EUR', sort_by: 'cheapest' });
    const vuelos = (j.itineraries || []).filter(i => i.price && i.legs?.length).sort((x, y) => x.price - y.price).slice(0, 25).map(i => {
      const w = [...(i.booking_options || [])].filter(b => b.price).sort((x, y) => x.price - y.price);
      return { p: Math.round(i.price), web: w[0]?.agent || '', link: w[0]?.link || '', webs: w.slice(0, 5).map(b => ({ n: b.agent, p: Math.round(b.price) })),
        tramos: i.legs.map(l => ({ air: (l.airlines || []).map(x => x.name).filter(Boolean), de: l.departure_airport?.id, a: l.arrival_airport?.id, t1: l.departure_airport?.time, t2: l.arrival_airport?.time, min: l.duration, esc: Array.isArray(l.layovers) && l.layovers.length ? l.layovers.length : +l.stops || 0 })) };
    });
    out = { vuelos, t: ya };
    await env.DB.prepare('INSERT OR REPLACE INTO busquedas (k, t, r) VALUES (?, ?, ?)').bind(k, ya, JSON.stringify({ vuelos })).run();
  }
  if (directo) out.vuelos = out.vuelos.filter(v => v.tramos.every(l => !l.esc));
  return out;
}

// Google Flights para completar lo que Aviasales no tiene. Cada consulta gasta una sola búsqueda y se guarda dos o tres días.
// Las que hace la app por su cuenta (auto) paran antes de agotar el cupo, para que siempre queden para las que se piden a mano
// Cambio de moneda desde el euro, una vez al día (Exchange Rate API)
async function cambio(env) {
  const g = await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'cambio'").first(), v = g ? JSON.parse(g.v) : null;
  if (v && Date.now() - v.t < DIA) return v;
  try {
    const j = await (await fetch('https://open.er-api.com/v6/latest/EUR', { signal: AbortSignal.timeout(8000) })).json();
    if (j.result === 'success' && j.rates?.USD > 0) { const n = { t: Date.now(), r: j.rates }; await env.DB.prepare("INSERT OR REPLACE INTO ajustes (k, v) VALUES ('cambio', ?)").bind(JSON.stringify(n)).run(); return n; }
  } catch {}
  return v || { t: 0, r: {} };
}
// Lo que queda de verdad, según SerpApi. Preguntarlo no gasta búsquedas
let saldo = null;
async function cuantas(env) {
  if (saldo && Date.now() - saldo.t < 6e5) return saldo;
  try {
    const r = await fetch('https://serpapi.com/account.json?api_key=' + encodeURIComponent(env.SERPAPI_KEY.trim()), { signal: AbortSignal.timeout(6000) }), j = await r.json(), q = j.total_searches_left ?? j.plan_searches_left;
    if (r.ok && Number.isFinite(q)) return saldo = { t: Date.now(), quedan: q, total: Number(j.searches_per_month) || null, renueva: fecha(String(j.plan_renewal_date || '').slice(0, 10)) ? j.plan_renewal_date.slice(0, 10) : '' };
  } catch {}
  return null;
}
// Reparto: las automáticas se frenan para que el cupo llegue a fin de mes, y siempre dejan 40 para las que se piden a mano
// Buscar destinos (principal) es lo que más rinde: una búsqueda trae un continente. Solo se frena al llegar a esas 40
const cupo = async (env, principal) => {
  const u = await env.DB.prepare('SELECT coalesce(sum(n), 0) mes, coalesce(sum(CASE WHEN dia = ? THEN n END), 0) hoy FROM uso WHERE dia LIKE ?').bind(hoy(), mes(hoy()) + '%').first(), c = await cuantas(env), q = c ? c.quedan : 250 - u.mes;
  const fin = c?.renueva || sigue(mes(hoy())) + '-01', d = Math.max(1, Math.round((Date.parse(fin) - Date.parse(hoy())) / DIA));
  return q > 40 && u.hoy < (principal ? TOPE : Math.max(12, Math.ceil((q - 40) / d * 2.5)));
};
async function guardado(env, k, auto, dias, fn) {
  const g = await env.DB.prepare('SELECT t, r FROM busquedas WHERE k = ?').bind(k).first(), ya = Date.now();
  if (g && ya - g.t < dias * DIA) return { ...JSON.parse(g.r), t: g.t };
  if (auto && !await cupo(env, k.startsWith('mundo|'))) return g ? { ...JSON.parse(g.r), t: g.t } : { cupo: true };
  let out; try { out = await fn(); } catch (e) { if (auto && e?.lleno) return { cupo: true }; throw e; }
  await env.DB.prepare('INSERT OR REPLACE INTO busquedas (k, t, r) VALUES (?, ?, ?)').bind(k, ya, JSON.stringify(out)).run();
  return { ...out, t: ya };
}
// Lo mismo, y además apunta cada precio nuevo para montar viajes después
const apuntado = (env, filas, k, auto, dias, fn) => guardado(env, k, auto, dias, async () => { const r = await fn(); try { await noche.apunta(env, filas(r)); } catch {} return r; });
// Un precio por cada día de salida, para un viaje de n días (0: solo ida). Una consulta cubre medio año
async function calendario({ oa, da, ida, n, directo, una, auto, solo, fresco }, env) {
  const lejos = mas(sigue(mes(ida)) + '-01', -1) > mas(hoy(), 190), a = lejos ? mas(hoy(), 135) : hoy(), b = lejos ? mas(hoy(), 329) : mas(hoy(), 190);
  const k = x => ['cal', oa, da, x, directo ? 1 : una ? 2 : 0, lejos ? 'B' : 'A'].join('|');
  // Si hay guardado un viaje de casi los mismos días, vale ese: el precio apenas cambia y se ahorra la búsqueda
  if (n && !fresco) {
    const m = Math.max(1, Math.round(n * .12)), l = Array.from({ length: 2 * m + 1 }, (_, i) => n - m + i).filter(x => x > 0).sort((x, y) => Math.abs(x - n) - Math.abs(y - n));
    const { results } = await env.DB.prepare('SELECT k, t, r FROM busquedas WHERE t > ? AND k IN (' + l.map(() => '?').join() + ')').bind(Date.now() - 3 * DIA, ...l.map(k)).all();
    for (const x of l) { const g = results.find(y => y.k === k(x)); if (g && g.r.length > 20) return { ...JSON.parse(g.r), n: x, t: g.t }; }
  }
  if (n && !fresco && !directo && !una && !lejos && iata(oa) && iata(da)) { const s = await noche.sumado(env, oa, da, n); if (s) return s; }
  if (solo) return { cupo: true };
  return apuntado(env, r => iata(oa) && iata(da) ? Object.entries(r.dias).map(([dep, p]) => ({ o: oa, d: da, dep, ret: n ? mas(dep, n) : '', n: directo ? 0 : 9, p, air: '', min: 0 })) : [], k(n), auto, fresco ? .5 : 3, async () => {
    const j = await serp(env, { engine: 'google_flights_calendar', departure_id: oa, arrival_id: da, type: n ? 1 : 2, round_trip_days: n || '', date_range_start: a, date_range_end: b, stops: directo ? 1 : una ? 2 : '', currency: 'EUR' }, 'Google Flights');
    return { dias: Object.fromEntries((j.prices || []).filter(x => x.price > 0 && fecha(x.outbound_date)).map(x => [x.outbound_date, Math.round(x.price)])) };
  });
}
// Destinos de todo el mundo para unas fechas, o para un mes de los seis próximos con viajes de fin de semana (1), una semana (2) o dos (3)
const ZONAS = { eu: '/m/02j9z', as: '/m/0j0k', af: '/m/0dg3n1', na: '/m/059g4', sa: '/m/06n3y', oc: '/m/05nrg' };
async function mundo({ oa, ida, vuelta, entero, dur, directo, una, zona, cias = '', auto }, env) {
  const cuando = entero ? { month: Number(ida.slice(5, 7)), travel_duration: dur } : { outbound_date: ida, return_date: vuelta };
  return apuntado(env, r => r.vuelos.map(v => ({ o: oa.split(',')[0], d: v.a, dep: v.dep, ret: v.ret, n: Math.min(2, v.esc), p: v.p, air: v.air, min: v.min })), ['mundo', oa, ida, entero ? 'm' + dur : vuelta, directo ? 1 : una ? 2 : 0, ...(zona ? [zona] : []), ...(cias ? [cias] : [])].join('|'), auto, 2, async () => {
    const j = await serp(env, { engine: 'google_travel_explore', departure_id: oa, type: vuelta || entero ? 1 : 2, ...cuando, stops: directo ? 1 : una ? 2 : '', arrival_area_id: ZONAS[zona] || '', include_airlines: cias, travel_mode: 1, currency: 'EUR' }, 'Google Flights');
    return { vuelos: (j.destinations || []).filter(x => x.flight_price > 0 && iata(x.destination_airport?.code) && fecha(x.start_date)).map(x => ({ a: x.destination_airport.code, p: Math.round(x.flight_price), air: /^[A-Z0-9]{2}$/.test(x.airline_code || '') ? x.airline_code : '', dep: x.start_date, ret: fecha(x.end_date) && (vuelta || entero) ? x.end_date : '', esc: Number(x.number_of_stops) || 0, min: Number(x.flight_duration) || 0 })) };
  });
}

function leer(u) {
  const g = k => u.searchParams.get(k) || '', q = { o: g('o').toUpperCase(), d: g('d').toUpperCase(), ida: g('ida'), vuelta: g('vuelta'), margen: Number(g('margen') || 0), directo: g('directo') === '1', una: g('directo') === '2', entero: g('mes') === '1', h: leerH(g('h')), min: Number(g('min') || 0), max: Number(g('max') || 0), pag: Number(g('pag') || 1), n: Number(g('n') || 0), dur: Number(g('dur') || 2), auto: g('auto') === '1', solo: g('solo') === '1', zona: Object.hasOwn(ZONAS, g('zona')) ? g('zona') : '', oa: g('oa') || g('o').toUpperCase(), da: g('da') || g('d').toUpperCase() };
  if (!iata(q.o)) return { error: 'Falta el origen (o), por ejemplo o=BCN' };
  if (!fecha(q.ida)) return { error: 'Falta la fecha de ida (ida), por ejemplo ida=2027-03-12' };
  if (q.vuelta && (!fecha(q.vuelta) || q.vuelta < q.ida)) return { error: 'La fecha de vuelta no es válida' };
  if (![q.oa, q.da].every(x => !x || /^[A-Z]{3}(,[A-Z]{3}){0,5}$/.test(x))) return { error: 'Los aeropuertos no son válidos' };
  if (!Number.isInteger(q.margen) || q.margen < 0 || q.margen > 7) return { error: 'El margen va de 0 a 7 días' };
  if (![1, 2, 3].includes(q.dur) || ![q.min, q.max, q.pag, q.n].every(n => Number.isInteger(n) && n >= 0 && n <= 40)) return { error: 'Los días en destino no son válidos' };
  return q;
}

const NOCHE = '*/2 1-3 * * *';
export default {
  // De 1 a 4 (hora UTC), la recogida nocturna; de 4 a 5, los precios normales; a las 6, lo de las rutas vigiladas; de 6 a 7, los avisos al móvil
  async scheduled(ev, env) { if (ev.cron === NOCHE) { const menos = await rutas.noche(env, { calendario, google, skyscanner, cuantas }); return menos === true ? undefined : noche.paso(env, { mundo, calendario, cuantas, menos }); } const t0 = new Date(ev.scheduledTime); if (t0.getUTCHours() === 6 && t0.getUTCMinutes() < 10) return rutas.avisa(env); const v = await leeVivas(env); await (new Date(ev.scheduledTime).getUTCHours() < 6 ? tocaVivas(v) ? vivas(env, v) : madrugada(env) : avisos.ronda(env, { ruta, explorar, escapadas, estancia, pasos, antes, medio, limites, previo, varias, cabe, mas, mes, sigue, hoy, dias })); },
  async fetch(req, env0) {
    const u = new URL(req.url), mk = u.searchParams.get('mk') || '', env = { ...env0, ip: req.headers.get('CF-Connecting-IP') || '', mk: /^[a-z]{2}$/.test(mk) ? mk : 'es' }, // mk: país del origen; Aviasales guarda los precios por país
      origen = req.headers.get('Origin'), cab = { 'Content-Type': 'application/json; charset=utf-8', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    if (WEBS.includes(origen)) cab['Access-Control-Allow-Origin'] = origen;
    const out = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: cab });
    if (origen && !WEBS.includes(origen)) return out({ error: 'Web no permitida' }, 403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cab });
    if (req.method === 'POST' && u.pathname === '/movil' && origen) return avisos.movil(req, env).then(r => out(...r), () => out({ error: 'No se han podido guardar los avisos' }, 500));
    if (req.method === 'POST' && u.pathname === '/rutas' && origen) return rutas.rutas(req, env).then(r => out(...r), () => out({ error: 'No se han podido leer las rutas' }, 500));
    if (req.method === 'POST' && ['/entrar', '/cuenta', '/salir'].includes(u.pathname) && origen) return cuenta(req, env, u.pathname, avisos.reparte).then(r => out(...r), e => out({ error: e?.propio || 'No se ha podido guardar la cuenta' }, 500));
    if (req.method !== 'GET') return out({ error: 'Solo lectura' }, 405);
    if (req.method === 'GET' && u.pathname === '/clave') return out({ ...await avisos.clave(env), google: await cliente(env) });
    if (!['/', '/explorar', '/ruta', '/google', '/skyscanner', '/normal', '/escapadas', '/ciudades', '/clima', '/calendario', '/mundo', '/cupo', '/viajes', '/vueltas', '/prepara', '/cambio', '/donde'].includes(u.pathname)) return out({ error: 'No existe' }, 404);
    if (!env.TRAVELPAYOUTS_TOKEN) return out({ error: 'Falta guardar la clave TRAVELPAYOUTS_TOKEN en Cloudflare' }, 500);
    try {
      if (u.pathname === '/') { // comprobación: abre esta dirección en el navegador
        const ida = mas(hoy(), 45), r = await explorar({ o: 'BCN', ida, vuelta: mas(ida, 7), margen: 1, directo: false }, env);
        return out({ funciona: true, prueba: 'Barcelona, una semana desde el ' + ida, destinos: r.vuelos.length, enEsasFechas: r.vuelos.filter(v => v.x).length, ejemplos: r.vuelos.slice(0, 5) });
      }
      const g = k => u.searchParams.get(k) || '', num = (k, x) => { const n = Number(g(k)); return g(k) !== '' && Number.isInteger(n) && n >= 0 && n <= x ? n : null; };
      if (u.pathname === '/clima') { const m = Number(u.searchParams.get('m')); return Number.isInteger(m) && m > 0 && m < 13 ? new Response((await clima.mes(env, m)).texto, { headers: cab }) : out({ error: 'Falta el mes' }, 400); }
      if (u.pathname === '/cupo') { const c = await cuantas(env); return out(c ? { quedan: c.quedan, total: c.total, renueva: c.renueva } : { quedan: null }); }
      if (u.pathname === '/ciudades') { const v = await leeVivas(env), w = v.n ? v : await vivas(env, v); return out({ n: w.n, ciudades: Object.fromEntries(Object.entries(w.d).map(([c, x]) => [c, x[0]])) }); }
      if (u.pathname === '/normal') return iata(g('o')) ? out(await normal(g('o'), g('tipo') === '0' ? 0 : 1, env, true)) : out({ error: 'Falta el origen' }, 400);
      if (u.pathname === '/escapadas') {
        const e = { o: g('o'), d: g('d'), sal: num('sal', 6), hs: num('hs', 23), vue: num('vue', 6), hv: num('hv', 23), pag: num('pag', 4) || 1, directo: g('directo') === '1', h: leerH(g('h')) };
        return iata(e.o) && (!e.d || iata(e.d)) && [e.sal, e.hs, e.vue, e.hv].every(x => x !== null) ? out(await (g('cerca') === '1' && !e.d ? vecinoFin : escapadas)(e, env)) : out({ error: 'Los días de la escapada no son válidos' }, 400);
      }
      if (u.pathname === '/donde') { const c = req.cf || {}, n = x => x == null || x === '' ? null : Math.round(Number(x) * 10) / 10; return out({ cc: c.country || '', lat: n(c.latitude), lon: n(c.longitude) }); } // aproximado y no se guarda
      if (u.pathname === '/cambio') return out(await cambio(env));
      if (u.pathname === '/prepara') return iata(g('o')) && /^\d{4}-(0[1-9]|1[0-2])$/.test(g('m')) && g('m') >= mes(hoy()) && g('m') < mas(hoy(), 340).slice(0, 7) ? out(await noche.prepara(env, g('o'), g('m'))) : out({ error: 'Falta el origen o el mes' }, 400);
      if (u.pathname === '/vueltas') { const ds = g('da').split(','); return iata(g('o')) && fecha(g('ida')) && ds.length < 8 && ds.every(iata) ? out(await noche.vueltas(env, g('o'), ds, g('ida'))) : out({ error: 'Falta el destino o la fecha' }, 400); }
      if (u.pathname === '/viajes') { const v = { o: g('o'), desde: g('desde'), hasta: g('hasta'), min: num('min', 40), max: num('max', 40) }; return iata(v.o) && fecha(v.desde) && fecha(v.hasta) && v.min !== null && v.max >= v.min ? out(await guardado(env, ['viajes', v.o, v.desde, v.hasta, v.min, v.max].join('|'), false, .125, () => noche.viajes(env, v))) : out({ error: 'Las fechas no son válidas' }, 400); }
      const q = leer(u);
      if (q.error) return out(q, 400);
      if (u.pathname === '/explorar') return out(await (q.entero && q.vuelta && q.max ? u.searchParams.get('cerca') === '1' ? vecino : q.pag > 4 ? antes : q.pag > 2 ? pasos : estancia : explorar)(q, env));
      if (u.pathname === '/mundo') return env.SERPAPI_KEY && env.DB ? out(await mundo(q, env)) : out({ error: 'Falta configurar Google Flights' }, 500);
      if (!iata(q.d) || q.d === q.o) return out({ error: 'Falta el destino (d), por ejemplo d=ROM' }, 400);
      if (u.pathname === '/calendario') return env.SERPAPI_KEY && env.DB ? out(await calendario(q, env)) : out({ error: 'Falta configurar Google Flights' }, 500);
      if (u.pathname === '/google') return env.SERPAPI_KEY && env.DB ? out(await google(q, env)) : out({ error: 'Falta configurar Google Flights' }, 500);
      if (u.pathname === '/skyscanner') return env.SERPAPI_KEY && env.DB ? out(await skyscanner(q, env)) : out({ error: 'Falta configurar Skyscanner' }, 500);
      return out(await ruta(q, env));
    } catch (e) {
      if (e?.propio) return out({ error: e.propio, detalle: e.detalle || null }, 503);
      const s = e?.estado;
      return out({ error: s === 401 || s === 403 ? 'Aviasales no acepta la clave' : s === 429 ? 'Demasiadas consultas seguidas' : 'Aviasales no responde bien', estado: s || null, detalle: e?.detalle || null }, 502);
    }
  }
};
