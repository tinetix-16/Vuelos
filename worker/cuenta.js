// Cuentas: entrar con Google y tener los mismos avisos y sitios en todos los dispositivos.
// Google manda a la app un documento firmado; aquí se comprueba la firma y se da una sesión propia. No se guarda ni el nombre ni el correo, solo el número de cuenta.
const MAXC = 50, MESES6 = 180 * 864e5;
const de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const huella = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
export const cliente = async env => (await env.DB.prepare("SELECT v FROM ajustes WHERE k = 'google'").first())?.v || '';

let llaves = null;
async function firmaOk(cab, cuerpo, firma) {
  if (!llaves || Date.now() - llaves.t > 36e5 || !llaves.l.some(k => k.kid === cab.kid)) { const r = await fetch('https://www.googleapis.com/oauth2/v3/certs'); if (!r.ok) throw { propio: 'Google no responde. Prueba en un momento' }; llaves = { t: Date.now(), l: (await r.json()).keys }; }
  const k = llaves.l.find(x => x.kid === cab.kid); if (!k || cab.alg !== 'RS256') return false;
  return crypto.subtle.verify('RSASSA-PKCS1-v1_5', await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']), firma, new TextEncoder().encode(cuerpo));
}
export async function lee(token, nonce, id) {
  try {
    const [a, b, c] = String(token).split('.'), txt = s => JSON.parse(new TextDecoder().decode(de64(s))), p = txt(b), ya = Date.now() / 1000;
    if (!id || p.aud !== id || !['https://accounts.google.com', 'accounts.google.com'].includes(p.iss) || !(p.exp > ya) || !(p.iat < ya + 300) || !nonce || p.nonce !== nonce || !/^\d{5,40}$/.test(p.sub)) return null;
    return await firmaOk(txt(a), a + '.' + b, de64(c)) ? p : null;
  } catch (e) { if (e?.propio) throw e; return null; }
}
// A quién pertenece una sesión ('' si no vale)
export async function quien(env, s) {
  if (!/^[0-9a-f]{64}$/.test(s || '')) return '';
  const h = await huella(s), x = await env.DB.prepare('SELECT cuenta, visto FROM sesiones WHERE h = ?').bind(h).first(), ya = Date.now();
  if (!x || ya - x.visto > MESES6) return '';
  if (ya - x.visto > 864e5) await env.DB.prepare('UPDATE sesiones SET visto = ? WHERE h = ?').bind(ya, h).run();
  return x.cuenta;
}
const datosOk = d => d && typeof d === 'object' && !Array.isArray(d) && ['vis', 'al', 'mv', 'ma'].every(k => d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]));

export async function cuenta(req, env, ruta, reparte) {
  const cuerpo = await req.text(); let j = null;
  try { j = cuerpo.length < 3e5 ? JSON.parse(cuerpo) : null; } catch {}
  if (!j) return [{ error: 'Los datos no son válidos' }, 400];
  if (ruta === '/entrar') {
    const id = await cliente(env); if (!id) return [{ error: 'Entrar con Google todavía no está activado' }, 503];
    const p = await lee(j.token, j.nonce, id); if (!p) return [{ error: 'Google no ha confirmado la cuenta. Vuelve a entrar' }, 401];
    if (!await env.DB.prepare('SELECT 1 x FROM cuentas WHERE id = ?').bind(p.sub).first() && (await env.DB.prepare('SELECT count(*) n FROM cuentas').first()).n >= MAXC) return [{ error: 'No caben más cuentas' }, 403];
    const s = hex(crypto.getRandomValues(new Uint8Array(32))), ya = Date.now();
    await env.DB.batch([env.DB.prepare("INSERT OR IGNORE INTO cuentas (id, datos, ver, t) VALUES (?, '', 0, ?)").bind(p.sub, ya), env.DB.prepare('INSERT INTO sesiones (h, cuenta, visto) VALUES (?, ?, ?)').bind(await huella(s), p.sub, ya), env.DB.prepare('DELETE FROM sesiones WHERE visto < ?').bind(ya - MESES6)]);
    return [{ sesion: s, correo: String(p.email || '').slice(0, 120) }];
  }
  const c = await quien(env, j.sesion); if (!c) return [{ error: 'La sesión ha caducado. Vuelve a entrar' }, 401];
  if (ruta === '/salir') {
    const l = [env.DB.prepare('DELETE FROM sesiones WHERE h = ?').bind(await huella(j.sesion)), env.DB.prepare('UPDATE moviles SET cuenta = NULL WHERE id = ? AND cuenta = ?').bind(String(j.movil || ''), c)];
    if (j.borra) l.push(env.DB.prepare('DELETE FROM sesiones WHERE cuenta = ?').bind(c), env.DB.prepare('UPDATE moviles SET cuenta = NULL WHERE cuenta = ?').bind(c), env.DB.prepare('DELETE FROM rutas WHERE cuenta = ?').bind(c), env.DB.prepare('DELETE FROM cuentas WHERE id = ?').bind(c));
    await env.DB.batch(l); return [{ ok: true }];
  }
  let choca = false;
  if (j.datos) {
    if (!datosOk(j.datos) || !Number.isInteger(j.ver)) return [{ error: 'Los datos no son válidos' }, 400];
    const r = await env.DB.prepare('UPDATE cuentas SET datos = ?, ver = ver + 1, t = ? WHERE id = ? AND ver = ?').bind(JSON.stringify({ vis: j.datos.vis, al: j.datos.al, mv: j.datos.mv, ma: j.datos.ma }), Date.now(), c, j.ver).run();
    if (r.meta.changes) { if (Array.isArray(j.avisos)) await reparte(env, c, j.avisos); return [{ ok: true, ver: j.ver + 1 }]; }
    choca = true; // otro dispositivo ha guardado antes: se le devuelve lo que hay para que lo junte y lo vuelva a intentar
  }
  const x = await env.DB.prepare('SELECT datos, ver FROM cuentas WHERE id = ?').bind(c).first();
  return x ? [{ datos: x.datos ? JSON.parse(x.datos) : null, ver: x.ver, choca }] : [{ error: 'La sesión ha caducado. Vuelve a entrar' }, 401];
}
