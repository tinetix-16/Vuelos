# Vuelos

Buscador de vuelos personal: origen, fechas y destino opcional, con los precios en círculos según las horas de viaje.

**Estado: v0.4.** Los precios, horarios y compañías son de ejemplo. Las búsquedas y los avisos se guardan solo en el navegador.

Todo está en `index.html`, sin compilación. Los datos de ejemplo salen de la función `flights()`, que es la que habrá que cambiar al conectar precios reales.

Las claves de los servicios de precios no deben guardarse nunca en este repositorio, porque es público.

## Versiones y actualización

La versión está en la etiqueta `app-version` de `index.html` (`vMAYOR.MENOR · fecha hora`). Al subir un cambio hay que aumentarla: las apps abiertas la comprueban al arrancar, al volver a ellas y cada 5 minutos, y se actualizan solas.
