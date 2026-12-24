// Intermediario de Vuelos (Cloudflare Worker): lee precios de Aviasales sin enseñar la clave.
// La clave NO va aquí: se guarda en Cloudflare como secreto con el nombre TRAVELPAYOUTS_TOKEN.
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
  for (const [k, v] of Object.entries({ currency: 'eur', market: 'es', ...params })) if (v !== '' && v != null) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { 'X-Access-Token': env.TRAVELPAYOUTS_TOKEN.trim() }, cf: { cacheTtlByStatus: { '200-299': 1800, '300-599': 0 }, cacheEverything: true } });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.success === false) throw { estado: r.status, detalle: String(j?.error || 'sin detalle').slice(0, 200) };
  return Object.values(j.data || {});
}

// Día en que alguien vio el precio: viene en el enlace como DDMMAAAA
const visto = l => { const m = /search_date=(\d{2})(\d{2})(\d{4})/.exec(l || ''); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
const limpio = x => ({ d: x.destination, p: x.price, air: x.airline, dep: x.departure_at, ret: x.return_at || '', esc: x.transfers || 0, escV: x.return_transfers || 0, min: x.duration_to || (x.return_at ? 0 : x.duration) || 0, minV: x.duration_back || 0, web: x.gate || '', v: visto(x.link), link: x.link || '' });

// Varias consultas a la vez. Si falla alguna se sigue con el resto; si fallan todas, se avisa.
async function varias(env, lista) {
  const rs = await Promise.allSettled(lista.map(([que, ps]) => pedir(env, que, ps))), mal = rs.filter(r => r.status === 'rejected');
  if (mal.length === rs.length) throw mal[0].reason;
  return { filas: rs.map(r => (r.value || []).map(limpio)), fallos: mal.length };
}

// Todos los destinos: primero las fechas pedidas (x: 1) y, donde no hay precio, el mejor viaje de ese mismo mes (x: 0)
async function explorar({ o, ida, vuelta, margen, directo }, env) {
  const base = { origin: o, unique: true, direct: directo, sorting: 'price', limit: 1000, one_way: !vuelta }, lista = [];
  for (let i = -margen; i <= margen; i++) if (mas(ida, i) >= hoy()) lista.push(['prices_for_dates', { ...base, departure_at: mas(ida, i), return_at: vuelta && mas(vuelta, i) }]);
  const exactas = lista.length;
  lista.push(['prices_for_dates', { ...base, departure_at: mes(ida), return_at: vuelta && mes(vuelta) }]);
  const { filas, fallos } = await varias(env, lista), mejor = {};
  filas.forEach((f, i) => { for (const v of f) {
    v.x = i < exactas ? 1 : 0; delete v.link;
    const m = mejor[v.d]; if (v.d !== o && (!m || (v.x === m.x && v.p < m.p))) mejor[v.d] = v;
  } });
  return { vuelos: Object.values(mejor).sort((a, b) => a.p - b.p), fallos };
}

// Un destino: lo mejor de cada día para la ida y para la vuelta, y los viajes de ida y vuelta vistos ese mes
async function ruta({ o, d, ida, vuelta, directo }, env) {
  const meses = f => [...new Set([mas(f, -3), mas(f, 3)].map(mes))].filter(m => m >= mes(hoy())), lista = [], tipo = [];
  for (const m of meses(ida)) { lista.push(['grouped_prices', { origin: o, destination: d, departure_at: m, group_by: 'departure_at', direct: directo }]); tipo.push('ida'); }
  if (vuelta) {
    for (const m of meses(vuelta)) { lista.push(['grouped_prices', { origin: d, destination: o, departure_at: m, group_by: 'departure_at', direct: directo }]); tipo.push('vuelta'); }
    lista.push(['prices_for_dates', { origin: o, destination: d, departure_at: mes(ida), return_at: mes(vuelta), one_way: false, direct: directo, sorting: 'price', limit: 100 }]); tipo.push('juntos');
  }
  if (!lista.length) return { ida: [], vuelta: [], juntos: [], fallos: 0 };
  const { filas, fallos } = await varias(env, lista), r = { ida: [], vuelta: [], juntos: [], fallos };
  filas.forEach((f, i) => r[tipo[i]].push(...f));
  return r;
}

function leer(u) {
  const g = k => u.searchParams.get(k) || '', q = { o: g('o').toUpperCase(), d: g('d').toUpperCase(), ida: g('ida'), vuelta: g('vuelta'), margen: Number(g('margen') || 0), directo: g('directo') === '1' };
  if (!iata(q.o)) return { error: 'Falta el origen (o), por ejemplo o=BCN' };
  if (!fecha(q.ida)) return { error: 'Falta la fecha de ida (ida), por ejemplo ida=2027-03-12' };
  if (q.vuelta && (!fecha(q.vuelta) || q.vuelta < q.ida)) return { error: 'La fecha de vuelta no es válida' };
  if (!Number.isInteger(q.margen) || q.margen < 0 || q.margen > 7) return { error: 'El margen va de 0 a 7 días' };
  return q;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), origen = req.headers.get('Origin'), cab = { 'Content-Type': 'application/json; charset=utf-8', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    if (WEBS.includes(origen)) cab['Access-Control-Allow-Origin'] = origen;
    const out = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: cab });
    if (origen && !WEBS.includes(origen)) return out({ error: 'Web no permitida' }, 403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cab });
    if (req.method !== 'GET') return out({ error: 'Solo lectura' }, 405);
    if (!['/', '/explorar', '/ruta'].includes(u.pathname)) return out({ error: 'No existe' }, 404);
    if (!env.TRAVELPAYOUTS_TOKEN) return out({ error: 'Falta guardar la clave TRAVELPAYOUTS_TOKEN en Cloudflare' }, 500);
    try {
      if (u.pathname === '/') { // comprobación: abre esta dirección en el navegador
        const ida = mas(hoy(), 45), r = await explorar({ o: 'BCN', ida, vuelta: mas(ida, 7), margen: 1, directo: false }, env);
        return out({ funciona: true, prueba: 'Barcelona, una semana desde el ' + ida, destinos: r.vuelos.length, enEsasFechas: r.vuelos.filter(v => v.x).length, ejemplos: r.vuelos.slice(0, 5) });
      }
      const q = leer(u);
      if (q.error) return out(q, 400);
      if (u.pathname === '/explorar') return out(await explorar(q, env));
      if (!iata(q.d) || q.d === q.o) return out({ error: 'Falta el destino (d), por ejemplo d=ROM' }, 400);
      return out(await ruta(q, env));
    } catch (e) {
      const s = e?.estado;
      return out({ error: s === 401 || s === 403 ? 'Aviasales no acepta la clave' : s === 429 ? 'Demasiadas consultas seguidas' : 'Aviasales no responde bien', estado: s || null, detalle: e?.detalle || null }, 502);
    }
  }
};
