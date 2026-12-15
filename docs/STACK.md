# Stack aprobado
El entorno local se revisó en T-001. Aún no hay paquetes instalados en BuildHub. Antes de incorporar cada dependencia, comprobar versiones, compatibilidad, licencias y coste. Registrar lo elegido en `package.json` y la resolución exacta en `package-lock.json`.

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

## T-001 · Entorno comprobado el 15/12/2026

Windows 11 25H2 x64 (compilación 26200), Windows PowerShell 5.1.26100.10248. Las versiones son una observación de este equipo. Las recomendaciones de actualización requieren autorización y pueden afectar a otros proyectos.

| Herramienta local | Evidencia y licencia | Evaluación |
|---|---|---|
| Git for Windows 2.55.0.windows.3 | `git --version` · [Git GPL-2.0](https://git-scm.com/about) | Admite [elegir la rama inicial](https://git-scm.com/docs/git-init). Hay [correcciones de seguridad posteriores](https://github.com/git-for-windows/build-extra/blob/main/ReleaseNotes.md). Se recomienda revisar [2.56.1.windows.2](https://github.com/git-for-windows/git/releases/tag/v2.56.1.windows.2) o la versión mantenida al actualizar. |
| Node.js 24.19.0 x64 | `node.exe -p "process.version + ' ' + process.platform + ' ' + process.arch"` · [MIT y avisos de terceros](https://github.com/nodejs/node/blob/v24.19.0/LICENSE) | [Rama 24 LTS](https://nodejs.org/en/about/previous-releases). Cumple los mínimos de npm y Vite. Se recomienda aplicar el [parche de seguridad 24.24.0](https://nodejs.org/en/blog/release/v24.24.0) o posterior de la misma rama antes de instalar paquetes. |
| npm 11.17.0 | `npm --version` y `npm.cmd --version` · [Artistic-2.0 y requisitos](https://github.com/npm/cli/blob/v11.17.0/package.json) | Declara Node `^20.17.0 || >=22.9.0`. Volver a comprobar npm si se actualiza Node. |
| VS Code 1.151.0 x64 | `code.cmd --version` y versión de `Code.exe` · [versión](https://code.visualstudio.com/updates/v1_151) y [licencia de Microsoft](https://code.visualstudio.com/license) | Versión confirmada pese a un aviso de Crashpad. Interfaz y extensiones sin probar. |

### Candidatos para T-002

Consulta del 15/12/2026, sin fijar versiones ni probar la instalación. Las licencias de las herramientas son independientes de la licencia pendiente del proyecto.

- [React](https://registry.npmjs.org/react/19.3.1) y [React DOM](https://github.com/react/react/blob/v19.3.1/packages/react-dom/package.json) 19.3.1 (MIT) para componentes y su representación en el navegador.
- [TypeScript](https://registry.npmjs.org/typescript/7.0.2) 7.0.2 (Apache-2.0) para comprobar tipos. Prever una comprobación explícita de tipos además del empaquetado.
- [Vite](https://registry.npmjs.org/vite/8.4.4) 8.4.4 y [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/package.json) 6.3.1 (MIT) para desarrollo y compilación estática. Ambos admiten Node `^20.19.0 || >=22.12.0`. El complemento admite Vite 8.

La [plantilla oficial React con TypeScript](https://github.com/vitejs/vite/blob/main/packages/create-vite/template-react-ts/package.json) consultada usa Oxlint. En T-002 se preparará un manifiesto mínimo revisado para preservar la documentación (D-020) y respetar el plan de ESLint y Prettier. Revisar entonces tipos, herramientas de prueba, análisis estático y demás paquetes necesarios según D-014. No se ha comprobado el árbol completo de dependencias.
