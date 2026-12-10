# Web de Gema Díez

Web personal (portfolio) publicada con GitHub Pages.

- El contenido y la estructura viven en `_fuente/gen.py` (la foto, en `_fuente/photo.txt`).
- Para cambiar algo: editar `_fuente/gen.py` y ejecutar `python3 _fuente/gen.py`. Genera `index.html`, las páginas de caso y `foto.jpg` en la raíz.
- Imágenes de los casos: originales en `_fuente/imagenes/`; `python3 _fuente/imagenes.py` las recorta en `img/`.
- Los estilos están en `styles.css`. Desde el 10 dic 2026 manda el bloque final «Estilo C, El cruce» (Big Shoulders Display + Schibsted Grotesk, negro y cobalto).
- Cada cambio que llega a la rama `main` se publica solo en uno o dos minutos.

## Versiones guardadas
- `anterior/`: copia congelada de la web antes de la v7 (17 nov 2026), con las pruebas de color A–D (`anterior/prueba-*.html`). No se regenera con `gen.py`.
- `anterior/v-2026-11-19-antes-accesibilidad/`: la web justo antes de los arreglos de accesibilidad (WCAG 2.1 AA) del 19 nov 2026.
- `anterior/v-2026-11-19-antes-menu/`: la web antes de que el menú de la home pasara a scroll en una sola página y «Hablemos» del menú a «Contacto» (19 nov 2026).
- `anterior/v-2026-11-19-antes-asterisco/`: la web antes del asterisco en los campos obligatorios del chat (19 nov 2026).
- `anterior/v-2026-11-19-antes-indice/`: la web antes del índice de los casos, del «Saltar al contenido» de ia.html y de los botones flotantes que se apartan en móvil (19 nov 2026).
- `anterior/v-2026-12-10-antes-chat-respuestas/`: la web antes de que el chat respondiera preguntas sobre el trabajo de Gema (10 dic 2026).
- Las páginas de caso usan `casos.css` (estilo editorial de antes de «El cruce», a petición de Gema).
- `anterior/v-2026-12-10-antes-ilustraciones-linea/`: Con IA con el recorrido animado y Casos con sus imágenes, antes de los pictogramas de línea (10 dic 2026).
- `anterior/v-2026-12-10-casos-cruce/`: los casos con el estilo «El cruce» (negro y bifurcación), 10 dic 2026.
- `anterior/v-2026-12-10-antes-estilo-cruce/`: la web antes del estilo C «El cruce» (Geist, subrayador y hero con bloque cobalto), 10 dic 2026.
- `anterior/v-2026-12-10-chat-primera-version/`: primera versión del chat que responde, antes de las sugerencias para seguir preguntando y las respuestas personales (10 dic 2026).

## Chat que responde
- Las respuestas están en `chat-respuestas.js` (palabras clave y texto). Solo usa lo que ya cuenta la web.
- Si no encuentra respuesta, dice que no lo sabe y ofrece escribir a Gema (formulario de Web3Forms que llega a su email).

## Pictogramas
- Los dibujos de línea sobre negro (Casos, lab y Resultados de Con IA) están en `_fuente/pictogramas.json`.
