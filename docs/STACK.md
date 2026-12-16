# Stack aprobado
Entorno revisado en T-002.3. Antes de incorporar cada dependencia, comprobar versiones, compatibilidad, licencias y coste. Registrar lo elegido en `package.json` y la resolución exacta en `package-lock.json`.

## Plan por fases

| Herramienta | Uso | Fase |
|---|---|---|
| React, TypeScript, Vite | SPA, tipado, build | 0.1 |
| Tailwind CSS | estilos, tokens, responsive | 0.1 |
| shadcn/ui | código de componentes selectivos, no instalar catálogo completo | según necesidad |
| Lucide React, Inter, JetBrains Mono | iconos y fuentes locales con licencias | 0.1 |
| React Router | HashRouter inicialmente | 0.1 |
| i18next + react-i18next | traducciones | 0.1 |
| Zod | validación de catálogo y datos | 0.2 |
| react-markdown | contenido seguro Markdown | 0.4 |
| @react-pdf/renderer | CV PDF desde datos comunes | 0.3 |
| Vitest, Testing Library | pruebas unitarias/componentes | 0.1 |
| Playwright | pruebas E2E | 0.2 |
| ESLint, Prettier | revisión estática y formato | 0.1 |
| Git, GitHub, npm | versiones y dependencias | 0.1 |
| GitHub Actions, GitHub Pages | automatización y publicación | primer despliegue |
| JSON, Markdown, localStorage, iframe, GitHub REST API | formatos y APIs | según requisito |

Referencias para verificar: https://react.dev/ ; https://vite.dev/ ; https://www.typescriptlang.org/ ; https://tailwindcss.com/ ; https://ui.shadcn.com/ ; https://reactrouter.com/ ; https://docs.github.com/ ; https://react-pdf.org/ . Consultar licencias de cada paquete y fuentes antes de redistribuir. No Laravel, Express, NestJS, Docker, Redis, MySQL, PostgreSQL, Supabase, GSAP ni gestor global de estado por defecto. Aplicaciones independientes libres de utilizar otras tecnologías.

## Entorno comprobado el 15/12/2026

Windows 11 25H2 x64 (compilación 26200), Windows PowerShell 5.1.26100.10248. En T-001 se observaron Git 2.55.0.windows.3, Node 24.19.0 y npm 11.17.0. Al iniciar T-002 se encontraron las versiones siguientes, sin instalar ni actualizar herramientas durante la planificación.

| Herramienta local | Evidencia y licencia | Evaluación |
|---|---|---|
| Git for Windows 2.56.1.windows.2 | `git --version` · [Git GPL-2.0](https://git-scm.com/about) | Coincide con la [versión revisada en T-001](https://github.com/git-for-windows/git/releases/tag/v2.56.1.windows.2). |
| Node.js 26.15.0 x64 | `node.exe -p "process.version + ' ' + process.release.lts + ' ' + process.platform + ' ' + process.arch"` · [MIT y avisos de terceros](https://github.com/nodejs/node/blob/v26.15.0/LICENSE) | [Lithium LTS](https://nodejs.org/en/blog/release/v26.15.0). Cumple los requisitos declarados de npm y Vite. |
| npm 11.21.3 | `npm.cmd --version` · [Artistic-2.0 y requisitos](https://github.com/npm/cli/blob/v11.21.3/package.json) | Declara Node `^20.17.0 || >=22.9.0`. |
| VS Code 1.151.0 x64 | `code.cmd --version` y versión de `Code.exe` · [versión](https://code.visualstudio.com/updates/v1_151) y [licencia de Microsoft](https://code.visualstudio.com/license) | Versión confirmada pese a un aviso de Crashpad. Interfaz y extensiones sin probar. |

## T-002.1 Primera pantalla

Las ocho versiones iniciales se instalaron y verificaron el 15/12/2026. TypeScript cambió en T-002.2. La licencia de BuildHub sigue pendiente.

| Uso | Paquetes instalados | Licencia | Motivo |
|---|---|---|---|
| Navegador | [react](https://registry.npmjs.org/react/19.3.1) y [react-dom](https://registry.npmjs.org/react-dom/19.3.1) 19.3.1 | MIT | Definir la pantalla y montarla en el HTML. |
| Desarrollo | [typescript 7.0.2](https://registry.npmjs.org/typescript/7.0.2) | Apache-2.0 | Comprobar tipos antes de generar la web. [Vite transforma TypeScript](https://vite.dev/guide/features.html#typescript) sin verificar los tipos. |
| Desarrollo | [vite 8.4.4](https://registry.npmjs.org/vite/8.4.4) y [@vitejs/plugin-react 6.3.1](https://registry.npmjs.org/@vitejs%2Fplugin-react/6.3.1) | MIT | Servir en local, actualizar componentes durante la edición y generar archivos estáticos. Admiten Node `^20.19.0 || >=22.12.0`. |
| Desarrollo | [@types/react 19.3.3](https://registry.npmjs.org/@types%2Freact/19.3.3), [@types/react-dom 19.3.0](https://registry.npmjs.org/@types%2Freact-dom/19.3.0) y [@types/node 26.6.12](https://registry.npmjs.org/@types%2Fnode/26.6.12) | MIT | Tipar la interfaz y, por separado, la configuración de Vite ejecutada en Node. |

### Configuración verificada

Se crearon el manifiesto privado y los archivos mínimos sin generar una plantilla sobre la documentación. La [plantilla de referencia](https://github.com/vitejs/vite/blob/main/packages/create-vite/template-react-ts/package.json) incorpora Oxlint. Se conserva la elección de ESLint y Prettier para T-002.2.

- [package.json](../package.json) fija las versiones directas. [package-lock.json](../package-lock.json) se generó con `npm.cmd install --package-lock-only --ignore-scripts --fetch-retries=0 --no-fund`. Sus 72 entradas de paquetes incluyen variantes opcionales de plataforma. Todas indicaban el registro oficial y un valor de integridad SHA-512. Las licencias declaradas incluyen MIT, Apache-2.0, MPL-2.0, ISC y BSD-3-Clause. El único script de instalación indicado corresponde a `fsevents`, opcional de macOS.
- [tsconfig.json](../tsconfig.json) y [tsconfig.node.json](../tsconfig.node.json) separan los tipos del navegador y los de Node. El script `build` ejecuta `typecheck` antes de compilar. [vite.config.ts](../vite.config.ts) usa `/` en desarrollo y `/buildhub/` para compilación y previsualización por defecto.
- [README](../README.md) contiene los comandos reproducibles. Ver [evidencias](STATUS.md) y [despliegue en GitHub Pages](DEPLOYMENT.md).

## T-002.2 Calidad y pruebas

Se instalaron las ocho herramientas siguientes como dependencias de desarrollo (MIT). Las dependencias del navegador siguen siendo React y React DOM. Se revisó el lockfile actualizado, que incluye 206 entradas de paquetes con variantes de plataforma, origen en el registro de npm e integridad SHA-512.

| Función | Versiones instaladas | Motivo |
|---|---|---|
| Análisis estático | ESLint 10.17.0, @eslint/js 10.0.1, typescript-eslint 8.76.0 | Aplicar reglas recomendadas a los archivos TypeScript y TSX. |
| Formato | Prettier 3.10.3 | Comprobar el código de la aplicación sin reformatear documentación ni archivos generados. |
| Ejecución de pruebas | Vitest 5.1.2 y jsdom 31.3.0 | Ejecutar las pruebas con Vite y disponer de un DOM simulado en Node. |
| Interfaz | @testing-library/react 16.3.3 y @testing-library/dom 10.4.2 | Renderizar React 19 y buscar elementos por rol y nombre accesible. |

[typescript-eslint](https://typescript-eslint.io/users/dependency-versions/) 8.76.0 declara compatibilidad con TypeScript `>=4.8.4 <6.1.0`. Se sustituyó 7.0.2 por [6.0.3](https://registry.npmjs.org/typescript/6.0.3) (Apache-2.0) según D-022 sin forzar la resolución de npm.

## T-002.3 Diseño y navegación

D-023 incorpora React Router 8.5.4 (MIT) para HashRouter y Lucide React 1.92.0 (ISC) para los iconos. React Router requiere Node 22.22.0 o posterior. Los paquetes variables de Fontsource para Inter 5.3.2 y JetBrains Mono 5.3.1 (OFL-1.1) aportan los archivos WOFF2 latinos. Vite los sirve junto con el sitio sin peticiones a un proveedor de fuentes. Esta vista usa CSS del proyecto. Tailwind sigue sin instalar.

Al actualizar paquetes de producción, revisar también los [avisos de licencia distribuidos](../public/licenses.txt).
