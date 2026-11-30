# Componentes de terceros

## Incluidos en este repositorio

- **Geist** (Vercel, con basement.studio): tipografía, SIL Open Font License 1.1. Archivos en `remotion/public/fuentes/` y `remotion-paquete/public/fuentes/`. Licencia: `licencias/Geist-OFL.txt`.
- **Montserrat** (The Montserrat Project Authors): tipografía, SIL Open Font License 1.1. Mismas carpetas. Licencia: `licencias/Montserrat-OFL.txt`.
- **YuNet** (`modelos/yunet.onnx`, OpenCV Zoo, Shiqi Yu): detector de caras, licencia MIT. Licencia: `licencias/YuNet-MIT.txt`.
- **Modelo de RNNoise** (`modelos/rnnoise/sh.rnnn`, "somnolent-hogwash", de github.com/GregorR/rnnoise-models): reductor de ruido de respaldo, que usa el filtro `arnndn` de ffmpeg. Su autor declara que los modelos no son obra creativa y no tienen derechos de autor. RNNoise (Xiph.Org, Jean-Marc Valin, Mozilla) es BSD-3: `licencias/RNNoise-BSD-3.txt`.
- El código compilado incluye ideas (no código literal) de **video-use** (Browser Use, licencia MIT, github.com/browser-use/video-use): la vista de la transcripción por frases, la vista de un rango de tiempo en una imagen y reglas de producción. Aviso abajo.
- El JavaScript compilado de `remotion-paquete/` y `pantalla-web/` incluye **Remotion** (ver abajo), **React** y **React DOM** (Meta, licencia MIT).

## Que se instalan en tu máquina (no vienen en el repo)

- **Música del catálogo** (`biblioteca/catalogo_musica.json`): el repo trae solo la lista (título, artista, dirección de la fuente, licencia y crédito), nunca el audio. Cada pista se baja de su fuente al elegirla y se usa bajo su licencia: Mixkit Stock Music Free License (videos, redes y anuncios sin crédito; no TV, radio, CD/DVD ni videojuegos) o Creative Commons Atribución 4.0 (con el crédito de `atribucion`). Detalle en `biblioteca/LEEME.md` y `licencias/musica.md`.
- **Remotion** (`remotion`, `@remotion/renderer`, remotion.dev): motor de gráficos y render. Licencia propia: gratis para personas y empresas de hasta 3 personas; las más grandes necesitan una licencia de empresa (remotion.pro). Se instala con npm al correr `instalar`.
- **capcut-cli** (licencia MIT): ida y vuelta con CapCut.
- **React** y **React DOM** (licencia MIT).
- **ffmpeg / ffprobe**: ejecutables separados que se instalan con Homebrew o winget; no se distribuyen ni se enlazan.
- **DeepFilterNet** (Hendrik Schröter, github.com/Rikorose/DeepFilterNet, v0.5.6): voz limpia, MIT o Apache-2.0. `instalar` baja el ejecutable oficial y verifica su huella.
- **Buscador de material** (Ruptive AI, github.com/sebasfloyd/buscar-material, licencia MIT, commit e438011, versión 3.1.0): su motor está copiado sin cambios en `buscador/` (con su `LICENSE`) para la búsqueda por imagen y para buscar en las carpetas que la persona ya indexó. Las dependencias que usa (Transformers.js y el modelo SigLIP 2, Apache 2.0; sharp, Apache 2.0; ExifTool; ag-psd, MIT; heic-decode, ISC) no vienen con el editor: se bajan una sola vez en `~/.mente-ai/buscar-material`, el mismo entorno del buscador.
- **Sello By Ruptive** (`pantalla/sello/orb.webp` y `orb-quieto.webp`): isotipo de Ruptive AI, propio.
- **Whisper** (OpenAI, MIT) por `mlx_whisper` o `whisper.cpp`: transcripción local, con sus modelos.
- El navegador sin interfaz que usa Remotion para exportar (Chrome Headless Shell, Google, licencia BSD).

## Aviso de video-use

```
MIT License

Copyright (c) 2026 Browser Use

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
