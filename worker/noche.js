// Recogida nocturna: guarda precios en la tabla «vistos» y luego monta viajes con lo guardado, sin gastar búsquedas.
// g: 0 Aviasales, 1 Google. n: escalas del trayecto que más tiene (0, 1, 2 o más; 9 si no se sabe). ret vacío: solo ida.
const DIA = 864e5, CASA = 'BCN', MESES = 11, PASOS = MESES + 7;
const hoy = () => new Date().toISOString().slice(0, 10), mas = (s, n) => new Date(Date.parse(s) + n * DIA).toISOString().slice(0, 10);
const suma = (m, n) => { const d = new Date(m + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 7); };
const COLS = '(o, dep, d, ret, g, n, p, air, airv, min, minv, esc, escv, hd, hr, v, t)';
// Lo nuevo sustituye a lo viejo; dentro de la misma noche queda lo más económico
const CHOCA = ' ON CONFLICT DO UPDATE SET p = excluded.p, air = excluded.air, airv = excluded.airv, min = excluded.min, minv = excluded.minv, esc = excluded.esc, escv = excluded.escv, hd = excluded.hd, hr = excluded.hr, v = excluded.v, t = excluded.t WHERE excluded.p <= vistos.p OR vistos.t < excluded.t - 28800000';

// La respuesta de Aviasales va tal cual a la base de datos, que es quien la lee: así el servidor casi no trabaja
const VISTO = "CASE WHEN instr(link, 'search_date=') > 0 THEN substr(link, instr(link, 'search_date=') + 16, 4) || '-' || substr(link, instr(link, 'search_date=') + 14, 2) || '-' || substr(link, instr(link, 'search_date=') + 12, 2) ELSE '' END";
const AVIA = `INSERT INTO vistos ${COLS} SELECT o, substr(hd, 1, 10), d, substr(hr, 1, 10), 0, min(2, max(esc, escv)), min(p), air, air, dur, durv, esc, escv, hd, hr, ${VISTO}, ?2
 FROM (SELECT json_extract(value, '$.origin') o, json_extract(value, '$.destination') d, json_extract(value, '$.price') p, coalesce(json_extract(value, '$.airline'), '') air, json_extract(value, '$.departure_at') hd, coalesce(json_extract(value, '$.return_at'), '') hr,
 coalesce(json_extract(value, '$.transfers'), 0) esc, coalesce(json_extract(value, '$.return_transfers'), 0) escv, coalesce(json_extract(value, '$.duration_to'), json_extract(value, '$.duration'), 0) dur, coalesce(json_extract(value, '$.duration_back'), 0) durv, coalesce(json_extract(value, '$.link'), '') link FROM json_each(?1, '$.data'))
 WHERE p > 0 AND length(o) = 3 AND length(d) = 3 AND o <> d AND length(hd) > 9 GROUP BY o, substr(hd, 1, 10), d, substr(hr, 1, 10), min(2, max(esc, escv))` + CHOCA;
const GOOG = `INSERT INTO vistos ${COLS} SELECT json_extract(value, '$.o'), json_extract(value, '$.dep'), json_extract(value, '$.d'), json_extract(value, '$.ret'), 1, json_extract(value, '$.n'), min(json_extract(value, '$.p')), json_extract(value, '$.air'), json_extract(value, '$.air'), json_extract(value, '$.min'), 0, json_extract(value, '$.n') % 9, 0, '', '', ?3, ?2
 FROM json_each(?1) WHERE true GROUP BY 1, 2, 3, 4, 6` + CHOCA;

async function aviasales(env, m, o = CASA, mk = 'es') {
  const pide = async ps => {
    const u = new URL('https://api.travelpayouts.com/aviasales/v3/prices_for_dates');
    for (const [k, v] of Object.entries({ currency: 'eur', market: mk, sorting: 'price', limit: 1000, direct: false, ...ps })) u.searchParams.set(k, v);
    const r = await fetch(u, { headers: { 'X-Access-Token': env.TRAVELPAYOUTS_TOKEN.trim() } });
    return r.ok ? r.text() : '';
  };
  const ida = { origin: o, departure_at: m }, L = [];
  for (const unique of [true, false]) L.push({ ...ida, one_way: true, unique }, { destination: o, departure_at: m, one_way: true, unique }, { ...ida, return_at: m, one_way: false, unique }, { ...ida, return_at: suma(m, 1), one_way: false, unique });
  const R = (await Promise.allSettled(L.map(pide))).map(x => x.value || '').filter(x => x.startsWith('{') && x.length < 19e5), t = Date.now();
  if (R.length) { const n = (await env.DB.batch(R.map(x => env.DB.prepare(AVIA).bind(x, t)))).reduce((s, x) => s + (x.meta?.rows_written || 0), 0); await env.DB.prepare('INSERT INTO uso (dia, n) VALUES (?1, ?2) ON CONFLICT (dia) DO UPDATE SET n = n + ?2').bind('w|' + hoy(), n).run(); }
  return R.length;
}

// Los demás orígenes se guardan solo si alguien los usa: la primera vez en el momento, y luego cada noche mientras se sigan buscando. TOPES: lo que se escribe al día, para no llegar al límite gratuito de 100.000
const TOPES = { noche: 55000, dia: 80000 }, escrito = async env => (await env.DB.prepare('SELECT n FROM uso WHERE dia = ?').bind('w|' + hoy()).first())?.n || 0;
export async function prepara(env, o, m) {
  if (o === CASA) return { listo: true };
  const ya = Date.now(), toca = await env.DB.prepare('INSERT INTO origenes (o, m, mk, visto, t) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT (o, m) DO UPDATE SET visto = ?4, mk = ?3 RETURNING t').bind(o, m, env.mk, ya).first();
  if (toca.t !== ya && ya - toca.t < 20 * 36e5) return { listo: true };
  if (await escrito(env) > TOPES.dia) return { lleno: true };
  await env.DB.prepare('UPDATE origenes SET t = ? WHERE o = ? AND m = ?').bind(ya, o, m).run();
  return { listo: await aviasales(env, m, o, env.mk) > 0 };
}
async function otros(env) {
  if (await escrito(env) > TOPES.noche) return 'tope';
  const x = await env.DB.prepare('SELECT o, m, mk FROM origenes WHERE m >= ? AND visto > ? AND t < ? ORDER BY visto DESC LIMIT 1').bind(hoy().slice(0, 7), Date.now() - 10 * DIA, Date.now() - 12 * 36e5).first();
  if (!x) return 'hecho';
  await env.DB.prepare('UPDATE origenes SET t = ? WHERE o = ? AND m = ?').bind(Date.now(), x.o, x.m).run();
  return x.o + ' ' + x.m + ' ' + await aviasales(env, x.m, x.o, x.mk);
}

// Todo lo que se busca en Google, de día o de noche, también se guarda. v: lista de { o, d, dep, ret, n, p, air, min }
export const apunta = (env, L) => L.length ? env.DB.prepare(GOOG).bind(JSON.stringify(L), Date.now(), hoy()).run() : null;

// Qué preguntar a Google esta noche: destinos de un continente para un mes y una duración. Gana lo que lleva más días sin mirarse, con ventaja para los meses que se han buscado hace poco. El tercer dato son compañías concretas: Qatar, Emirates, Etihad y Turkish
const PLAN = [[21, 'as'], [21, 'as', 'QR,EK,EY,TK'], [21, 'sa'], [21, 'na'], [3, 'as'], [3, ''], [3, 'na'], [3, 'sa'], [2, ''], [2, 'eu'], [21, 'oc']];
async function continente(env, e, K) {
  const h = hoy(), { results } = await env.DB.prepare("SELECT k FROM busquedas WHERE (k LIKE 'mundo|%' OR k LIKE 'cal|%' OR k LIKE 'viajes|%') AND t > ?").bind(Date.now() - 7 * DIA).all(), pedidos = new Set(results.map(x => /\|(\d{4}-\d{2})-/.exec(x.k)?.[1]).filter(Boolean));
  let mejor = null;
  for (let i = 0; i < 6; i++) { const m = suma(h.slice(0, 7), i); if (!i && +h.slice(8) > 15) continue;
    PLAN.forEach(([dur, zona, cias = ''], j) => { const k = [m, dur, zona, ...(cias ? ['cias'] : [])].join(), dias = e.hecho[k] ? (Date.parse(h) - Date.parse(e.hecho[k])) / DIA : 20, s = dias * (pedidos.has(m) ? 3 : 1) - i * .5 - j * .2; if (dias >= 5 && (!mejor || s > mejor.s)) mejor = { s, k, m, dur, zona, cias }; }); }
  if (!mejor) return 'nada';
  e.hecho[mejor.k] = h; const { m, dur, zona, cias } = mejor, ida = m + '-06' > mas(h, 5) ? m + '-06' : mas(h, 5);
  const r = await K.mundo({ oa: CASA, zona, cias, directo: false, una: false, auto: false, ...(dur === 21 ? { ida, vuelta: mas(ida, 21) } : { ida: m + '-01', vuelta: '', entero: true, dur }) }, env);
  return mejor.k + ' ' + (r.vuelos?.length || 0);
}
// Medio año de precios de un destino: primero los más económicos que no se han mirado. Los cercanos, ida y vuelta sueltas (sirven para cualquier duración); los lejanos, viaje cerrado de 2 o 3 semanas
async function destino(env, e, K) {
  const h = hoy(), { results } = await env.DB.prepare("SELECT d, min(p) p, max(min) min FROM vistos WHERE o = ? AND dep > ? AND g = 1 AND min > 0 GROUP BY d ORDER BY p").bind(CASA, h).all();
  const libre = k => !e.hecho[k] || (Date.parse(h) - Date.parse(e.hecho[k])) / DIA >= 12, media = e.media;
  if (media) { delete e.media; await K.calendario({ oa: media, da: CASA, ida: h, n: 0, directo: false, una: false, auto: false }, env); return 'vuelta ' + media; }
  const cerca = results.filter(x => x.min <= 330 && libre('cal,' + x.d)), lejos = results.filter(x => x.min > 330 && libre('cal,' + x.d)), l = +h.slice(8) % 2 ? lejos[0] || cerca[0] : cerca[0] || lejos[0];
  if (!l) return 'nada';
  const n = l.min > 330 ? 14 : 0; e.hecho['cal,' + l.d] = h;
  await K.calendario({ oa: CASA, da: l.d, ida: h, n, directo: false, una: false, auto: false }, env); if (!n) e.media = l.d;
  return (n ? 'viaje ' : 'ida ') + l.d;
}

// Cada llamada da un paso; el siguiente queda apuntado antes de empezar, para que un fallo no lo atasque
export async function paso(env, K) {
  const g = await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'noche'").first(), h = hoy();
  let e = g ? JSON.parse(g.v) : { hecho: {} };
  if (e.dia !== h) e = { dia: h, paso: 0, hecho: Object.fromEntries(Object.entries(e.hecho).filter(([, d]) => d > mas(h, -40))), ...(e.media && { media: e.media }), log: [] };
  if (e.paso >= PASOS) return otros(env);
  const i = e.paso++, guarda = () => env.DB.prepare("INSERT OR REPLACE INTO ajustes (k, v) VALUES ('noche', ?)").bind(JSON.stringify(e)).run();
  await guarda(); let r;
  try {
    if (i < MESES) r = await aviasales(env, suma(h.slice(0, 7), i));
    else if (i === MESES) { await env.DB.batch([env.DB.prepare('DELETE FROM origenes WHERE m < ? OR visto < ?').bind(h.slice(0, 7), Date.now() - 30 * DIA), env.DB.prepare("DELETE FROM uso WHERE (dia LIKE 'v|%' OR dia LIKE 'w|%') AND substr(dia, 3, 10) < ?").bind(h)]); r = (await env.DB.prepare('DELETE FROM vistos WHERE dep < ? OR t < CASE g WHEN 0 THEN ? ELSE ? END').bind(h, Date.now() - 5 * DIA, Date.now() - 12 * DIA).run()).meta?.changes; }
    else {
      // De noche se gasta como mucho dos tercios de lo que toca por día, y nunca las 40 últimas
      const c = await K.cuantas(env), d = c?.renueva ? Math.max(1, (Date.parse(c.renueva) - Date.parse(h)) / DIA) : 30, tope = c ? Math.min(6, Math.floor((c.quedan - 40) / d * .7) - (K.menos || 0)) : 0;
      r = i - MESES > tope ? 'sin cupo' : (i - MESES) % 2 || e.media === undefined && i === PASOS - 1 ? await continente(env, e, K) : await destino(env, e, K);
    }
  } catch (x) { r = 'fallo: ' + String(x?.propio || x?.message || x).slice(0, 90); }
  e.log.push(r); await guarda(); return r;
}

// Viajes montados con lo guardado: los cerrados y las parejas de ida y vuelta sueltas de la misma fuente. De cada destino, los tres mejores de cada número de escalas
const VIAJES = `WITH x AS (
 SELECT d, p, air, airv, dep, ret, hd, hr, esc, escv, min, minv, v, g, n, 0 s FROM vistos WHERE o = ?1 AND dep BETWEEN ?2 AND ?3 AND ret <> '' AND julianday(ret) - julianday(dep) BETWEEN ?4 AND ?5
 UNION ALL SELECT i.d, i.p + b.p, i.air, b.air, i.dep, b.dep, i.hd, b.hd, i.esc, b.esc, i.min, b.min, min(i.v, b.v), i.g, max(i.n, b.n), 1 FROM vistos i JOIN vistos b ON b.o = i.d AND b.dep BETWEEN date(i.dep, '+' || ?4 || ' days') AND date(i.dep, '+' || ?5 || ' days') AND b.d = ?1 AND b.ret = '' AND b.g = i.g WHERE i.o = ?1 AND i.dep BETWEEN ?2 AND ?3 AND i.ret = ''
), y AS (SELECT *, row_number() OVER (PARTITION BY d, g, n ORDER BY p) k FROM x) SELECT d, p, air, airv, dep, ret, hd, hr, esc, escv, min, minv, v, g, n, s FROM y WHERE k <= 3 ORDER BY p LIMIT 1500`;
const IDAS = `WITH y AS (SELECT *, row_number() OVER (PARTITION BY d, g, n ORDER BY p) k FROM vistos WHERE o = ?1 AND dep BETWEEN ?2 AND ?3 AND ret = '') SELECT d, p, air, airv, dep, ret, hd, hr, esc, escv, min, minv, v, g, n, 0 s FROM y WHERE k <= 3 ORDER BY p LIMIT 1500`;
export async function viajes(env, { o, desde, hasta, min, max }) {
  const d = desde < hoy() ? hoy() : desde, { results } = await (max ? env.DB.prepare(VIAJES).bind(o, d, hasta, min, max) : env.DB.prepare(IDAS).bind(o, d, hasta)).all();
  return { vuelos: results };
}
// El calendario de un destino cercano, sumando las idas y las vueltas guardadas de Google
export async function sumado(env, oa, da, n) {
  const { results } = await env.DB.prepare("SELECT i.dep, min(i.p + b.p) p, min(i.t, b.t) t FROM vistos i JOIN vistos b ON b.o = ?2 AND b.dep = date(i.dep, '+' || ?3 || ' days') AND b.d = ?1 AND b.ret = '' AND b.g = 1 WHERE i.o = ?1 AND i.dep >= ?4 AND i.d = ?2 AND i.ret = '' AND i.g = 1 GROUP BY i.dep").bind(oa, da, n, hoy()).all();
  return results.length > 90 ? { dias: Object.fromEntries(results.map(x => [x.dep, x.p])), t: results[0].t } : null;
}
// Con la ida elegida, lo guardado para cada día de vuelta. ds: la ciudad y sus aeropuertos
export async function vueltas(env, o, ds, ida) {
  const q = ds.map((_, i) => '?' + (i + 3)).join(), { results } = await env.DB.prepare(`SELECT ret, n, g, min(p) p FROM (SELECT ret, n, g, p FROM vistos WHERE o = ?1 AND dep = ?2 AND ret > ?2 AND d IN (${q}) UNION ALL SELECT b.dep, max(i.n, b.n), i.g, i.p + b.p FROM vistos i JOIN vistos b ON b.o = i.d AND b.dep > i.dep AND b.d = ?1 AND b.ret = '' AND b.g = i.g WHERE i.o = ?1 AND i.dep = ?2 AND i.ret = '' AND i.d IN (${q})) GROUP BY ret, n`).bind(o, ida, ...ds).all();
  return { vueltas: results };
}
