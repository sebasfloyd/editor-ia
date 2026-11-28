---
description: Revisa e instala lo que el editor de video necesita en esta máquina (Mac o Windows)
allowed-tools: Bash, Read
---

Dejá listo el editor de video en esta máquina, explicándole a la persona cada paso en palabras simples (no sabe de programación).

1. Corré `node --version`. Si no hay Node o es menor que 22, decile que hace falta Node 22 y proponé instalarlo: en Mac `brew install node` (si no hay Homebrew, decile que lo instale desde https://brew.sh), en Windows `winget install OpenJS.NodeJS.LTS`. Instalalo solo si dice que sí, y seguí.
2. Corré `node "${CLAUDE_PLUGIN_ROOT}/bin/editor.mjs" instalar --revisar` y contale el resultado: qué ya está y qué falta, con lo que pesa cada descarga.
3. Si falta algo, preguntale si lo instalás (una sola pregunta con la lista). Con su OK corré `node "${CLAUDE_PLUGIN_ROOT}/bin/editor.mjs" instalar --sí` en segundo plano (las descargas de modelos pueden tardar más de 10 minutos) y esperá a que termine. Si quiere solo algunas cosas: `--solo clave1,clave2` con las claves `paquetes`, `ffmpeg`, `transcripcion`, `voz`, `navegador`.
4. Al final corre sola una prueba de humo (analiza y exporta 3 s de un video sintético). Decile si quedó listo. Si se instalaron los paquetes npm en este paso, pedile que corra `/reload-plugins` para que las herramientas del editor arranquen.
5. Si algo falla, mostrá la línea del error y la salida que se propone; no inventes otros pasos.
