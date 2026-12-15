# Stack aprobado
Entorno revisado al planificar T-002. Aún no hay paquetes instalados en BuildHub. Antes de incorporar cada dependencia, comprobar versiones, compatibilidad, licencias y coste. Registrar lo elegido en `package.json` y la resolución exacta en `package-lock.json`.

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

Propuesta pendiente de aprobación. Se consultaron las ocho versiones exactas en el registro oficial de npm el 15/12/2026. No se detectaron conflictos entre los requisitos directos obligatorios declarados. Quedan por verificar las dependencias transitivas, los scripts de instalación y la compilación real. La licencia de BuildHub sigue pendiente.

| Uso | Paquetes propuestos | Licencia | Motivo |
|---|---|---|---|
| Navegador | [react](https://registry.npmjs.org/react/19.3.1) y [react-dom](https://registry.npmjs.org/react-dom/19.3.1) 19.3.1 | MIT | Definir la pantalla y montarla en el HTML. |
| Desarrollo | [typescript 7.0.2](https://registry.npmjs.org/typescript/7.0.2) | Apache-2.0 | Comprobar tipos antes de generar la web. [Vite transforma TypeScript](https://vite.dev/guide/features.html#typescript) sin verificar los tipos. |
| Desarrollo | [vite 8.4.4](https://registry.npmjs.org/vite/8.4.4) y [@vitejs/plugin-react 6.3.1](https://registry.npmjs.org/@vitejs%2Fplugin-react/6.3.1) | MIT | Servir en local, actualizar componentes durante la edición y generar archivos estáticos. Admiten Node `^20.19.0 || >=22.12.0`. |
| Desarrollo | [@types/react 19.3.3](https://registry.npmjs.org/@types%2Freact/19.3.3), [@types/react-dom 19.3.0](https://registry.npmjs.org/@types%2Freact-dom/19.3.0) y [@types/node 26.6.12](https://registry.npmjs.org/@types%2Fnode/26.6.12) | MIT | Tipar la interfaz y, por separado, la configuración de Vite ejecutada en Node. |

### Archivos y comprobaciones propuestas

Crear únicamente los archivos necesarios junto a la documentación existente (D-020). La [plantilla de referencia](https://github.com/vitejs/vite/blob/main/packages/create-vite/template-react-ts/package.json) incorpora Oxlint. Se conservará la elección de ESLint y Prettier para T-002.2.

- `package.json` privado con versiones exactas y scripts, `package-lock.json` generado por npm, `vite.config.ts` y configuración estricta de TypeScript con ámbitos separados para navegador y Node.
- `index.html` carga `src/main.tsx`, que monta `src/app/App.tsx`. La vista usa una hoja de estilos local. Vite genera `dist/`, excluido de Git. No crear carpetas vacías ni un servidor de producción.

Comandos previstos para PowerShell una vez aprobado y creado el manifiesto. Aún no se han ejecutado. Revisar el lockfile entre la resolución y la instalación. En una copia limpia, [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) debe reproducir el árbol sin modificar el lockfile.

```powershell
npm.cmd install --package-lock-only --ignore-scripts
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build -- --base=/
npm.cmd run preview -- --base=/
```

El script `typecheck` debe ejecutar el comprobador de TypeScript. El script `build` debe comprobar tipos antes de invocar Vite. Revisar la primera vista, detener la previsualización y repetir bajo la subruta prevista para el repositorio.

```powershell
npm.cmd run build -- --base=/buildhub/
npm.cmd run preview -- --base=/buildhub/
```

Comprobar el encabezado, el eslogan y la recarga en ambas bases. Revisar consola y solicitudes de CSS y JavaScript en el navegador. Confirmar que `dist/` solo contiene recursos públicos previstos. La previsualización local deja pendiente la [prueba real en Pages](DEPLOYMENT.md).
