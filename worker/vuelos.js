// Intermediario de Vuelos (Cloudflare Worker): lee precios de Aviasales sin enseñar la clave.
// La clave NO va aquí: se guarda en Cloudflare como secreto con el nombre TRAVELPAYOUTS_TOKEN.
const API = 'https://api.travelpayouts.com/aviasales/v3/prices_for_dates';
const WEBS = ['https://tinetix-16.github.io'];
const DIA = 864e5;

const fecha = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const mas = (s, n) => new Date(Date.parse(s) + n * DIA).toISOString().slice(0, 10);
const iata = s => /^[A-Z]{3}$/.test(s || '');

async function pedir(env, params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries({ currency: 'eur', market: 'es', sorting: 'price', page: 1, ...params })) if (v !== '' && v != null) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { 'X-Access-Token': env.TRAVELPAYOUTS_TOKEN.trim() }, cf: { cacheTtlByStatus: { '200-299': 1800, '300-599': 0 }, cacheEverything: true } });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.success === false) throw { estado: r.status, detalle: String(j?.error || 'sin detalle').slice(0, 200) };
  return j.data || [];
}

const limpio = x => ({ o: x.origin, d: x.destination, da: x.destination_airport, p: x.price, air: x.airline, dep: x.departure_at, ret: x.return_at || '', esc: x.transfers ?? 0, escV: x.return_transfers ?? null, min: x.duration_to || (x.return_at ? null : x.duration) || null, link: x.link || '' });

// Varias fechas a la vez. Si falla alguna, se sigue con el resto y se avisa.
async function dias(env, lista, params) {
  const rs = await Promise.allSettled(lista.map(f => pedir(env, { ...params, departure_at: f.ida, return_at: f.vuelta, one_way: !f.vuelta })));
  const mal = rs.filter(r => r.status === 'rejected');
  if (mal.length === rs.length) throw mal[0].reason;
  return { datos: rs.flatMap(r => r.value || []).map(limpio), fallos: mal.length };
}

async function explorar(q, env) {
  const { o, ida, vuelta, margen, directo } = q, hoy = new Date().toISOString().slice(0, 10), lista = [];
  for (let i = -margen; i <= margen; i++) if (mas(ida, i) >= hoy) lista.push({ ida: mas(ida, i), vuelta: vuelta && mas(vuelta, i) });
  if (!lista.length) return { vuelos: [], fallos: 0 };
  const { datos, fallos } = await dias(env, lista, { origin: o, unique: true, direct: directo, limit: 1000 }), mejor = {};
  for (const v of datos) if (!mejor[v.d] || v.p < mejor[v.d].p) mejor[v.d] = v;
  return { vuelos: Object.values(mejor).sort((a, b) => a.p - b.p), fallos };
}

async function ruta(q, env) {
  const { o, d, ida, vuelta, directo } = q, hoy = new Date().toISOString().slice(0, 10), lista = [];
  for (let i = -3; i <= 3; i++) if (mas(ida, i) >= hoy) lista.push({ ida: mas(ida, i), vuelta: vuelta && mas(vuelta, i) });
  if (!lista.length) return { vuelos: [], fallos: 0 };
  const { datos, fallos } = await dias(env, lista, { origin: o, destination: d, direct: directo, limit: 30 });
  return { vuelos: datos.sort((a, b) => a.p - b.p), fallos };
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
    if (!env.TRAVELPAYOUTS_TOKEN) return out({ error: 'Falta guardar la clave TRAVELPAYOUTS_TOKEN en Cloudflare' }, 500);
    try {
      if (u.pathname === '/') { // comprobación: abre esta dirección en el navegador
        const ida = mas(new Date().toISOString().slice(0, 10), 45), r = await explorar({ o: 'BCN', ida, vuelta: mas(ida, 7), margen: 1, directo: false }, env);
        return out({ funciona: true, prueba: `Barcelona, ${ida}, una semana`, destinos: r.vuelos.length, ejemplos: r.vuelos.slice(0, 5) });
      }
      if (u.pathname !== '/explorar' && u.pathname !== '/ruta') return out({ error: 'No existe' }, 404);
      const q = leer(u);
      if (q.error) return out(q, 400);
      if (u.pathname === '/explorar') return out(await explorar(q, env));
      if (!iata(q.d)) return out({ error: 'Falta el destino (d), por ejemplo d=ROM' }, 400);
      return out(await ruta(q, env));
    } catch (e) {
      const s = e?.estado;
      return out({ error: s === 401 || s === 403 ? 'Aviasales no acepta la clave' : s === 429 ? 'Demasiadas consultas seguidas' : 'Aviasales no responde bien', estado: s || null, detalle: e?.detalle || null }, 502);
    }
  }
};
