---
description: Abre la pantalla del editor de video (la página de proyectos o un proyecto) en el navegador
argument-hint: "[proyecto]"
allowed-tools: Bash
---

Abrí la pantalla del editor de video con la herramienta `abrir_pantalla` del servidor `editor`. Si la persona nombró un proyecto ("$ARGUMENTS"), pasalo como `proyecto`; si no, abrí la página de proyectos.

Si esa herramienta no está o responde que el editor no está instalado, decile que corra `/editor:instalar`. Como último recurso, corré en segundo plano `node "${CLAUDE_PLUGIN_ROOT}/bin/editor.mjs" pantalla $ARGUMENTS` y pasale la dirección que imprime.

Contestá con la dirección (http://127.0.0.1:…) y una línea de qué puede hacer ahí: ver la línea de tiempo, mover cortes a mano y dejar pedidos de corrección que después aplicás vos.
