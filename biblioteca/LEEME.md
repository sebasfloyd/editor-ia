# Biblioteca de audio

El editor no trae audio de música ni efectos: los derechos de cada pista son de su origen. Trae un **catálogo** (`catalogo_musica.json`, en esta carpeta) con 40 pistas instrumentales para videos: solo la lista, con la dirección de la fuente, la licencia y el crédito si lo pide.

- Pedile música al agente ("cambiá la música por otra", "algo más tranqui"): busca entre lo que ya tiene el proyecto, tu biblioteca y el catálogo, y baja de la fuente la que elijas (también desde la pantalla, Material → Música).
- `editor instalar` ofrece bajar unas pistas de prueba. Sin internet no pasa nada: se bajan al pedirlas.
- Podés sumar tus archivos en `biblioteca/musica/` y `biblioteca/efectos/` de esta carpeta, o en las variables `EDITOR_MUSICA` y `EDITOR_EFECTOS` (una o varias rutas, separadas por `:` en Mac y `;` en Windows).
- Opcional, una descripción por carpeta en `pistas.json`: `{"archivo.mp3": {"descripcion": "...", "bpm": 92}}`.

Licencias del catálogo: Mixkit Stock Music Free License (uso en videos, redes, YouTube y anuncios sin crédito; no en TV, radio, CD/DVD ni videojuegos) y Creative Commons Atribución 4.0 (con crédito, el texto está en cada pista). Detalle en `licencias/musica.md`. Antes de publicar un video, confirmá que la música se puede usar en ese canal.
