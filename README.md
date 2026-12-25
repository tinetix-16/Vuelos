# Bubble Trip

Buscador de vuelos personal: origen, fechas y destino opcional, con los destinos por precio, en burbujas o en lista.

**Estado: v0.35.** Los precios son reales, vistos por usuarios de Aviasales en los últimos días. Las búsquedas se guardan solo en el navegador. Si se activan, los avisos se guardan también en la base de datos del Worker, que mira los precios cada mañana y manda la notificación (`worker/avisos.js`). Quien entra con Google (`worker/cuenta.js`) tiene los mismos avisos y sitios en todos sus dispositivos; en el servidor solo quedan el número de cuenta de Google, los avisos y los sitios. El tiempo habitual de cada destino es de NASA POWER (`worker/clima.js`) y, si falta alguna ciudad, de Open-Meteo.

- `index.html`: la app entera, sin compilación.
- `ciudades.js`: ciudades y zonas horarias, de OpenTravelData y GeoNames (CC BY 4.0).
- `worker/vuelos.js`: el intermediario de Cloudflare que pide los precios. `/explorar` da todos los destinos y `/ruta` los precios de un trayecto y `/google` los de Google Flights en este momento (SerpApi, 12 búsquedas al día y 6 horas de copia en la base de datos D1).

Las claves de los servicios de precios no deben guardarse nunca en este repositorio, porque es público.

## Versiones y actualización

La versión está en la etiqueta `app-version` de `index.html` (`vMAYOR.MENOR · fecha hora`). Al subir un cambio hay que aumentarla: las apps abiertas la comprueban al arrancar, al volver a ellas y cada 5 minutos, y se actualizan solas.
