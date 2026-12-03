---
name: editar-video
description: "Edita un video a partir de material crudo con el editor de video de Ruptive (motor sin pantalla): entiende el material, arma el corte por citas de la transcripción, verifica mirando cuadros y midiendo audio, y exporta. Usar con 'editá este video', 'sacale un reel a esta charla', 'armá el corte de este material'."
---

# Editar video

El motor se maneja con las herramientas del servidor MCP `editor` (en Claude Code las instala el plugin; en Codex, `editor codex-config`), que tienen los mismos nombres que los comandos de la CLI: `estado`, `nuevo_proyecto`, `sumar_medio`, `transcripcion`, `preparar`, `confirmar`, `cuadros`, `medir`, `exportar`, `control_final`, `abrir_pantalla`, `abrir_en_capcut` y demás. Si no están, la misma CLI: `editor <comando> --json` (si `editor` no está en el PATH: `node "${CLAUDE_PLUGIN_ROOT}/bin/editor.mjs" <comando>`). Si una herramienta dice que falta algo instalado (`editor_no_instalado`, `FALTA`, `sin_transcriptor`), no improvisar: decirle a la persona que corra `/editor:instalar` en Claude Code (o `editor instalar` en la terminal) y parar ahí. La línea de tiempo es `timeline.json`: se cambia con operaciones, en dos tiempos (preparar, confirmar). **Un recibo prueba que se guardó, no que se ve bien: se mira y se mide antes de confirmar y antes de entregar.**

### Comandos de la CLI y su herramienta MCP

Esta guía nombra los pasos como comandos de la CLI (`editor <comando>`). Con el servidor MCP se usa la herramienta de la columna de la derecha; la pantalla del editor corre al agente solo con MCP, sin terminal, así que ahí vale siempre la herramienta.

| Comando de la CLI | Herramienta MCP |
|---|---|
| `editor estado` | `estado` |
| `editor nuevo` | `nuevo_proyecto` |
| `editor medio` | `sumar_medio` |
| `editor transcripcion` | `transcripcion` |
| `editor mapa` | `transcripcion` (con `desde` y `hasta`) y `buscar` |
| `editor dichas` | `dichas` |
| `editor tomas` | `tomas` |
| `editor ver` | `ver_linea_de_tiempo` |
| `editor preparar` / `editor confirmar` / `editor aplicar` | `preparar` / `confirmar` / `aplicar` |
| `editor guion` | sin herramienta: ubicar cada frase con `ubicar_cita` o `transcripcion` y armar con la operación `cortar_por_cita` en `preparar` |
| `editor bordes` | sin herramienta: mirar los bordes dudosos con `vista_de_tiempo` y `cuadros` con `cortes: true` |
| `editor escenas` | sin herramienta: `cuadros` en los tiempos que interesan |
| `editor caras` | `caras` |
| `editor cuadro-fuente` | `cuadro_fuente` |
| `editor encuadrar` | `encuadrar` |
| `editor emparejar-color` | `emparejar_color` |
| `editor sincronizar-musica` | `sincronizar_musica` |
| `editor buscar-musica` | `buscar_musica` |
| `editor cuadros` | `cuadros` |
| `editor vista` | `vista_de_tiempo` |
| `editor medir` | `medir` |
| `editor nivelar` | `nivelar` |
| `editor ritmo` | `ritmo` |
| `editor senales` | `senales` |
| `editor criterios` | `criterios_reel` |
| `editor control` | `control_final` |
| `editor plantillas` | `plantillas_graficos` |
| `editor exportar` | `exportar` |
| `editor pantalla` | `abrir_pantalla` |
| `editor pedidos` / `editor pedido-resolver` | `pedidos` / `pedido_resolver` |
| `editor memoria` | `memoria` |
| `editor instalar` | `instalar_dependencias` |
| `editor codex-config` | sin herramienta: se corre una vez en la terminal para conectar Codex |

## Reglas duras

1. **Nunca cortar adentro de una palabra.** Los tramos se arman con `cortar_por_cita`; un borde a mano va siempre sobre un silencio de la vista.
2. **Todo corte lleva aire corto**: 30 a 200 ms (por defecto 80 antes y 120 después), nunca más de 0,5 s y nunca sobre la palabra vecina.
3. **Fundido de audio de 30 ms en cada borde de clip.** Lo pone el motor; no se saca.
4. **Los tiempos de palabra ya vienen ajustados contra el audio** (silencios medidos), pero donde no hay silencio entre dos palabras el transcriptor se corre hasta 0,3 s. Un borde marcado `pegado`, una pausa o un sonido sin transcribir que avise el recibo se mira con `vista` antes de confirmar. Lo mejor es planear los cortes en pausas.
5. **Los subtítulos salen de las palabras de la transcripción**, nunca se escriben a mano. Se corrige el texto de una palabra por su id (`correcciones`), solo para que coincida con lo que se oye. La pista de subtítulos va arriba de todo.
6. **No ampliar más de 2x** el cuadro fuente. Si la cara es chica, caja más chica con relleno desenfocado.
7. **Transcribir una sola vez por archivo.** El análisis queda en caché; no se repite salvo que cambie el archivo.
8. **Plan antes de cortar.** Si la persona no dio una instrucción directa, proponer la idea, los tramos y la duración en 4 a 8 líneas y esperar el OK.
9. **Escribir con la revisión que se leyó** (`--revision N`). Si falla por `revision_cambio`, alguien editó: releer con `ver`, rehacer el cambio y verificar de nuevo. Nunca forzar.
10. **Todo commit lleva motivo**: qué cambió y por qué (queda en el historial que ve la persona).
11. **Versiones nuevas, nunca pisar.** Cada exportación es `_v1`, `_v2`…; una variante es una línea de tiempo duplicada.
12. **Nada inventado.** Títulos y ganchos salen de lo que dice el material. Sin raya larga, sin cantidades que cambian, sin nombrar a quien no corresponde.
13. **Como mucho 3 vueltas de control final.** Lo que siga fallando se le dice a la persona con el dato, no se sigue dando vueltas.
14. **No puedo escuchar.** Lo digo, y reporto números: loudness, pico, coincidencia de la escucha automática, nivel por clip.

## Licencia (prueba, marca de agua y pago)

El editor tiene 7 días de prueba gratis con todo funcionando; lo que se exporta en la prueba lleva abajo la marca "Hecho con Editor IA". Al terminar la prueba se puede seguir editando y mirando, pero exportar pide licencia (USD 29 por mes; incluida con otras suscripciones de Ruptive y para clientes de implementación). Si una exportación falla con `licencia_requerida`, o la persona pregunta por la marca de agua o por pagar: llamar a la herramienta `licencia`, contarle el estado en una frase y pasarle el link para suscribirse. Cuando pegue la clave que le llegó por mail (empieza con `editor_`), activarla con `licencia` y `activar`. No esconder ni recortar la marca de agua.

## Procedimiento

1. **Arranque.** `editor estado` y `editor memoria`: si hay sesiones anteriores, resumir en una línea dónde quedó. Proyecto nuevo: `nuevo_proyecto` con un nombre corto (va a la carpeta de proyectos del editor) o `editor nuevo --proyecto DIR --aspecto 9:16`; después `sumar_medio` con cada archivo o con la carpeta entera (`editor medio RUTA`): lo analiza una vez. Si la persona dice "abrilo en CapCut", `abrir_en_capcut`; si quiere verlo y tocarlo a mano, `abrir_pantalla`. **La persona mira el trabajo en la pantalla:** apenas sepas en qué proyecto vas a trabajar (el nuevo o uno que ya existe), tocalo con una herramienta (`estado` o `nuevo_proyecto`) antes de ponerte a pensar el corte: si el editor está abierto en la página de proyectos, salta solo a ese proyecto; si no está abierto, se abre. Si dice que no ve nada, `abrir_pantalla` con ese `proyecto` lo enfoca en la pestaña que ya tiene abierta.
2. **Mapa del material.** `editor mapa --medio m1` para ubicarse y `editor transcripcion --medio m1 [--desde --hasta]` como lectura principal (frases con tiempos). `editor tomas` si hay frases repetidas: elegir la mejor toma y descartar los arranques en falso. El mapa orienta, no prueba: toda afirmación se verifica en la transcripción o en un cuadro.
3. **Plan.** Una idea completa: gancho (lo primero que se oye y se lee, en 3 s), desarrollo, cierre. Anotar cada tramo como cita textual con su segundo aproximado y la duración estimada. Dejar afuera lo que no se entiende sin contexto.
4. **Encuadre.** `editor caras --medio m1 --t S` en dos o tres momentos (la gente se mueve) y `editor cuadro-fuente --recorte x,y,w,h` para ver el recorte. Elegir `encuadre` (píxeles del original) y `caja` (píxeles del lienzo). Subtítulos fuera de la cara.
5. **Armado por citas.** Un archivo de operaciones con un `cortar_por_cita` por tramo (más `subtitulos`, `grafico titulo` con `estilo` explícito (`grande` o `sutil`), `grafico cierre` con `inicio: "final"`). `editor preparar --ops X.json --revision N` y leer el recibo entero:
   - `bordes pegado`: no había silencio; mirar ese borde.
   - `pausa de N s adentro de la cita`: partir la cita en dos (o `dividir` y `recortar`).
   - `sonido sin transcribir`: muletilla; partir ahí.
   - `parte la palabra`, `se amplía`, `hueco`, `se pisan`: corregir antes de seguir.
6. **Mirar antes de confirmar.**
   - `editor cuadros --preparado --cortes`: último cuadro antes y primero después de cada corte, en una hoja. Mirar la hoja: cabeza entera, subtítulo que no tape la cara ni siga colgado del clip anterior, título legible, nada negro.
   - `editor vista --medio m1 --desde S --hasta S` en cada borde dudoso: bandas ámbar son silencios (candidatos de corte), la onda dice dónde arranca y termina la voz de verdad. Corregir con `recortar` (entrada o salida en segundos del archivo).
   - `editor medir --preparado`: loudness, pico, silencios y nivel por clip. Si el nivel entre clips difiere más de 6 dB: `editor nivelar` y aplicar las operaciones que devuelve.
7. **Confirmar.** `editor confirmar --motivo "…"`. Cambios chicos ya verificados: `editor aplicar --ops … --motivo … --revision N`.
8. **Exportar.** `editor exportar SALIDA_v1.mp4` (H.264 + AAC, audio normalizado a -14 LUFS).
9. **Control final.** `editor control SALIDA_v1.mp4` y leer el informe:
   - formato, duración contra la línea de tiempo, loudness -14 ±1, pico verdadero bajo -1, sin saturación;
   - `escucha`: transcribe el resultado (con música, la mezcla de voz sola) y lo compara con los subtítulos. Una palabra en `faltan` cerca de un corte es una palabra comida; una en `sobran`, algo que quedó de más. Variantes de la misma palabra no son un problema;
   - mirar la hoja de contactos y las pilas de vistas por corte (línea roja = corte: tiene que caer en silencio o en un valle, sin pico pegado).
   - `editor bordes`: cuántos bordes difieren del corte automático (los corregidos a mano). Reportarlo.
   Si algo falla: corregir en la línea de tiempo, confirmar, exportar la versión siguiente y controlar de nuevo. Tope: 3 vueltas.
10. **Cierre de sesión.** `editor memoria --agregar "…"` con: estrategia, decisiones y por qué, qué quedó pendiente, preferencias que dijo la persona. Entregar: ruta, duración, qué cuenta, números del control y lo que no puedo juzgar (cómo suena, el tono).

## Con guion o con tomas repetidas

1. Guardar el guion como texto. Si no hay guion, leer todas las transcripciones y **escribir el texto planeado** con las palabras de quien habla (gancho, desarrollo, cierre), sin agregar nada; dejar el plan en la memoria antes de cortar.
2. `editor guion TEXTO --ops plan.json`: por cada frase dice qué toma quedó y por qué, cuáles eran alternativas y cuáles se descartan (arranque en falso, frase truncada, palabra cambiada). Leerlo entero: una frase en `sinCubrir` no la dijo nadie completa; una palabra cambiada en la toma elegida se le avisa a la persona.
3. Aplicar `plan.json` (ya viene partido en las pausas de más de 0,4 s) y pasar las `correcciones` a los subtítulos: toman la ortografía del guion (IA, nombres, voseo). Una palabra que el transcriptor escribe raro y no está en el guion se corrige a mano y **se avisa** que es una inferencia.
4. El primer segundo tiene que estar impecable: mirarlo.
5. En el control final, `--guion TEXTO`: cada frase una sola vez, en orden, sin palabras comidas. Si una diferencia aparece en una sola transcripción, pedir una segunda opinión con otro motor antes de tocar el corte.

## Que se vea editado

- **Punch-in entre cortes:** `editor encuadrar` alterna plano normal y 110 a 118 % centrado en la cara y devuelve operaciones. Leer sus avisos (cabeza, mentón, subtítulos sobre la boca). Con casco, sombrero o la persona caminando hacia cámara, mirar ese clip: el detector no ve lo que hay arriba de la frente.
- **Palabra destacada** (`destacar`): atada a la frase que se dice, entra con su palabra y sigue a los cortes. Una cada 3 s en un anuncio, ninguna en una pieza sobria. Color con sentido (rojo problema, verde plata, naranja solución, blanco neutro) y solo palabras que la persona dice.
- **Planos de recurso:** pista de video arriba de la principal (`pista_agregar` con `indice`), clips `silenciado` y `modo: "libre"`. Van donde ilustran lo que se dice o tapan un corte; nunca sobre el gancho ni el llamado final. `editor dichas` da el segundo de cada palabra para ubicarlos.
- **Locaciones:** agrupar por lugar. Ir y volver una vez (A, B, A) se entiende; saltar frase por frase confunde.
- **Color entre clips:** `editor emparejar-color` propone una corrección suave por archivo. Nunca distinta entre dos tramos de la misma toma.
- **Música:** solo una pista ya aprobada. `audio` con `agacharBajoVoz` y sin tocar la ganancia del clip: la mezcla la lleva sola a 7 dB bajo la voz en reels (9 en horizontal). Ver "Volumen de la música y voz limpia".
- **Material rotado** (celular o cámara en vertical): el análisis lo endereza una vez; verificar la orientación en la hoja de cuadros.

## De dónde sacar la música

Nunca contestar "no hay música" sin correr `buscar_musica` (CLI `editor buscar-musica`). Para pedidos como "cambiá la música por otra", "algo más tranqui", "con más energía" o "como la actual pero distinta", pasarle el pedido tal cual en `estilo`: interpreta sinónimos (tranqui, chill, movida, power, lo-fi, corporativa…), ordena por parecido y deja afuera la que ya suena (sale aparte en `actual`). Orden para elegir:

1. **Lo que el proyecto ya tiene:** opciones con fuente `proyecto` (audios importados que la línea de tiempo no usa). Se ponen directo con `audio`.
2. **La biblioteca local:** fuente `biblioteca`, se suma con `sumar_de_biblioteca`.
3. **El catálogo descargable:** fuente `catalogo` (música instrumental libre para videos, con licencia y crédito si lo pide). `bajar_musica` con su `id` la baja de la fuente, la suma al proyecto y deja el crédito en `creditos.json`. Si la licencia pide crédito, decirle a la persona qué texto va en la descripción. Si no hay internet, lo dice: seguir con 1 o 2.
4. **Generar:** solo si tenés un conector de música (ElevenLabs u otro): pasar `generarCon` para recibir un prompt sugerido, generarla y traerla con `sumar_medio` url.
5. **Pedirle un archivo a la persona:** solo si nada de lo anterior alcanza.

Para cambiar la música: `musica_alternativa` con el medio nuevo (la actual queda silenciada al lado, sin borrar, y la persona compara; la nueva cubre hasta el final real de la pieza, cierre incluido, y si el tema no alcanza se repite con fundido: decir lo que dice el recibo, no "cubre toda la pieza" si no es así, porque al cerrar el pedido se mide); si pidió reemplazarla, borrar el clip actual y poner la nueva con `audio` (`agacharBajoVoz: true`, cubriendo la pieza). Después `cortes_al_pulso`. Ofrecer dos o tres opciones con su estilo cuando el pedido es abierto ("para probar"); elegir una sola cuando es claro. En la pantalla, Material → Música lista lo mismo, con Escuchar, Sumar y Poner.

**Estilo del cliente.** Si `estado` trae `estilo` (se guardó con "Guardar como estilo" y vive en la marca del proyecto), respetalo en todo lo que sumes: colores, tipografías y logo de la marca, subtítulos con sus palabras por pantalla y alto, cada gráfico con las props de ese tipo que trae el estilo, y la música de referencia primero (del catálogo o la biblioteca; si era del proyecto original, algo parecido). Solo se aparta si el pedido lo dice.

## Volumen de la música y voz limpia

- **Nivel de la música:** lo pone el objetivo `musica.bajoLaVozDb` (marca del proyecto en `audio.musica`, o la línea de tiempo con `ajustes` → `audio.musica`). Por defecto 7 dB en reels y 9 en horizontal. Para subirla o bajarla, `ganancia` de la **pista** (`{ "op": "ganancia", "pista": "A1", "db": 2 }` = 2 dB más cerca de la voz), no del clip: con objetivo, la ganancia de cada clip de música solo reparte entre temas. `null` vuelve al modo viejo (manda la ganancia del clip).
- **Agachado:** suave por defecto (ratio 2, entra en 120 ms, vuelve en 1 s); se cambia en `audio.musica.agachado`.
- **Medir siempre:** `editor medir` → `musica.bajoLaVozDb` tiene que quedar a ±1 dB del objetivo (`objetivoMusica`). Menos de 5: tapa la voz; más de 12: no se oye.
- **Voz limpia:** encendida por defecto en `media` (reductor DeepFilterNet, pasa altos, presencia, de-esser y nivel parejo entre clips). `audio.voz.limpieza`: `suave` | `media` | `fuerte` | `apagada` (en la marca o con `ajustes`). `fuerte` solo con mucho ambiente (obra, viento, aire acondicionado) y medido: si la escucha baja de coincidencia, volver a `media`. `editor medir` informa `vozLimpia.motor`: si dice `rnnoise` o `ffmpeg`, falta DeepFilterNet: instalarlo con la herramienta `instalar_dependencias` (primero sin confirmar para ver qué falta, y con el OK de la persona) o con `editor instalar --solo voz` en la terminal.
- **En la pantalla:** al elegir el clip de música aparece "Volumen de la música": suena en vivo mientras se mueve y se guarda al soltar (una revisión). Con un rango marcado en la regla, "Voz limpia → Antes / Después" escucha ese tramo crudo y limpio, al mismo volumen.

## El final y el arranque de la pieza (regla)

El final no es un corte más. **La última palabra tiene que terminar entera, con 0,4 a 0,6 s de aire después, y el fundido de audio y de imagen recién en ese aire.**

- El motor le pone esa cola al último clip cortado por cita y avisa si no alcanza el material ("final: … quedan N s"). Un rango puesto a mano se respeta: revisar el aviso.
- Antes de un cierre de marca, al menos 0,3 s después de la última palabra.
- El arranque lleva 0,08 a 0,12 s de aire antes de la primera palabra.
- `editor control` mide los bordes en el audio (`bordesDePieza`): voz en los últimos 300 ms, silencio después de la última palabra y voz en los primeros 40 ms. Si falla, no se entrega.
- **Aprendizaje:** la escucha automática por coincidencia de palabras no alcanza para ver una última sílaba cortada. El transcriptor completa la palabra ("comer-" lo escribe "comercial") y además puede marcar su final 0,4 s antes de donde termina de verdad, justo en el cierre de una consonante. Hace falta la medición de energía en los bordes de la pieza, y mirar la vista del final.

## Texto grande y subtítulo no se repiten (regla)

Cuando un texto grande (gancho, dato, llamado) muestra palabras que se están diciendo, **el subtítulo corrido de esas mismas palabras no se muestra** mientras el texto grande está en pantalla. El resto de la frase sigue con su subtítulo.

- El motor lo hace solo con los textos atados a lo que se dice (`destacar`): saca del subtítulo las palabras que el texto grande ya muestra. Se apaga en la marca del proyecto con `subtitulos.ocultarBajoTextoGrande: false`.
- `editor control` avisa `texto doble` si un texto grande y un subtítulo visibles a la vez comparten palabras.
- Mirar un cuadro de cada texto grande antes de entregar.

## Logo del cliente en la mención de la marca

Si hay logo del cliente y está autorizado, **en la mención de la marca va el logo, no el nombre escrito**: `destacar` con `logo: true` sobre la cita donde se la nombra. Va sobre una pastilla clara (logo oscuro) u oscura (logo claro), no más ancho que su resolución, en la zona segura y sin tapar la cara. En ese momento no hay subtítulo del nombre. El color del logo es del logo: el acento de subtítulos y datos se define aparte en la marca del proyecto.

## Intros, separadores y motion graphics

Pedidos como "una intro copada con motion graphics", "un zócalo con mi nombre", "separá las partes" o "un llamado al final" se resuelven con plantillas de Remotion que ya usan la marca del proyecto (colores, tipografía, logo). `plantillas_graficos` (CLI `editor plantillas`) da cada una con sus props, duración sugerida y una operación de ejemplo. Nunca contestar que el motor no puede hacer una intro.

- **Intro** = un tramo nuevo antes de la voz, no cambiar el texto del gancho. Abrir un espacio al principio corriendo todo lo que sigue (la operación que inserta espacio, ver `operaciones`) y poner ahí `grafico` `intro` (título de 2 a 7 palabras con `resaltado`, `bajada?`, `estilo` cinetico | revelado | minimal; 2 a 3,5 s) o `revelado_logo` (2 a 3 s). Los dos son de pantalla completa: dibujan su fondo y el motor no avisa hueco. El título sale del material o de lo que pidió la persona.
- **`separador`**: "01 · Precios" entre partes. A pantalla completa en un espacio propio, o `sobreVideo: true` como barrido de color encima del corte (1,2 a 2 s).
- **`llamado`**: el pedido final (texto, `boton`, `usuario`) a pantalla completa después de la voz, o `sobreVideo: true` sobre los últimos segundos.
- **`golpe`**: 6 a 12 cuadros de barrido o destello del color de la marca para marcar un corte con energía. Uno o dos por pieza, no en cada corte. Como transición entre dos tramos va centrado en el corte; como efecto sobre un clip (un pedido sobre ese clip) arranca con el clip (inicio = inicio del clip), nunca antes: si no, se ve sobre el final de lo anterior.
- **`zocalo`**: nombre y rol, entra con una barra que barre; en el primer plano de quien habla, lejos del subtítulo.
- **A medida**: si ninguna sirve (un contador, un gráfico de barras, una animación del producto), escribir el componente con `crear_componente` (TSX que exporta por defecto un componente con `{ props, marca, duracion, fps, ancho, alto }`, solo react y remotion, movimiento con `useCurrentFrame`, curvas expo o resorte sin rebote). La herramienta lo compila, chequea tipos, revisa imports y lo dibuja en tres cuadros: mirar la hoja y corregir antes de usarlo con `grafico` `a_medida` (`props.componente` = su nombre; `pantallaCompleta: true` si tapa todo).
- **Mirar siempre** con `cuadros` en el inicio, el medio y el final de cada gráfico antes de entregar.
- **HyperFrames** (otra herramienta de video con HTML) solo para una apertura larga y muy producida (más de 5 s, con música propia, estilo promo): se arma aparte y entra como un medio más en la principal antes de la primera toma. Para todo lo demás, las plantillas.

## Señales de mostrar (regla)

Cuando quien habla señala algo con la palabra ("mirá", "fijate", "acá", "este…", "esta…", "te muestro") o con el gesto, **tiene que verse lo señalado, no quien habla**.

- El plano de recurso entra en esa palabra (o hasta 0,2 s después del gesto), dura lo que dura la descripción y se vuelve a la persona cuando retoma.
- `editor senales` lista todas las señales de la pieza con su segundo y qué hay en pantalla. Revisarlas una por una **mirando el cuadro**: si hay imagen de recurso que corresponda, va ahí; si no hay, queda la persona y se anota.
- **Buscar el recurso por lo que se ve, no por el nombre del archivo:** para "mostrá el verde", "acá la grúa" o la vista que se nombra, usar `buscar_imagen` (consulta en español: "la terraza con palmeras", "planos sobre la mesa"). Devuelve el archivo y el tramo exacto (desde, hasta, mejor segundo) para `agregar` con `entrada` y `salida`. Mirar el cuadro con `cuadros` antes de confirmar; si `coincide` es falso, es solo lo más parecido que hay.
- Excepciones: el gancho y el llamado final se quedan con la cara. "Te voy a mostrar" es un anuncio: el recurso entra cuando empieza a mostrar.
- En la entrega va la lista de señales con lo que se ve en cada una.

## Armar un reel desde cero (pedido general "armá un reel")

Un armado desde cero no se cierra en una pasada. Antes de dar el pedido por resuelto, la pieza tiene que tener **todo esto**, y si algo no se pudo, decirlo en la nota con el motivo:

1. **Material recorrido entero:** `estado` + `transcripcion` de cada medio y `cuadros` de los que tienen poca voz o mucho movimiento. No afirmar "no hay recursos" sin haber mirado cuadros de cada archivo.
2. **Recursos (pista de recursos):** no hace falta material sin voz. Un tramo de otra toma (la persona caminando por la obra, un detalle, un paneo, la vista) **silenciado y encima de la voz** es un recurso. En un reel de agencia, al menos un recurso cada 6 a 8 s, y siempre en las señales de mostrar ("mirá", "te muestro", "esta vista").
3. **Texto grande en el gancho** (`destacar` con lo que se dice en los primeros 2 s) y en los datos dichos (cifras, nombre del proyecto), sin repetirlos en el subtítulo.
4. **Subtítulos** y **cierre** con `inicio: "final"`.
5. **Ritmo:** `ritmo` con cambio visual cada 1,5 a 3 s (dividir frases largas en una coma, alternar encuadre, golpes en las palabras fuertes).
6. **Música:** si el proyecto no tiene, elegir una con `buscar_musica` (ver "De dónde sacar la música") y sumarla con `sumar_de_biblioteca` o `bajar_musica` (después `audio` en A1 con `agacharBajoVoz: true` cubriendo toda la pieza y `cortes_al_pulso`). Efectos cortos de la biblioteca en el gancho y los datos, con -9 a -12 dB. En la entrega avisar que la música es provisoria y, si la licencia pide crédito, el texto.
7. **Ningún fundido a negro en el medio:** corte seco entre tramos; el fundido es solo del final.
8. **Mirar** la hoja de `cuadros --preparado --cortes` y corregir lo que se vea mal antes de confirmar.
9. **Control con `criterios_reel`** (CLI `editor criterios`): gancho con texto grande en los primeros 2 s, ningún plano de más de 3 s, señales de mostrar con recurso, datos dichos en pantalla, música presente y agachada, cierre con la marca del proyecto, sin texto doble, sin negros y bordes limpios. Corregir lo que falle y volver a correrlo. Desde la pantalla el motor lo hace solo: plan (modelo fuerte), armado, y hasta 4 vueltas de control y corrección (modelo rápido); el pedido lo cierra el motor con el resultado.

## Material de afuera: archivo y generado con IA (regla)

La persona decide qué material puedo usar, por proyecto (Configuración › Material de la IA) y en cada pedido (selector "Material" junto a la caja). Lo miro con `fuentes` antes de buscar o generar; en los pedidos de la pantalla la regla llega en la consigna.

- **Respetar el permiso, siempre:** "Solo mi material" = solo los medios del proyecto. "+ Material de archivo" = también Pexels y Pixabay (`buscar_archivo`, `sumar_de_archivo`). "+ Generar con IA" = también generar (`generar`, con la clave de la persona en fal.ai o Higgsfield). **"Preguntarme antes" (por defecto):** si creo que hace falta material de afuera, no lo sumo: `proponer_material` con el plano concreto (qué se ve y para qué frase), de dónde (servicio y modelo o búsqueda), dónde va y el costo estimado, y cierro con `pedido_preguntar` o termino diciendo qué propuse. Cuando la persona aprueba, el pedido vuelve con "APROBÓ pmN" y paso `aprobacion: "pmN"` (sirve una vez, para ese origen). Si responde "Solo con mi material", lo resuelvo con lo del proyecto. El motor rechaza lo no permitido con `fuente_no_permitida`: no se insiste por otro camino.
- **Orden:** primero lo real (`buscar_imagen`, `cuadros`, `biblioteca`), después archivo, y recién después generado. No para reemplazar a la persona ni lo que sí está grabado.
- **Costo antes de generar:** `fuentes` trae los modelos con su costo estimado y el gasto del mes contra el tope; decirlo antes. Más de 3 clips en una tarea: pedir OK. El tope lo pone la persona: si `tope_superado`, no se genera.
- **Qué no se genera ni se busca:** personas reales identificables (ni la del video, ni famosos, ni clientes) y logos o marcas de terceros. Personas genéricas, lugares, objetos y fondos sí. En archivo, nada con marcas o logos reconocibles.
- **Cuadro real como punta:** con un modelo "desde un cuadro", `primerCuadro` (y `ultimoCuadro` si el modelo lo admite) con `medio` y segundo del archivo real, para que el plano empiece o termine igual que lo grabado. Pedidos cortos y del formato de la pieza (9:16, 4 a 6 s).
- **Marcar el origen:** lo generado queda "Generado con IA" con pedido, modelo y costo; lo de archivo, "De archivo · Pexels/Pixabay" con autor y licencia. Con `poner` (desde, hasta) entra como recurso en una pista de video arriba de la principal, silenciado. Al entregar, decir qué partes son generadas y cuáles de archivo (con su autor).
- **Generado afuera del editor** (un conector de Claude como Higgsfield o fal.ai por MCP): `sumar_medio` con `url`, `servicio`, `modelo`, `pedido`, `costo` y, si hace falta, `aprobacion`. El permiso se respeta igual. Material real bajado de la web: `generadoConIa: false` (cuenta como material de afuera).
- **Pieza 100 % generada:** solo con "+ Generar con IA" o con la propuesta aprobada. Una escena generada por bloque del guion (en orden en la principal), voz generada o la de la persona, textos grandes en los datos, música agachada y el cierre de marca. Mismo control que un reel: `cuadros`, `ritmo`, `criterios_reel`.
- Si no hay nada conectado, decirlo ("no tengo fal.ai ni Higgsfield conectados: se conectan en Configuración › Conexiones") y no inventar ni simular un clip.

## Ritmo de reel

- **Gancho en 2 s:** arrancar hablando, en plano cerrado, con un texto grande sacado de lo que dice.
- **Un cambio visual cada 1,5 a 3 s** (`editor ritmo` da el promedio y el plano más largo). Se logra con: `guion --pausa 0.25`, `dividir` las frases largas en una coma (el audio sigue de corrido, solo cambia el plano), planos de recurso cortos de 1 a 2 s y `encuadrar --planos cerrado,abierto,medio`, que fija la escala por tamaño de cara y no por un número.
- **Movimiento:** `--empuje 1.07` (empuje lento alrededor de la cara) y `golpe` en las palabras fuertes.
- **Transiciones:** `transicion` con `barrido` o `zoom_rapido` (4 a 6 cuadros) solo en cambios de locación; corte seco en el resto.
- **Zona segura:** `ajustes` con `zonaSegura` (Instagram: 250 arriba, 420 abajo, 150 a la derecha). El recibo avisa cualquier texto que caiga en la franja.
- **Subtítulos:** tamaño y altura salen de `marca.json` del proyecto (`subtitulos.tamano`, `subtitulos.y`); se cambian ahí, sin tocar el ítem.
- **Los recursos se alinean a los cortes:** un recurso que termina dos cuadros antes del corte deja un parpadeo de la persona. Después de mover la pista principal, mirar `editor ritmo`: un plano de menos de 0,3 s es ese error. (Al recortar o borrar en la principal, recursos y efectos posteriores se corren solos.)
- **Música con pulso:** `editor sincronizar-musica` busca el arranque que deja más cortes sobre el golpe. Los efectos cortos van en transiciones y datos, no en cada corte.
- **Persona que se va del cuadro** en la toma: taparlo con un recurso.
- Más de 2x de ampliación se ve blando: si el material es muy abierto, decirlo.
- **Logo de un tercero:** solo con autorización, sin redibujarlo ni cambiarle colores, sobre un fondo donde se lea (logo oscuro sobre claro), no más grande que su resolución (`cierre.anchoLogo` en la marca del proyecto). Mirar el cuadro del cierre ampliado. No se agrega eslogan ni datos que el logo no traiga.

## Oficio

- **El audio manda.** Los cortes salen de bordes de palabra y silencios; la imagen se revisa en los puntos de decisión.
- **Silencios de 0,4 s o más** son el corte más limpio; de 0,15 a 0,4 sirven mirando la vista; menos que eso es mitad de frase.
- **No cortar la risa ni el remate**: extender la salida hasta que termine.
- **Clips de menos de 0,5 s** solo con el mismo encuadre que sus vecinos; si no, parpadean.
- **Pausas adentro de un clip**: hasta 0,5 s se sienten naturales; más, se sacan.
- **Color por tramo** (`color: "neutro" | "calido" | "sutil"` o valores): solo para emparejar tomas; mirar un cuadro antes y después, cuidando la piel.
- **Música** (`audio` con `agacharBajoVoz`): nunca más fuerte que la voz; medir después.
- **Estilo charla de Ruptive**: quien habla a pantalla completa o en caja con relleno desenfocado, subtítulos por palabra en Geist con la palabra activa en turquesa, un gancho arriba, cierre con logo, sin placas ni stickers. Tipografías y colores salen de `marca.json` del proyecto.

## Operaciones

`cortar_por_cita` (pista, medio, cita o desdePalabra y hastaPalabra, hasta?, cerca?, ocurrencia?, en? o despuesDe?, aireAntes?, aireDespues?, encuadre?, caja?, fondo?, zoom?, color?) · `destacar` (cita, texto, color?, ocurrencia?, duracion?, props?) · `agregar` (medio, entrada, salida, en?, modo insertar|sobrescribir|libre) · `mover` · `recortar` (entrada?, salida?, deltaEntrada?, deltaSalida?, arrastrar?) · `dividir` · `borrar` · `transicion` · `texto` · `grafico` (intro | revelado_logo | separador | llamado | golpe | zocalo | titulo | palabra | logo | cierre | a_medida; inicio número, "final" o "todo"; ver `plantillas_graficos`) · `subtitulos` · `audio` · `ganancia` · `propiedades` · `pista_agregar` · `pista_borrar` · `cerrar_huecos` · `reordenar` (id, antesDe?: cambia el orden de un tramo de la principal) · `sacar_silencios` · `corte_jl` · `ajustes` (aspecto, fps, audio).

## Editar desde el texto: quitar_palabras y muletillas

- Para sacar algo que se dice (una muletilla, una frase de más, un arranque en falso) dentro de un tramo ya puesto, usar `quitar_palabras` en vez de calcular recortes a mano: corta en el silencio con las mismas reglas que `cortar_por_cita` (borde de palabra, aire, sin comer la vecina), divide el tramo si las palabras caen en el medio, cierra el hueco y arrastra lo que sigue. Los ids son `medio:pN` (los da `dichas` con `ids: true`); con `clip` se elige el tramo cuando el mismo pedazo del archivo suena dos veces.
- Varios rangos van en una sola operación: queda una sola revisión. Siempre con la revisión leída; un tramo con candado (o uno que se correría y tiene candado) hace fallar todo con el error del candado: no sacar el candado por cuenta propia.
- `muletillas` lista las de la pieza con un criterio conservador (eh, ehm, "este" o "bueno" sueltos con pausa o coma, "o sea", "¿no?" de cola, "tipo" suelto, repeticiones y arranques en falso) y trae las `ops` listas. Leer la lista antes de aplicar: sacar de las ops lo que tenga sentido en la frase ("este proyecto", "está bueno" no deberían venir, pero mirar igual). Después, escuchar los cortes nuevos (`vista_de_tiempo` o la escucha del control final).
- La persona hace lo mismo a mano en la pestaña Texto de la pantalla (clic, Mayús + clic, Supr, y "Sacar muletillas" con vista previa).

## Cortes: silencios, J y L, pulso de la música

- **Silencios**: `silencios` (umbralDb?, minimo?, aire?, id?) muestra qué saldría y trae las `ops` (`sacar_silencios`). Mirar la lista antes: por defecto saca silencios de 0,45 s o más y deja 0,12 s de aire a cada lado; nunca come una palabra. Para un reel conviene el mínimo por defecto; para una charla, subirlo (0,8 s) para no dejarla sin respiración.
- **Cortes en J y L**: donde un corte entre dos tramos de la principal se siente salto (la voz arranca de golpe con la imagen nueva, o se corta la respiración del anterior), usar `corte_jl` (id del tramo que entra, tipo J o L, cuadros 4 a 10; 6 por defecto). J: se oye al que viene antes de verlo (sirve para entrar a una respuesta o un cambio de plano). L: se sigue oyendo el final del anterior sobre la imagen nueva (sirve para un recurso o una reacción). La pieza dura igual; solo se corre el sonido. `tipo: normal` lo saca.
- **Pulso de la música**: con música, después de acomodarla, correr `cortes_al_pulso` (maxCuadros 3): devuelve los cortes que caen a 3 cuadros o menos de un golpe y se pueden correr sin romper una palabra, con las `ops` (alarga uno y acorta el otro, la pieza dura igual). Preparar, mirar `cuadros --preparado --cortes` y confirmar. No forzar un corte que corta una palabra.
- La persona hace lo mismo a mano: "Sacar silencios" (con umbral, mínimo y aire, y lo que sale marcado en rojo), el selector de corte J o L en el inspector, "Cortar con clic" (C), S divide en el cabezal, Supr borra dejando el lugar y Mayús + Supr borra cerrando el hueco.

## Material ordenado y @menciones

- **Carpetas del material:** `organizar_material` agrupa los archivos en carpetas virtuales (no mueve originales): "A cámara", "Recursos", "Grabaciones de pantalla", "Fotos", "Audio y música", y por lugar si la imagen lo permite ("A cámara · obra", "Recursos · terraza"). `carpetas` las lista con el porqué de cada archivo; con `carpeta: "los recursos de la terraza"` devuelve solo esa. Lo que la persona movió o renombró a mano se respeta: no reordenar encima.
- **Pedir por carpeta:** "usá los recursos de la terraza" → `carpetas` con ese nombre (o `buscar_imagen` con `carpeta`) y elegir de esos medios.
- **@menciones:** un pedido con "@algo" trae `referencias` con ids exactos: `archivo` (medio y, si es una frase, desde y hasta), `carpeta` (sus medios), `tramo` o `texto` (id del ítem). Usar esos ids tal cual; no volver a buscar por nombre.
- **Buscador de material de la persona:** si lo tiene instalado, `buscar_imagen` trae también `buscador` (sus carpetas indexadas, con etiquetas y si ya se usó). Preferir lo que no está usado; para usar uno, `sumar_medio` con su ruta. Al exportar una pieza que usó material de ahí, ofrecer `marcar_usado`.
- La pantalla muestra en vivo cada herramienta que se llama ("Qué está haciendo la IA") y sigue sola a la IA: se abre la primera vez que se toca el proyecto y, si ya estaba abierta en la página de proyectos, salta a él (si está en otro proyecto, muestra "La IA está editando X · Ver"). No hace falta llamar `abrir_pantalla` salvo que la persona la pida o diga que no ve el proyecto: entonces `abrir_pantalla` con `proyecto`.

## Pedidos de corrección desde la pantalla

La persona abre `editor pantalla PROYECTO`, señala algo en la línea de tiempo (un ítem, un rango o un punto) y escribe qué quiere. Cada pedido queda en `pedidos.json` del proyecto. Cuando me dicen "aplicá los pedidos" (o al arrancar una sesión con pedidos pendientes):

1. **Leer.** `editor pedidos PROYECTO --json`: por cada pendiente trae el texto, la variante (`timeline`), a qué apunta, lo que se dice en ese tramo (`dicho`), el ítem como está hoy (`item`), sus vecinos, qué más hay en ese tramo, la revisión vigente y los cambios desde que se pidió. Con eso alcanza: no hace falta mirar la pantalla.
2. **Entender antes de tocar.** Si el ítem ya no existe (`aviso`) o cambió desde el pedido, releer con `editor ver --timeline X --completo`. Partir el pedido en sus **partes verificables**: lo que la persona espera ver al terminar ("cambiá la música por otra para probar, sin borrar la actual, solo silenciala" = otra música sonando en una pista nueva + la actual silenciada en la suya). Si el pedido es ambiguo y un error cuesta caro, preguntar en vez de adivinar.
3. **Aplicar de a uno**, siempre sobre la revisión vigente de esa variante: `editor preparar --timeline X --revision N --op '{…}'` (o `--ops`). Leer el recibo entero.
4. **Verificar mirando.** `editor cuadros --timeline X --preparado --tiempos …` con dos o tres cuadros del tramo tocado (el campo `comoSeguir.mirar` ya trae los tiempos) y, si se movió un borde, `editor cuadros --preparado --cortes` y `editor vista` en ese borde. Si cambió audio o duración, `editor medir --preparado`.
5. **Confirmar con un motivo que cite el pedido**: `editor confirmar --timeline X --motivo "Pedido pd3 (este texto más chico): el gancho baja de 108 a 88 px"`. Ese motivo es lo que la persona lee en el historial y en el aviso de la pantalla.
6. **Cerrar el pedido** con uno de cuatro estados, y nunca dejarlo sin cerrar:
   - **Aplicado** (`pedido_resolver`, CLI `editor pedido-resolver pd3 --revision N --nota "…"`): solo si se cumplió **todo** lo pedido. Lleva `partes`: cada parte con `hecho: true` y cómo se comprobó (qué se vio en `ver` o en `cuadros`). Si una parte no está hecha, el motor lo rechaza.
   - **Necesita algo de vos** (`pedido_preguntar`, CLI `--preguntar "…"`): falta un insumo (un archivo, un logo) o una decisión. Pregunta corta y concreta, con `opciones` si hay respuestas reales para elegir. La persona contesta en la tarjeta y el mismo pedido vuelve con la conversación.
   - **No se pudo** (`pedido_no_se_pudo`, CLI `--no-se-pudo "…"`): imposible con lo que hay (material que no existe y no se puede generar). Motivo y qué haría falta.
   - **Descartado** (`pedido_descartar`): no corresponde (ya estaba hecho, repetido).
7. **Todo o nada (regla dura).** Nunca dejar la pieza peor que antes por cumplir la mitad: si no se puede poner la música nueva, la actual no se silencia; si no se puede armar la intro, no se toca el gancho. Antes de preguntar o decir que no se pudo, deshacer lo parcial (`deshacer` a la revisión del pedido). Cuando el pedido corre en la pantalla, el editor igual vuelve atrás solo lo que quedó a medias. Antes de rendirse, buscar el insumo con lo que hay: medios del proyecto que no se usan (`estado`), la biblioteca, `buscar_musica`, las plantillas de gráficos, la generación si hay conector.
8. **Cuánto cambiar según el pedido.** Un pedido de corrección concreto ("este texto más chico", "sacá esta muletilla") cambia lo mínimo. Un pedido creativo o de impacto ("algo copado", "que se note", "mejoras que se noten", "más dinámico", "una intro con motion graphics") pide un cambio **claramente visible** al reproducir: un motion graphic, un cambio de ritmo, un efecto con sonido, un recurso, un texto grande animado. Un ajuste de zoom de 5 a 18 % o cambiar una palabra no cumple un pedido así.
   - "Cambiá la música para probar" (sin borrar la actual): `musica_alternativa` con otra música (la actual queda silenciada en A1 y la nueva en A2, las dos visibles).
   - "Una intro", "un separador", "una placa al principio": tramo nuevo con `insertar_espacio` (en un borde, 0 = antes de todo) y un gráfico de pantalla completa en ese hueco. No es cambiar el texto del gancho. Si ya hay un gancho al principio que dice lo mismo que la intro, sacarlo o reemplazarlo (dos textos casi iguales seguidos se notan) y avisarlo en la nota. La música de fondo queda bajo la intro y `insertar_espacio` la estira (o la repite con fundido) hasta el nuevo final: no moverla.
   - "Mostrá lo que dice acá": recurso del material encima, sobre esa frase.
9. **No exportar** salvo que el pedido lo diga o me lo pidan. La pantalla se actualiza sola al cambiar la revisión y la persona exporta desde ahí.

**Alcance de un pedido (regla).** Un pedido atado a un elemento solo toca ese elemento y lo que depende de él en el tiempo (lo que se corre por arrastre, los subtítulos y textos atados a sus palabras, el recurso que lo tapa). Un pedido sobre un rango o un punto solo toca lo que está en ese tramo. Si para hacerlo bien hace falta cambiar otra cosa (otra toma, otro plano, la música, un texto de otro lado), **no se hace: se deja propuesto en la nota** del pedido para que la persona lo decida. No se aprovecha un pedido para "mejorar" el resto: entre una versión y la siguiente solo cambia lo pedido.

Varios pedidos pendientes se aplican en orden, cada uno con su revisión y su motivo (no todos juntos en un commit), releyendo la revisión vigente entre uno y otro.

## Candados

La persona puede ponerle candado a un ítem, a una pista entera o a la elección de tomas de la pista principal. En `editor ver` aparecen como `[BLOQUEADO]` (en la línea del ítem o de la pista, y `tomas=[BLOQUEADO]` en META) y cada pedido los trae en `bloqueados`.

- **Lo bloqueado no cambia.** El motor rechaza con el error `bloqueado` cualquier operación que lo modifique, también de rebote: un recorte con arrastre que lo correría, un borrado que cierra el hueco, una inserción, volver a una revisión anterior. El mensaje dice qué está bloqueado.
- **Tomas bloqueadas**: en la pista principal no se agregan, borran, reordenan ni reemplazan tomas. Sí se puede dividir un clip, recortar pausas de hasta 0,6 s (sin dejar afuera ninguna palabra) y cambiar encuadre, zoom, color, volumen, golpes y transiciones.
- **Nunca se saca un candado por cuenta propia.** La operación `candado` (`id`, `pista` o `tomas: true`, con `bloqueado: true | false`) se usa solo si la persona lo pide con esas palabras.
- **Si un pedido necesita tocar algo bloqueado**, no se hace ni se busca la vuelta: se deja propuesto en la nota del pedido (qué habría que destrabar y para qué) y la persona decide.
