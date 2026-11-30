# Editor IA

**By [Ruptive](https://ruptiveai.com/?utm_source=editor-ia&utm_medium=github)**

Le pasás el material crudo (lo que grabaste con el celular o la cámara) y el agente arma el video: transcribe, elige las mejores partes, saca silencios y muletillas, pone subtítulos, música y voz limpia, y te deja un mp4 listo. Si querés retocarlo, lo abre en CapCut o en su propia pantalla con línea de tiempo.

Funciona en Mac y en Windows, desde **Claude Desktop**, **Claude Code**, **Codex** o cualquier app que se conecte por MCP (Cursor y otras). Todo corre en tu máquina: tus videos no se suben a ningún servicio.

## Claude Desktop (un clic)

1. Bajá el paquete: **[editor-ia.mcpb](https://github.com/sebasfloyd/editor-ia/releases/latest/download/editor-ia.mcpb)** (siempre es la última versión).
2. Hacé doble clic en el archivo. Se abre Claude Desktop y te muestra el Editor IA con un botón para instalarlo. Si no se abre solo: en Claude Desktop abrí Configuración, Extensiones, y usá la opción para instalar una extensión desde un archivo.
3. Tocá Instalar. Si querés, elegí la carpeta donde se guardan los proyectos (si no, van a `Películas/EditorVideo` en Mac o `Videos\EditorVideo` en Windows).
4. En un chat nuevo, escribí: "Revisá si el editor de video tiene todo lo que necesita". Claude te va a decir qué falta (el programa para exportar videos, la transcripción, la limpieza de la voz) y te pide el OK antes de instalar. La primera vez tarda entre 5 y 20 minutos según la conexión.

Para actualizarlo, bajá el paquete de nuevo y abrilo: reemplaza la versión anterior.

## Otras apps (Cursor y otras) por dirección local

El editor también se conecta por una dirección local, que solo funciona en tu compu y pide una clave (el token) para que ninguna otra página o programa lo pueda usar. Sirve para Cursor y cualquier app que acepte servidores MCP "por URL" (Streamable HTTP).

1. Instalá el editor como en Claude Code o Codex (más abajo), para tener la carpeta `editor-ia` y los programas.
2. En la terminal, dentro de la carpeta `editor-ia`, corré `node bin/editor.mjs mcp-http --datos`. Te muestra la dirección (`http://127.0.0.1:48730/mcp`), tu token y el bloque para pegar en la app.
3. Dejalo andando con `node bin/editor.mjs mcp-http` (se apaga con Ctrl+C), o en segundo plano con `node bin/editor.mjs mcp-http --segundo-plano`. Si ya usás la pantalla del editor, `node bin/editor.mjs pantalla --mcp-http` levanta las dos cosas juntas.
4. En Cursor, pegá en `~/.cursor/mcp.json` lo que te mostró el paso 2. Queda así, con tu token:

```json
{
  "mcpServers": {
    "editor-ia": {
      "url": "http://127.0.0.1:48730/mcp",
      "headers": { "Authorization": "Bearer TU_TOKEN" }
    }
  }
}
```

En otras apps: la dirección es `http://127.0.0.1:48730/mcp` y el token va en el encabezado `Authorization: Bearer TU_TOKEN`. Si el puerto está ocupado, usá otro con `--puerto 48731` (y cambialo también en la app). Si alguna vez compartiste el token sin querer, generá uno nuevo con `node bin/editor.mjs mcp-http --datos --renovar-token`.

## Instalarlo en Claude Code

No hace falta cuenta de GitHub. Abrí la Terminal (Mac) o PowerShell (Windows), escribí `claude` y, adentro, estas cuatro líneas de a una:

```
/plugin marketplace add sebasfloyd/editor-ia
/plugin install editor@ruptive
/reload-plugins
/editor:instalar
```

`/editor:instalar` revisa la máquina, te dice qué falta (Node 22, ffmpeg, el motor de transcripción, la voz limpia y el navegador que usa para exportar), te pregunta antes de instalar cada cosa y termina con una prueba corta. La primera vez tarda entre 5 y 20 minutos según la conexión. Si al final te pide `/reload-plugins`, escribilo.

## Instalarlo en Codex

Tampoco hace falta cuenta de GitHub. En la Terminal (Mac), de a una línea:

```
cd ~
curl -L -o editor-ia.zip https://github.com/sebasfloyd/editor-ia/archive/refs/heads/main.zip
unzip -q editor-ia.zip && mv editor-ia-main editor-ia
cd editor-ia
node bin/editor.mjs instalar
node bin/editor.mjs codex-config --aplicar
```

En Windows (PowerShell):

```
cd ~
Invoke-WebRequest https://github.com/sebasfloyd/editor-ia/archive/refs/heads/main.zip -OutFile editor-ia.zip
Expand-Archive editor-ia.zip . ; Rename-Item editor-ia-main editor-ia
cd editor-ia
node bin/editor.mjs instalar
node bin/editor.mjs codex-config --aplicar
```

Si no tenés Node: en Mac `brew install node` (si no tenés Homebrew, instalalo desde https://brew.sh), en Windows `winget install OpenJS.NodeJS.LTS`, y volvé a abrir la terminal. `codex-config --aplicar` suma el editor a la configuración de Codex (con una copia de respaldo del archivo anterior) y le da la guía de edición. Después cerrá y volvé a abrir Codex.

## Qué le podés pedir

- "Armá un reel con los videos de esta carpeta: /Users/vos/Desktop/crudos"
- "Sacá las muletillas y los silencios largos"
- "Poné subtítulos y un título al principio con lo que dice en el segundo 10"
- "Hacelo de 30 segundos, quedate con lo más fuerte"
- "Exportalo" (queda un mp4 en la carpeta `salidas/` del proyecto)
- "Abrilo en CapCut" (con CapCut cerrado: aparece como borrador nuevo)
- "Abrí la pantalla" para mirarlo y moverlo a mano (en Claude Code también: `/editor:abrir`)

Los proyectos quedan en `Películas/EditorVideo` (Mac) o `Videos\EditorVideo` (Windows).

## Qué pagás

- **Prueba gratis de 7 días** desde el primer uso en tu compu, con todo funcionando. Lo que exportás en la prueba lleva la marca "Hecho con Editor IA".
- **Después, USD 29 por mes.** Sin la suscripción podés seguir editando y mirando tus proyectos; para exportar hace falta la licencia. Te suscribís desde el botón "Suscribirme" de la pantalla o en https://descargar.menteai.co/editor/suscribirme, y activás la clave que te llega por mail con "Activar clave".
- **Viene incluido con la Mente AI:** si tenés la app de la Mente AI activa, el editor queda habilitado sin pagar aparte.
- La licencia se verifica por internet de vez en cuando. Si estás sin conexión, sigue andando hasta 7 días desde la última verificación; después te pide que te conectes (no hace falta volver a suscribirte).

Aparte está tu plan de Claude (Pro o Max) para Claude Desktop o Claude Code, o tu plan de ChatGPT para Codex, que es lo que usa el agente. La transcripción, la voz limpia y el render corren en tu máquina, sin costo por uso. La música no viene incluida: usá la tuya (pedile al agente que la sume al proyecto).

## Actualizarlo

- **Claude Desktop:** bajá [editor-ia.mcpb](https://github.com/sebasfloyd/editor-ia/releases/latest/download/editor-ia.mcpb) de nuevo y abrilo.
- **Claude Code:** `/plugin marketplace update ruptive`, después `/plugin update editor@ruptive` y `/reload-plugins`. Si te dice que falta algo, `/editor:instalar`.
- **Codex:** bajá el zip de nuevo como en la instalación (reemplazando la carpeta `editor-ia`) y corré otra vez `node bin/editor.mjs instalar` y `node bin/editor.mjs codex-config --aplicar`.

## Licencia

Editor IA es de Ruptive. Podés instalarlo y usarlo, también para trabajos comerciales, pero no redistribuirlo ni venderlo: ver [LICENCIA.md](LICENCIA.md). Los componentes de terceros tienen sus propias licencias: ver [TERCEROS.md](TERCEROS.md). Remotion, el motor de render que se instala junto con el editor, es gratis para personas y equipos de hasta 3 personas; las empresas más grandes necesitan su licencia (remotion.pro).
