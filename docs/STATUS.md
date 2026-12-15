# Estado actual

15/12/2026 · Base documental 1.0.0 · [T-002.2](ROADMAP.md) implementada en `t-002-2-calidad`, creada desde `main` en `63d4434`. La v0.1 continúa en desarrollo.

## Punto de control de T-002.2

La [PR #1](https://github.com/Munios/buildhub/pull/1) ya está fusionada. Las evidencias de la [publicación de T-002.1](https://github.com/Munios/buildhub/actions/runs/49644629930) están en la [PR #2](https://github.com/Munios/buildhub/pull/2), todavía abierta. Coordinar ambos cambios de documentación antes de fusionar.

- D-022 aprobada. Se ajustó TypeScript y se instalaron las [herramientas de desarrollo](STACK.md#t-0022-calidad-y-pruebas). En Windows, Vite bloqueó el binario de Rolldown. Tras detener el servidor, `npm.cmd ci --ignore-scripts --no-fund` instaló 180 paquetes y npm informó de 0 vulnerabilidades conocidas. Una resolución en carpeta limpia reprodujo el lockfile. Se reinició el servidor local.
- `npm.cmd run check` pasó con Node 26.15.0 y npm 11.21.3. Incluye ESLint, Prettier, Vitest, tipos y compilación. Se verificó el fallo deliberado de [la prueba del título](../src/app/App.test.tsx) al cambiar el encabezado a párrafo. Se restauró el componente y `npm.cmd test` volvió a pasar.
- El [workflow](../.github/workflows/deploy.yml) comprueba las solicitudes hacia `main` sin publicar. Consultar el resultado correspondiente a la última revisión con `gh pr checks t-002-2-calidad`. La rama de producción conserva el flujo anterior hasta la fusión autorizada.

## Evidencias previas

- El repositorio público [Munios/buildhub](https://github.com/Munios/buildhub) publica la [primera pantalla](https://munios.github.io/buildhub/) con [deploy.yml](../.github/workflows/deploy.yml). Aplicar [D-021](GITHUB.md) antes de enviar cambios.
- Se autorizó y ejecutó T-002.1 con los [ocho paquetes directos](STACK.md#t-0021-primera-pantalla). Nuevo proyecto mínimo junto a los documentos, sin generador. La vista contiene el símbolo de capas, el título, el eslogan y el estado «En desarrollo». El tema sigue al sistema. El SVG es una primera adaptación de la referencia. Faltan validación de marca a tamaños pequeños, fuentes locales y ajustes.
- [Instrucciones para arrancar y compilar](../README.md). [Aprendizaje y ejercicio](learning/KNOWLEDGE.md). El catálogo y la navegación no forman parte de T-002.1.

## Evidencias de T-002.1

1. Windows 11 x64, Node 26.15.0 LTS y npm 11.21.3. Se revisó el lockfile antes de instalar. `npm.cmd ci --ignore-scripts --no-fund` instaló 27 paquetes y npm informó de 0 vulnerabilidades conocidas. `npm.cmd ls --depth=0` confirmó los ocho paquetes. Con `npm.cmd ci --offline --ignore-scripts --no-audit --no-fund` en una copia limpia con caché local, el lockfile no cambió y la compilación reprodujo los cuatro SHA-256 de `dist/`.
2. Pasaron `npm.cmd run typecheck`, `npm.cmd run build -- --base=/`, `npm.cmd run build -- --base=/buildhub/` y `npm.cmd run build`. La compilación predeterminada coincide con la de subruta. Solo se generaron HTML, CSS, JS y el símbolo SVG.
3. En Chrome 158 sin interfaz, con perfil temporal y caché desactivada, se probaron el servidor de desarrollo y la previsualización de Vite en ambas bases. Se revisaron carga, recarga, encabezado, eslogan, imagen, recursos locales, consola y desbordamiento en 1440 × 900 y 320 × 568 oscuros, 390 × 844 y 844 × 390 claros. El estado se recortaba en horizontal. Tras ajustar los tamaños y márgenes, las pruebas pasaron sin errores de red ni de consola. Son tamaños emulados, no pruebas en dispositivos físicos.
4. `git check-ignore -v docs/learning/PROFILE.local.md debug.log node_modules/react/package.json dist/index.html` confirmó las exclusiones. Se corrigió el acceso local al perfil y al registro. Las peticiones directas a ambos devolvieron 403 y la raíz devolvió 200. Ver [SECURITY](SECURITY.md).

## Cómo retomar

Comprobar el estado de Git según [CONTINUITY](system/CONTINUITY.md). Revisar las solicitudes abiertas antes de fusionar y publicar con autorización. El siguiente paso es planificar T-002.3, diseño y personalización. R-038, R-044, R-045 y la [verificación completa de R-049](DEPLOYMENT.md) siguen pendientes.
