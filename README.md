# Herramientas del Editor IA

Rama aparte de la distribución: arma programas de terceros que el Editor IA baja cuando la compu no tiene Homebrew.
No tiene código del editor. Cada armado se publica como release con tag propio (`herramientas-…`), nunca como `latest`.

- `whisper-cli` de [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT), versión fija `b5907`, para Mac con chip
  Apple (con Metal) y Mac Intel, en un solo archivo sin dependencias fuera del sistema. Cada archivo va con su SHA-256.
