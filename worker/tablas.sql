-- Tablas de la base de datos vuelos (Cloudflare D1)
CREATE TABLE IF NOT EXISTS busquedas (k TEXT PRIMARY KEY, t INTEGER, r TEXT);
CREATE TABLE IF NOT EXISTS uso (dia TEXT PRIMARY KEY, n INTEGER);
CREATE TABLE IF NOT EXISTS precios (o TEXT, tipo INTEGER, dia TEXT, r TEXT, PRIMARY KEY (o, tipo, dia));
