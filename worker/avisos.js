// Avisos de precio al móvil (Web Push). Cada mañana se mira el precio de cada aviso y, si se cumple alguna condición, se manda la notificación.
// Las claves del servicio las crea el propio Worker la primera vez y viven solo en su base de datos.
import { quien } from './cuenta.js';
const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const junta = (...l) => { const r = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return r; };

async function claves(env) {
  const lee = () => env.DB.prepare("SELECT v FROM ajustes WHERE k = 'push'").first();
  let g = await lee();
  if (!g) {
    const par = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const v = JSON.stringify({ priv: await crypto.subtle.exportKey('jwk', par.privateKey), pub: b64(await crypto.subtle.exportKey('raw', par.publicKey)) });
    await env.DB.prepare("INSERT OR IGNORE INTO ajustes (k, v) VALUES ('push', ?)").bind(v).run();
    g = await lee(); // por si dos peticiones la crean a la vez: vale la primera
  }
  return JSON.parse(g.v);
}

const hkdf = async (sal, ikm, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: sal, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
// Cifra el mensaje para que solo lo pueda leer ese móvil (RFC 8291)
export async function cifra(sub, texto) {
  const suya = de64(sub.keys.p256dh), par = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), mia = new Uint8Array(await crypto.subtle.exportKey('raw', par.publicKey));
  const comun = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', suya, { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, par.privateKey, 256));
  const ikm = await hkdf(de64(sub.keys.auth), comun, junta(enc.encode('WebPush: info\0'), suya, mia), 32), sal = crypto.getRandomValues(new Uint8Array(16));
  const k = await hkdf(sal, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16), iv = await hkdf(sal, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt']), junta(enc.encode(texto), new Uint8Array([2]))));
  return junta(sal, new Uint8Array([0, 0, 16, 0, mia.length]), mia, c);
}
// Devuelve true si ha llegado al servicio de notificaciones, null si ese móvil ya no existe y false si hay que probar otro día
export async function manda(env, sub, msg) {
  const { priv, pub } = await claves(env), parte = x => b64(enc.encode(JSON.stringify(x)));
  const cab = parte({ typ: 'JWT', alg: 'ES256' }) + '.' + parte({ aud: new URL(sub.endpoint).origin, exp: Math.floor(Date.now() / 1000) + 36e3, sub: 'https://tinetix-16.github.io/Vuelos/' });
  const firma = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, await crypto.subtle.importKey('jwk', priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']), enc.encode(cab));
  const r = await fetch(sub.endpoint, { method: 'POST', headers: { TTL: '43200', Urgency: 'normal', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: `vapid t=${cab}.${b64(firma)}, k=${pub}` }, body: await cifra(sub, JSON.stringify(msg)) });
  return r.ok ? true : r.status === 404 || r.status === 410 ? null : false;
}

// ---------- Alta, cambios y baja de un móvil ----------
const MAXM = 20, MAXA = 20, entero = (n, a, b) => Number.isInteger(n) && n >= a && n <= b, fecha = s => /^\d{4}-\d{2}-\d{2}$/.test(s || ''), txt = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').slice(0, n);
const SERV = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
function subOk(s) {
  try { const u = new URL(s.endpoint); return u.protocol === 'https:' && !u.port && SERV.test(u.hostname) && s.endpoint.length < 1000 && de64(s.keys.p256dh).length === 65 && de64(s.keys.auth).length === 16 ? { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } } : null; } catch { return null; }
}
const hist = h => Array.isArray(h) ? h.filter(x => Array.isArray(x) && fecha(x[0]) && x[1] > 0 && x[1] < 1e5).slice(-60).map(x => [x[0], Math.round(x[1])]) : [];
function avisoOk(a) {
  if (!a || !/^[a-z0-9]{1,16}$/.test(a.id || '') || !/^[A-Z]{3}$/.test(a.o || '') || (a.d && !/^[A-Z]{3}$/.test(a.d))) return null;
  const f = a.fin, hor = Array.isArray(a.hor) && a.hor.length === 4 && a.hor.every(x => Array.isArray(x) && x.length === 2 && x.every(n => entero(n, 0, 29))) ? a.hor : null;
  if (f ? !(entero(f.sal, 0, 6) && entero(f.vue, 0, 6) && entero(f.hs, 0, 23) && entero(f.hv, 0, 23)) : a.month ? !/^\d{4}-(0[1-9]|1[0-2])$/.test(a.month) : !fecha(a.dep) || (a.ret && !fecha(a.ret))) return null;
  return { id: a.id, o: a.o, d: a.d || '', dep: f ? '' : txt(a.dep, 10), ret: txt(a.ret, 10), month: f ? '' : a.month || '', dias: /^\d{1,2}-\d{1,2}$/.test(a.dias || '') ? a.dias : '', fin: f ? { sal: f.sal, hs: f.hs, vue: f.vue, hv: f.hv } : null, hor, flex: entero(a.flex, 0, 7) ? a.flex : 0,
    limit: Math.min(1e5, Math.max(1, Math.round(+a.limit) || 1)), step: Math.min(1e4, Math.max(1, Math.round(+a.step) || 20)), on: { limit: !!a.on?.limit, down: !!a.on?.down, up: !!a.on?.up }, t: txt(a.t, 60), s: txt(a.s, 90), mo: /^[A-Z]{3}$/.test(a.mo || '') ? a.mo : 'EUR', l: a.l === 'en' ? 'en' : 'es', h: hist(a.h) };
}
const une = (a, b) => Object.entries({ ...Object.fromEntries(a), ...Object.fromEntries(b) }).sort((x, y) => x[0] < y[0] ? -1 : 1).slice(-60); // b manda si coinciden los días

// Lista nueva de avisos sin perder lo que ya se sabía de cada uno
const pon = (nuevos, viejos) => { const antes = Object.fromEntries(viejos.map(a => [a.id, a])); return nuevos.slice(0, MAXA).map(avisoOk).filter(Boolean).map(a => { const x = antes[a.id]; return x ? { ...a, h: une(a.h, x.h), ul: x.limit === a.limit ? x.ul : null, dia: x.dia, q: x.q } : a; }); };
// Al cambiar un aviso en un dispositivo, cambia en todos los móviles de la misma cuenta
export async function reparte(env, cuenta, avisos) {
  const { results } = await env.DB.prepare('SELECT id, avisos FROM moviles WHERE cuenta = ?').bind(cuenta).all();
  if (results.length) await env.DB.batch(results.map(m => env.DB.prepare('UPDATE moviles SET avisos = ? WHERE id = ?').bind(JSON.stringify(pon(avisos, JSON.parse(m.avisos))), m.id)));
}

export const clave = async env => ({ clave: (await claves(env)).pub });
export async function movil(req, env) {
  const cuerpo = await req.text(); let j = null;
  try { j = cuerpo.length < 6e4 ? JSON.parse(cuerpo) : null; } catch {}
  if (!j || !/^[0-9a-f]{32}$/.test(j.id || '')) return [{ error: 'Los datos del aviso no son válidos' }, 400];
  if (j.baja) { await env.DB.prepare('DELETE FROM moviles WHERE id = ?').bind(j.id).run(); return [{ ok: true }]; }
  const sub = subOk(j.sub), ya = await env.DB.prepare('SELECT avisos, prueba, cuenta FROM moviles WHERE id = ?').bind(j.id).first();
  if (!sub || !Array.isArray(j.avisos)) return [{ error: 'Este móvil no se puede apuntar a los avisos' }, 400];
  if (!ya && (await env.DB.prepare('SELECT count(*) n FROM moviles').first()).n >= MAXM) return [{ error: 'No caben más móviles' }, 403];
  const avisos = pon(j.avisos, ya ? JSON.parse(ya.avisos) : []), cuenta = j.sesion ? await quien(env, j.sesion) || null : null;
  const prueba = j.prueba && Date.now() - (ya?.prueba || 0) > 2e4;
  await env.DB.batch([env.DB.prepare('DELETE FROM moviles WHERE id <> ? AND json_extract(sub, \'$.endpoint\') = ?').bind(j.id, sub.endpoint), env.DB.prepare('INSERT OR REPLACE INTO moviles (id, sub, avisos, visto, prueba, cuenta) VALUES (?, ?, ?, ?, ?, ?)').bind(j.id, JSON.stringify(sub), JSON.stringify(avisos), Date.now(), prueba ? Date.now() : ya?.prueba || 0, cuenta)]);
  const llega = prueba ? await manda(env, sub, { t: 'Bubble Trip', b: 'Listo. Cuando cambie el precio de tus avisos, te lo diré aquí.', id: '' }).catch(() => false) : null;
  return [{ ok: true, llega, precios: Object.fromEntries(avisos.map(a => [a.id, a.h])) }];
}

// ---------- Ronda de cada mañana ----------
const rango = k => (k || '1-31').split('-').map(Number), mejor = l => l.length ? Math.min(...l) : 0;
// Consultas que gasta cada aviso (el plan gratuito deja 50 por ronda) y en cuántas partes va
const semanas = a => a.month && a.ret && rango(a.dias)[0] >= 7; // viajes de una semana o más: se mira también si compensa salir a finales del mes anterior
const partes = a => !a.d && (a.fin || (a.month && a.ret)) ? semanas(a) ? 6 : 4 : 1;
const gasto = a => a.d ? a.fin ? 36 : semanas(a) ? 20 : 10 : a.fin || a.month ? 45 : (2 * a.flex + 2) * (a.hor ? 2 : 1);
async function precio(a, pag, env, K) {
  const { ruta, explorar, escapadas, estancia, pasos, antes, medio, limites, previo, varias, cabe, mas, mes, sigue, hoy, dias } = K, h = a.hor && a.hor.map(x => x.map(n => n * 60)), base = { o: a.o, d: a.d, directo: false, h }, dia = f => f.dep.slice(0, 10);
  const pares = (I, V, vale) => { const l = []; for (const i of I) for (const v of V) { const x = { dep: i.dep, ret: v.dep, min: i.min, minV: v.min }; if (vale(x) && cabe(x, h)) l.push(i.p + v.p); } return l; }, solo = (J, vale) => J.filter(x => vale(x) && cabe(x, h)).map(x => x.p);
  if (!a.d) {
    const r = a.fin ? await escapadas({ ...base, d: '', ...a.fin, pag }, env) : a.month ? a.ret ? await (pag > 4 ? antes : pag > 2 ? pasos : estancia)({ ...base, ida: a.month + '-01', min: rango(a.dias)[0], max: rango(a.dias)[1], pag }, env) : await explorar({ ...base, ida: a.month + '-01', vuelta: '', margen: 0, entero: true }, env)
      : await explorar({ ...base, ida: a.dep, vuelta: a.ret, margen: a.flex, entero: false }, env);
    return mejor(r.vuelos.filter(v => v.x).map(v => v.p));
  }
  if (a.fin) {
    const ms = [mes(hoy())]; while (ms.length < 12) ms.push(sigue(ms[ms.length - 1]));
    const c = { directo: undefined, sorting: 'price', limit: 1000, direct: false }, { filas } = await varias(env, [...ms.map(m => ['prices_for_dates', { ...c, origin: a.o, destination: a.d, departure_at: m, one_way: true }]), ...ms.map(m => ['prices_for_dates', { ...c, origin: a.d, destination: a.o, departure_at: m, one_way: true }]), ...ms.map(m => ['prices_for_dates', { ...c, origin: a.o, destination: a.d, departure_at: m, return_at: m, one_way: false }])]);
    const { sal, hs, vue, hv } = a.fin, n = (vue - sal + 7) % 7 || 7, sem = s => new Date(s.slice(0, 10)).getUTCDay(), hr = s => +s.slice(11, 13), I = filas.slice(0, 12).flat().filter(f => sem(f.dep) === sal && hr(f.dep) >= hs), V = filas.slice(12, 24).flat().filter(f => sem(f.dep) === vue && hr(f.dep) >= hv);
    return mejor([...pares(I, V, x => dias(x) === n), ...solo(filas.slice(24).flat(), x => sem(x.dep) === sal && hr(x.dep) >= hs && dias(x) === n && hr(x.ret) >= hv)]);
  }
  if (a.month) {
    const R = await ruta({ ...base, ida: a.month + '-10', vuelta: a.ret ? a.month + '-17' : '', entero: true }, env), [mn, mx] = rango(a.dias), bien = x => dia(x) >= hoy() && dias(x) >= mn && dias(x) <= mx;
    const l = a.ret ? [...pares(R.ida, R.vuelta, bien), ...solo(R.juntos, bien)] : [], m0 = previo(a.month);
    if (semanas(a) && m0 >= mes(hoy())) { const Q = await ruta({ ...base, ida: m0 + '-10', vuelta: m0 + '-17', entero: true }, env), [i, f] = limites(a.month), va = x => bien(x) && medio(Date.parse(dia(x)), Date.parse(x.ret.slice(0, 10)), i, f); l.push(...pares(Q.ida, Q.vuelta, va), ...solo(Q.juntos, va)); }
    return a.ret ? mejor(l) : mejor(solo(R.ida, x => dia(x) >= hoy()));
  }
  const R = await ruta({ ...base, ida: a.dep, vuelta: a.ret }, env), I = R.ida.filter(f => dia(f) === a.dep);
  return a.ret ? mejor([...pares(I, R.vuelta.filter(f => dia(f) === a.ret), () => true), ...solo(R.juntos, x => dia(x) === a.dep && x.ret.slice(0, 10) === a.ret)]) : mejor(solo(I, () => true));
}
const MES = 'ene feb mar abr may jun jul ago sep oct nov dic'.split(' '), MESEN = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
// ¿Hay algo que contar? Por debajo del límite se avisa una vez, y otra si sigue bajando un 5 % más
export function novedad(a, p, hoy, ayer, tasas = {}) {
  const en = a.l === 'en', t = a.mo && a.mo !== 'EUR' && tasas[a.mo], num = n => String(Math.round(t ? n * t : n)).replace(/\B(?=(\d{3})+$)/g, en ? ',' : '.'), eur = n => t ? num(n) + ' ' + a.mo : en ? '€' + num(n) : num(n) + ' €';
  const ant = a.h.filter(x => x[0] < hoy).pop(), dif = ant ? p - ant[1] : 0, desde = ant ? ant[0] === ayer ? en ? 'since yesterday' : 'desde ayer' : `${en ? 'since' : 'desde el'} ${+ant[0].slice(8)} ${(en ? MESEN : MES)[+ant[0].slice(5, 7) - 1]}` : '', bajo = p <= a.limit, l = [];
  const limite = a.on.limit && bajo && !(a.ul && p > a.ul * .95);
  if (limite || (a.on.down && -dif > a.step) || (a.on.up && dif > a.step)) { if (dif) l.push(en ? `${dif < 0 ? 'Down' : 'Up'} ${eur(Math.abs(dif))} ${desde}` : `Ha ${dif < 0 ? 'bajado' : 'subido'} ${eur(Math.abs(dif))} ${desde}`); if (bajo && a.on.limit) l.push(en ? `It's below your limit of ${eur(a.limit)}` : `Está por debajo de tu límite de ${eur(a.limit)}`); }
  a.ul = !bajo ? null : limite ? p : a.ul || null;
  return l.length ? { t: `${a.t || a.d}, ${eur(p)}`, b: l.join('. ') + '.' + (a.s ? ' ' + a.s + '.' : ''), id: a.id } : null;
}
export async function ronda(env, K) {
  const hoy = K.hoy(), ayer = K.mas(hoy, -1), { results } = await env.DB.prepare('SELECT id, sub, avisos FROM moviles ORDER BY id').all(), MK = Object.fromEntries((await env.DB.prepare('SELECT DISTINCT o, mk FROM origenes').all()).results.map(x => [x.o, x.mk])); const TASAS = JSON.parse((await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'cambio'").first())?.v || '{}').r || {}; let quedan = 44;
  const vale = a => a.fin || (a.month ? a.month >= K.mes(hoy) : a.dep >= hoy);
  for (const m of results) {
    const avisos = JSON.parse(m.avisos), hechos = {}; let sub = JSON.parse(m.sub), fuera = false;
    for (const a of [...avisos].sort((x, y) => partes(x) * gasto(x) - partes(y) * gasto(y))) { // primero los que gastan menos
      if (a.dia === hoy || !vale(a) || gasto(a) + 1 > quedan) continue;
      quedan -= gasto(a); const q = a.q?.dia === hoy ? a.q : { dia: hoy, pag: 0, p: 0, mal: 0 }; q.pag++; a.q = q; hechos[a.id] = a;
      try { const p = await precio(a, q.pag, { ...env, mk: MK[a.o] }, K); if (p && !(q.p && q.p <= p)) q.p = p; } catch { if (++q.mal < 3) { q.pag--; continue; } } // si Aviasales falla, se repite en la ronda siguiente, hasta tres veces
      if (q.pag < partes(a)) continue;
      a.dia = hoy; a.q = null; if (!q.p) continue;
      const msg = novedad(a, q.p, hoy, ayer, TASAS); a.h = une(a.h, [[hoy, q.p]]);
      if (msg) { quedan--; const r = await manda(env, sub, msg).catch(() => false); if (r === null) { fuera = true; break; } }
    }
    if (fuera) await env.DB.prepare('DELETE FROM moviles WHERE id = ?').bind(m.id).run();
    else if (Object.keys(hechos).length) { // se vuelve a leer por si se han cambiado los avisos desde el móvil mientras tanto
      const x = await env.DB.prepare('SELECT avisos FROM moviles WHERE id = ?').bind(m.id).first();
      if (x) await env.DB.prepare('UPDATE moviles SET avisos = ? WHERE id = ?').bind(JSON.stringify(JSON.parse(x.avisos).map(a => { const n = hechos[a.id]; return n ? { ...a, h: une(a.h, n.h), ul: a.limit === n.limit ? n.ul : null, dia: n.dia, q: n.q } : a; })), m.id).run();
    }
    if (quedan < 5) break;
  }
}