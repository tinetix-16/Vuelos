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
