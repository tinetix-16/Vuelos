// Clima habitual de cada ciudad y mes (NASA POWER): media de las máximas y las mínimas del día y lluvia. Se rellena poco a poco y queda guardado.
const LISTA = 'https://tinetix-16.github.io/Vuelos/ciudades.js', MESES = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' '), TANDA = 25; // la NASA pide no pasar de 30 consultas por minuto
const nota = (env, v) => env.DB.prepare("INSERT OR REPLACE INTO ajustes (k, v) VALUES ('clima', ?)").bind(JSON.stringify(v)).run();

// La cuadrícula mide unos 50 km, así que la temperatura se corrige con la diferencia de altura entre la ciudad y su cuadro: 6,5° por cada 1000 m
export function cuenta(j, alto) {
  const p = j?.properties?.parameter || {}, a = p.T2M_MAX_AVG, b = p.T2M_MIN_AVG, l = p.PRECTOTCORR, suelo = j?.geometry?.coordinates?.[2];
  if (!a || !b || !l) return null;
  const d = alto === null || !Number.isFinite(suelo) || suelo < -500 ? 0 : (suelo - alto) * .0065, r = MESES.map(m => [Math.round(a[m] + d), Math.round(b[m] + d), Math.round(l[m] * 30)]);
  return r.every(x => x[0] > -80 && x[0] < 60 && x[1] > -90 && x[1] <= x[0] && x[2] >= 0) ? r : null;
}
export async function llena(env) {
  const e = JSON.parse((await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'clima'").first())?.v || '{}');
  if (e.listo) return;
  const r = await fetch(LISTA, { cf: { cacheTtl: 3600, cacheEverything: true } }), s = r.ok ? await r.text() : '', saca = k => (new RegExp('window\\.' + k + "='([^']*)'").exec(s)?.[1] || '').split(' ');
  const L = (s.split('`')[1] || '').split('\n').map(x => x.slice(0, 3)), C = saca('COORD'), A = saca('ALTURA'), ya = new Set((await env.DB.prepare('SELECT c FROM clima').all()).results.map(x => x.c));
  if (L.length < 1000) return nota(env, { ...e, mal: 'lista ' + r.status });
  const falta = L.map((c, i) => [c, C[i], A[i] && A[i] !== '-' ? A[i] * 10 : null]).filter(x => x[1] && !ya.has(x[0]));
  if (!falta.length) return nota(env, { listo: Date.now(), n: ya.size });
  let mal = ''; const l = [];
  for (let i = 0; i < Math.min(TANDA, falta.length) && !mal; i += 5) await Promise.all(falta.slice(i, Math.min(i + 5, TANDA)).map(async ([c, xy, alto]) => {
    const [lat, lon] = xy.split(',');
    try {
      const x = await fetch(`https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX_AVG,T2M_MIN_AVG,PRECTOTCORR&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`, { signal: AbortSignal.timeout(20000) });
      if (!x.ok) { mal = x.status + ' ' + c + ' ' + (await x.text()).slice(0, 200); if (x.status === 422) l.push(env.DB.prepare("INSERT OR REPLACE INTO clima (c, r) VALUES (?, '[]')").bind(c)); return; } // 422: ese sitio no tiene datos; no se vuelve a pedir
      l.push(env.DB.prepare('INSERT OR REPLACE INTO clima (c, r) VALUES (?, ?)').bind(c, JSON.stringify(cuenta(await x.json(), alto) || [])));
    } catch (y) { mal = String(y).slice(0, 100); }
  }));
  if (l.length) await env.DB.batch(l);
  await nota(env, { n: ya.size + l.length, faltan: falta.length - l.length, mal, t: Date.now() });
}
// Un mes entero: { ROM: [máxima, mínima, litros] }
export async function mes(env, m) {
  const { results } = await env.DB.prepare("SELECT c, json_extract(r, '$[' || ? || ']') x FROM clima WHERE r <> '[]'").bind(String(m - 1)).all(), listo = JSON.parse((await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'clima'").first())?.v || '{}').listo;
  return { listo: !!listo, texto: '{"listo":' + !!listo + ',"clima":{' + results.map(x => '"' + x.c + '":' + x.x).join() + '}}' };
}
