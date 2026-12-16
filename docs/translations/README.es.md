<div align="center">

# Notabit

**La alternativa de código abierto a NotebookLM que puedes alojar tú mismo.**<br>
Convierte PDF, páginas web, vídeos de YouTube y grabaciones en presentaciones narradas, resúmenes en vídeo y audio, mapas mentales y apuntes. Cada afirmación enlaza a su fuente.

[![CI](https://github.com/mahmoud-emad/notabit/actions/workflows/ci.yml/badge.svg)](https://github.com/mahmoud-emad/notabit/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/mahmoud-emad/notabit)](https://github.com/mahmoud-emad/notabit/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)
[![Docker](https://img.shields.io/badge/run%20with-docker%20compose-2496ED?logo=docker&logoColor=white)](#pruébalo)
[![Sponsor](https://img.shields.io/badge/sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/mahmoud-emad)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](../../CONTRIBUTING.md)
[![AlternativeTo](https://img.shields.io/badge/AlternativeTo-listed-1e88e5)](https://alternativeto.net/software/notabit/)
[![Glama MCP server](https://glama.ai/mcp/servers/mahmoud-emad/notabit/badges/score.svg)](https://glama.ai/mcp/servers/mahmoud-emad/notabit)
[![XERJ Corpus Hub](https://hub.xerj.org/contributors/mahmoud-emad/badge.svg)](https://hub.xerj.org/contributors/mahmoud-emad)

[Sitio web](https://mahmoud-emad.github.io/notabit/) · [Pruébalo](#pruébalo) · [Qué puedes crear](#qué-puedes-crear) · [Por qué Notabit](#por-qué-notabit) · [Hoja de ruta](#hoja-de-ruta) · [Cómo contribuir](../../CONTRIBUTING.md) · [Debates](https://github.com/mahmoud-emad/notabit/discussions)

[English](../../README.md) · **Español**

<a href="https://mahmoud-emad.github.io/notabit/"><img src="../img/demo.gif" alt="Una colección con sus fuentes y materiales, una presentación narrada en reproducción y una pregunta sobre un mapa mental con respuesta y citas" width="1000"></a>

<sub>Una colección, una presentación narrada y una respuesta con citas. El <a href="https://mahmoud-emad.github.io/notabit/">vídeo en máxima calidad</a> está en el sitio web.</sub>

</div>

## Qué puedes crear

Reúne tus fuentes en una colección: PDF, archivos de Office, enlaces web, vídeos de YouTube, grabaciones de audio y vídeo (que Notabit transcribe), notas pegadas o un informe de investigación que Notabit redacte para ti. Después, conviértelas en materiales de aprendizaje:

| | |
| --- | --- |
| **Presentaciones narradas** | Detén la reproducción en cualquier momento y haz una pregunta en voz alta. |
| **Resúmenes en vídeo** | Diapositivas o una pizarra dibujada a mano en diez estilos, con capítulos y subtítulos sincronizados palabra por palabra. |
| **Resúmenes en audio** | Una o dos voces comentan el contenido. |
| **Mapas mentales y apuntes** | Visualiza la estructura de un tema y repásalo con apuntes. |
| **Chat con citas** | Haz preguntas sobre tus fuentes y guarda las respuestas como notas. |
| **Transformaciones** | Usa `/transform` para generar un resumen, extraer las afirmaciones clave, crear tarjetas de estudio o una cronología, o dar tus propias instrucciones. |

Tú decides qué se consulta: busca en las fuentes o desactiva cualquiera para que Notabit no la utilice. Cada afirmación enlaza al pasaje del que procede, de modo que puedas comprobarla.

Comparte tus colecciones en **Discover**. Otras personas pueden leerlas tal cual o hacer su propia copia y volver a compartirla. El autor decide si las copias se pueden editar.

## Por qué Notabit

- **Tú lo alojas.** Funciona en tu equipo o servidor con Docker Compose. Tus fuentes permanecen en tu propia base de datos Postgres.
- **Elige el modelo.** Usa tu propia clave de OpenRouter, OpenAI, Anthropic, Gemini, Azure OpenAI, Mistral, Groq, DeepSeek y otros, o ejecuta Ollama o LM Studio en local. Puedes combinar distintos proveedores según la tarea.
- **Voces gratuitas.** La narración funciona de entrada sin clave. Si necesitas más, cambia a Azure Speech o a cualquier servidor de voz compatible con OpenAI.
- **Pensado para compartir.** Descubre, comparte y reutiliza colecciones para que toda una comunidad pueda aprender de ellas.
- **Compatible con agentes.** Es un servidor [MCP](#agentes-mcp), de modo que tus propios agentes pueden consultar colecciones y hacer preguntas con respuestas que incluyen citas.
- **Licencia MIT.** Sin un núcleo abierto con funciones reservadas a una edición propietaria ni telemetría.

## Pruébalo

Necesitas Docker y un proveedor de IA: [OpenRouter](https://openrouter.ai), OpenAI, Azure OpenAI, Anthropic, Google Gemini, Mistral, Groq, DeepSeek, Cohere, Qwen, Fireworks, Cerebras, Together, xAI, [Ollama](https://ollama.com) o LM Studio en local, o cualquier servidor compatible con OpenAI.

```sh
git clone https://github.com/mahmoud-emad/notabit.git
cd notabit
cp deploy/.env.example deploy/.env   # set POSTGRES_PASSWORD
make up
```

Después, abre <http://localhost/ui/>. Al iniciar por primera vez, un breve asistente te pide que elijas un proveedor e introduzcas su clave. Comprueba la clave y si la cuenta tiene saldo, y sugiere un modelo para cada tipo de tarea. Si prefieres saltarte el asistente, añade la clave a `deploy/.env` (`OPENROUTER_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, etc.).

`make up` construye las imágenes en tu equipo. Para usar las imágenes ya publicadas (funcionan en Intel y ARM, incluido Apple Silicon):

```sh
docker compose -f deploy/compose.yaml pull
docker compose -f deploy/compose.yaml up -d --no-build
```

Para alojar Notabit en tu propio dominio con HTTPS, configura `DOMAIN` y `PUBLIC_URL` en `deploy/.env`. Todas las opciones se explican en [deploy/.env.example](../../deploy/.env.example).

Si tienes problemas durante la instalación, consulta la [guía de resolución de problemas del primer inicio](../troubleshooting.md).

## Modelos y voces

- **Modelos.** Conecta uno o más proveedores mediante el asistente inicial, en Settings › AI providers (Configuración › Proveedores de IA) o mediante variables de entorno. Cada tipo de tarea usa un modelo disponible en tus proveedores; puedes cambiarlo en Settings › Models (Configuración › Modelos). OpenRouter permite usar todas las funciones con una sola clave. Los proveedores directos cubren la mayoría de las funciones y el asistente indica qué funciones aún no tienen un modelo asignado.
- **Totalmente sin conexión.** [Ejecutar con Ollama](../offline-ollama.md) explica cómo configurar Notabit para que nada salga de tu equipo, ni siquiera el procesamiento de voz.
- **Voces.** De forma predeterminada se usan las voces neuronales de Microsoft a través del servicio gratuito Read Aloud de Edge, así que no necesitas clave. Para un uso más intensivo, cambia a Azure Speech (`NOTABIT_TTS_PROVIDER=azure`) o a un servidor de voz compatible con OpenAI como [Speaches](https://speaches.ai) (`openai`). Ese mismo servidor transcribe las preguntas hechas en voz alta.

El resto de las opciones (estilos, voces, idioma, límite de gasto) se puede cambiar en Settings (Configuración).

## Agentes (MCP)

La aplicación también es un servidor [MCP](https://modelcontextprotocol.io) en `/api/mcp` (Streamable HTTP). Un agente puede listar y crear colecciones, añadir enlaces, vídeos de YouTube o notas, leer las fuentes y plantear preguntas con respuestas que incluyen citas. Se autentica con una clave de API enviada como `Authorization: Bearer <key>` y solo ve las colecciones de su propietario. Crea una clave con `POST /api/keys` (`{"name": "my agent"}`); en modo `local`, un agente en el mismo equipo no necesita clave. Las llamadas al modelo que haga el agente se cobran a su propietario.

Un cliente que ejecuta un comando en lugar de conectarse a una URL (por ejemplo, Claude Desktop) puede ejecutar `notabit mcp` desde `server/` (`uv run notabit mcp`). Ofrece las mismas herramientas por stdio, lee la misma variable `DATABASE_URL` y se autentica con la clave de `NOTABIT_API_KEY` cuando la aplicación usa claves.

## Desarrollo

El código se divide en tres directorios:

| Directorio | Contenido |
| --- | --- |
| `server/` | FastAPI sobre Python 3.14, Postgres 18 con pgvector y tareas en segundo plano con Procrastinate. Aquí ocurre el procesamiento principal, incluidas todas las llamadas a los modelos. |
| `web/` | Una aplicación en React y TypeScript. Solo se comunica con el servidor a través de la API REST. |
| `deploy/` | Docker Compose con Caddy, Postgres y un servidor de voz opcional. |

Necesitarás Python 3.14 con [uv](https://docs.astral.sh/uv/), Node 24 con pnpm y Postgres 18 con pgvector. Añade `DATABASE_URL` y `TEST_DATABASE_URL` a `~/.config/notabit/db.env` (el Makefile las lee desde ahí). Después, ejecuta:

```sh
make dev     # the api on :8000, the job worker, and the web app on :5173/ui/
make check   # formatting, lint, types and tests, for both server and web
```

Si cambias la API, ejecuta `make api-client` para regenerar el cliente de la aplicación web.

Consulta [CONTRIBUTING.md](../../CONTRIBUTING.md) antes de abrir una solicitud de cambios. El diseño y los motivos detrás de cada función se explican en [docs/](../).

## Hoja de ruta

Ya disponible: asistente inicial y comprobación de claves, los principales proveedores de IA, fuentes de audio y vídeo, YouTube, el servidor MCP y funciones para descubrir, compartir y reutilizar colecciones.

Próximas mejoras, aproximadamente en este orden. Abre una incidencia o un debate para contarnos qué te importa:

- Más opciones para compartir y encontrar colecciones en Discover.
- Mejor compatibilidad con grabaciones largas y colecciones de muchas fuentes.
- Más estilos de vídeo, voces e idiomas.
- Una opción alojada para quienes prefieran no mantener su propia instalación.

Consulta las versiones y los cambios de cada una en el [registro de cambios](../../CHANGELOG.md).

## Participa

Si Notabit te resulta útil, una ⭐ ayuda a otras personas a encontrarlo.

- **Pruébalo y cuéntanos qué falló o qué fue difícil de usar.** [Abre una incidencia](https://github.com/mahmoud-emad/notabit/issues/new/choose).
- **Pregunta o comparte lo que has hecho** en [Discussions](https://github.com/mahmoud-emad/notabit/discussions).
- **Patrocina mi trabajo de código abierto.** Notabit es gratuito y tiene licencia MIT. Si te ayuda, [patrocinar el proyecto](https://github.com/sponsors/mahmoud-emad) es una forma de dar las gracias, pero no es obligatorio.
- **Envía una corrección.** Empieza por una incidencia con la etiqueta [good first issue](https://github.com/mahmoud-emad/notabit/labels/good%20first%20issue) y lee [CONTRIBUTING.md](../../CONTRIBUTING.md).

[![Historial de estrellas de GitHub](https://api.star-history.com/svg?repos=mahmoud-emad/notabit&type=Date)](https://star-history.com/#mahmoud-emad/notabit&Date)

## Licencia

MIT. Véase [LICENSE](../../LICENSE).
