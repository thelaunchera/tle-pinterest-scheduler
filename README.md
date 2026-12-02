# PinPilot — Planificador de Pinterest

PinPilot es una aplicación web personal para organizar borradores y horarios de Pinterest. La interfaz, el calendario, la programación automática, la mezcla inteligente, los pines y los ajustes funcionan en el navegador.

## Tecnología

- Node.js 22 (versión base del `Dockerfile`) y pnpm 10.18.0 (versión declarada en `package.json`). `pnpm-lock.yaml` conserva las dependencias resueltas.
- React 19, TypeScript 5.9, Vite 7 y Tailwind CSS 4 para la interfaz.
- Express 4 sirve el sitio y el endpoint de salud; tRPC está incluido en el starter del servidor.
- Drizzle ORM y MySQL2 están incluidos en el starter. El esquema SQL disponible solo define una tabla `users` para el flujo de autenticación de plantilla; **PinPilot no tiene tablas de pines ni necesita una base de datos para sus funciones actuales**.
- Las imágenes de muestra están en `client/public/assets/`; las imágenes que la persona sube se comprimen y guardan como datos en el navegador.

## Ejecutar sin Manus

No hacen falta credenciales de Manus, una base de datos, una clave de OpenAI ni una cuenta de Pinterest para ejecutar las funciones actuales.

Requisitos: Node.js 22 LTS y Corepack. En macOS/Linux:

```bash
node --version
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Abre `http://localhost:3000`. `PORT` es opcional y por defecto vale `3000`; puede cambiarse en `.env`.

Para verificar y servir la compilación de producción:

```bash
pnpm check
pnpm test
pnpm build
pnpm start
```

El servidor de producción escucha en `PORT` o en el puerto `3000`. Alternativamente, si tienes Docker:

```bash
docker build -t tle-pinterest-scheduler .
docker run --rm -p 3000:3000 tle-pinterest-scheduler
```

`pnpm-lock.yaml` y `pnpm-workspace.yaml` conservan las dependencias resueltas y los permisos de instalación. No subas `.env`; el archivo seguro de ejemplo es `.env.example`.

## Espacios de marca, datos y privacidad

PinPilot incluye tres espacios separados:
- **The Self Love Gym**: espacio activo para fitness para principiantes, rutinas en casa, hábitos saludables y motivación.
- **Pop & Peel Studio**: espacio activo para stickers, tarjetas digitales, colecciones y contenido creativo.
- **The Launch Era · Archivo**: conserva el calendario y los borradores de la instalación anterior para evitar perder contenido o mezclarlo con las nuevas marcas.

Cada espacio guarda sus pines, tableros, imágenes y preferencias en claves independientes de `localStorage`. El selector de marca cambia el calendario y la biblioteca completos; los respaldos y CSV llevan el nombre de la marca activa. El espacio histórico conserva las claves locales anteriores y no se migra ni se borra automáticamente.

Los datos siguen siendo locales al navegador actual: no se sincronizan entre dispositivos ni se guardan en MySQL. Antes de migrar entre navegadores u orígenes, abre **Exportar → Descargar respaldo completo** en el espacio que corresponda. El JSON versionado incluye pines, estados, fechas/horas, ajustes y bytes de imágenes. Importa ese respaldo dentro del espacio de marca correcto y elige combinar o reemplazar conscientemente. Los respaldos pueden contener material no publicado y deben guardarse en un lugar privado.

La exportación CSV general está disponible en todos los espacios. La exportación CSV para Metricool solo se habilita cuando el espacio tiene un destino Pinterest verificado. Las dos marcas comparten la única cuenta de Pinterest conectada a Metricool: `@thelauncherashop`. No hace falta crear otra cuenta ni pagar por una segunda conexión. Cada marca mantiene su propio calendario, biblioteca y tableros en PinPilot, pero sus pines se dirigen al mismo perfil de Pinterest al exportar. La única cuenta de Instagram conectada en Metricool es `@popandpeelstudio`; no se asigna Instagram a The Self Love Gym ni se simula una segunda conexión. PinPilot incluye una sección independiente de Instagram para Pop & Peel Studio: importa los registros editoriales futuros desde Notion (60 publicaciones del 2 al 31 de diciembre de 2026: 48 posts individuales, 5 carruseles y 7 Reels). Guarda el estado de revisión en una clave local separada; cada ficha enlaza al post de Notion, donde permanecen el caption y los archivos originales. Estos borradores no se mezclan con los pines ni se publican automáticamente. La consulta actual de Metricool devuelve el nombre de espacio `Pop & Peel Studio` y ambas redes indicadas; el nombre confirmado del único espacio de Metricool es Pop & Peel Studio y ese es el nombre que PinPilot incluirá en los CSV de ambas marcas.

Los CSV de Metricool incluyen solo pines programados con imagen HTTPS pública y tablero. Las imágenes locales en base64 no se suben ni se vuelven públicas: introduce una URL HTTPS directa para poder importarlas. El CSV general no contiene bytes de imágenes; usa el JSON para una copia completa. Ambos CSV escapan valores que podrían interpretarse como fórmulas en una hoja de cálculo.

## Servicios externos y límites

- **ChatGPT:** el editor prepara un prompt, intenta copiarlo y abre `https://chatgpt.com/`. La persona lo pega y devuelve manualmente la respuesta. Se necesita iniciar sesión en ChatGPT para usar su sitio; no se llama a la API de OpenAI, no se requiere API key y PinPilot no envía contenido automáticamente.
- **Pinterest / Metricool:** PinPilot no tiene OAuth ni publica directamente desde el navegador. El flujo real es exportar **Preparar CSV para Metricool**, abrir Planificación → Importar CSV en Metricool, revisar la vista previa y confirmar la importación. Metricool programa y publica el pin en la cuenta Pinterest conectada. El estado «publicado» dentro de PinPilot sigue siendo una marca manual; importar el CSV no actualiza automáticamente ese estado.
- **Manus:** el proyecto original contiene helpers de plantilla (OAuth, tRPC, LLM, MySQL y almacenamiento) en `server/_core/`. Las rutas de PinPilot no los usan para sus funciones actuales; el esquema `users` tampoco contiene datos de la aplicación. No configures esas claves ni `DATABASE_URL` para el flujo descrito arriba.
- Los activos de muestra se sirven desde el propio proyecto. El flujo de publicación utiliza la importación CSV de Metricool desde su interfaz web; PinPilot no almacena credenciales ni tokens de Metricool o Pinterest.

## Estructura del proyecto

- `client/`: interfaz React, estilos, páginas, imágenes y marca.
- `server/`: servidor Express y helpers del starter; `server/_core/index.ts` es el punto de entrada usado por los scripts actuales.
- `shared/`: tipos y utilidades compartidas.
- `drizzle/`: esquema y migraciones heredados del starter (tabla de usuarios, no pines).
- `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`: scripts y dependencias reproducibles.
- `Dockerfile`: construcción y ejecución del servidor con Node 22.
- `plan.md`, `TODO.md`, `ASSET_SOURCES.md`: alcance, estado y fuentes de activos de muestra.

## Desarrollo y control

- `pnpm dev`: Vite con el servidor Express.
- `pnpm dev:static`: Vite sin Express, útil para revisar la interfaz.
- `pnpm check`: comprobación TypeScript.
- `pnpm test`: pruebas automatizadas.
- `pnpm build` / `pnpm start`: construir / ejecutar el servidor de producción.

## GitHub: código fuente y publicación

El proyecto completo de **PinPilot — The Launch Era** se conserva en este repositorio:

- **Código editable:** rama `main`.
- **Sitio web compilado:** rama `gh-pages`, construida automáticamente por `.github/workflows/publish-github-pages.yml`.
- **URL de GitHub Pages:** https://thelaunchera.github.io/tle-pinterest-scheduler/
- **Zona horaria:** `America/New_York` (Florida; EST/EDT automático).

**Sitio publicado:** https://thelaunchera.github.io/tle-pinterest-scheduler/ . GitHub Pages usa la raíz de `main`. El workflow `.github/workflows/publish-github-pages.yml` compila la aplicación, valida los archivos y mantiene una copia en `gh-pages`; también sincroniza los archivos compilados (`index.html`, `assets/`, `api/`, `.nojekyll`) con la raíz de `main` sin borrar el código fuente. Así la versión visible en Pages recibe las actualizaciones. No requiere AppDeploy ni DNS personalizado.

> **Datos existentes:** la versión web guarda los pines, borradores y ajustes en el navegador local. Cambiar de dirección no los migra automáticamente. Exporta un respaldo JSON desde la instalación anterior e impórtalo en la web de GitHub cuando esté activa. Programar horarios en PinPilot no publica automáticamente en Pinterest.
