-- Tablas de la base de datos vuelos (Cloudflare D1)
CREATE TABLE IF NOT EXISTS busquedas (k TEXT PRIMARY KEY, t INTEGER, r TEXT);
CREATE TABLE IF NOT EXISTS uso (dia TEXT PRIMARY KEY, n INTEGER);
CREATE TABLE IF NOT EXISTS precios (o TEXT, tipo INTEGER, dia TEXT, r TEXT, PRIMARY KEY (o, tipo, dia));
CREATE TABLE IF NOT EXISTS ajustes (k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS moviles (id TEXT PRIMARY KEY, sub TEXT, avisos TEXT, visto INTEGER, prueba INTEGER);
-- Cuentas (entrar con Google). De Google solo se guarda el número de cuenta; de la sesión, su huella
CREATE TABLE IF NOT EXISTS cuentas (id TEXT PRIMARY KEY, datos TEXT, ver INTEGER, t INTEGER);
CREATE TABLE IF NOT EXISTS sesiones (h TEXT PRIMARY KEY, cuenta TEXT, visto INTEGER);
ALTER TABLE moviles ADD COLUMN cuenta TEXT;
-- Clima habitual por ciudad: doce meses de [máxima, mínima, litros]
CREATE TABLE IF NOT EXISTS clima (c TEXT PRIMARY KEY, r TEXT);
CREATE TABLE IF NOT EXISTS vistos (o TEXT, dep TEXT, d TEXT, ret TEXT, g INTEGER, n INTEGER, p INTEGER, air TEXT, airv TEXT, min INTEGER, minv INTEGER, esc INTEGER, escv INTEGER, hd TEXT, hr TEXT, v TEXT, t INTEGER, PRIMARY KEY (o, dep, d, ret, g, n)) WITHOUT ROWID;
-- Orígenes que se han buscado: qué meses se mantienen al día
CREATE TABLE IF NOT EXISTS origenes (o TEXT, m TEXT, mk TEXT, visto INTEGER, t INTEGER, PRIMARY KEY (o, m)) WITHOUT ROWID;

-- Rutas vigiladas: r, lo que se ha pedido; res, lo encontrado
CREATE TABLE IF NOT EXISTS rutas (id TEXT PRIMARY KEY, cuenta TEXT, r TEXT, res TEXT, t INTEGER);
