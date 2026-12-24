# Estado actual

24/12/2026 · T-003.1 a T-003.3 en revisión en `t-003-launcher`, desde `main` en `256e0f7`. La [publicación de T-002.3](https://github.com/Munios/buildhub/actions/runs/49766474984) sigue siendo la referencia en producción. Conservar las evidencias de la [PR documental #2](https://github.com/Munios/buildhub/pull/2) al integrar los documentos.

## Punto de control del launcher

- D-024 aplicada. Inicio y Proyectos enlazan con `#/proyectos` y `#/proyectos/:id`. Una tarjeta abre la demo y Ficha muestra sus detalles sin desmontarla. En móvil se alternan lista y visor. Los filtros y el orden son temporales. Los favoritos usan `buildhub:favorites:v1`.
- El catálogo editorial está vacío. Mantener los tres ejemplos hasta incorporar el primer proyecto real. Seguir el [recordatorio de retirada](ROADMAP.md#recordatorio-para-el-primer-proyecto-real) en esa misma tarea. Las propuestas de interfaz quedan para después de probar la publicación. No se han añadido paquetes. Validación provisional en TypeScript a falta de autorización para Zod. Ver [alta y permisos](INTEGRATION.md).
- Windows, Node 26.15.0 y npm 11.21.3. Pasó `npm.cmd run check` con 11 pruebas, formato, ESLint, tipos y compilación. En Chrome local con perfil temporal, compilaciones para `/` y `/buildhub/`, se probaron 1440 × 900, 1024 × 768, 844 × 390, 390 × 844 y 320 × 568. Se comprobó el acceso desde Inicio, selección, filtros desplegables, recarga de ruta, historial, apertura y cierre de ficha, plegado y pantalla completa en escritorio y cambio de vista en móvil. En Aurora se cambió el degradado y se verificó que persistía tras consultar la ficha.
- Faltan URLs de aplicaciones reales, validación de sus permisos y comportamiento ante bloqueos, prueba en dispositivos físicos y verificación pública del launcher. Sin autorización de fusión o publicación del launcher.

## Punto de control de T-002.3

- Inicio provisional con ilustración de capas, recursos e historial seleccionado del repositorio. Ajustes ofrece tema de sistema, claro y oscuro, tres acentos, dos densidades y restauración en memoria. La marca conserva el violeta. Barra plegable en escritorio y diálogo de navegación móvil.
- Se autorizaron los cuatro [paquetes de diseño y navegación](STACK.md#t-0023-diseño-y-navegación). Se revisaron origen, integridad, licencias y lockfile antes de instalar con `npm.cmd install --ignore-scripts --no-fund`. npm añadió seis paquetes contando dos indirectos e informó de cero vulnerabilidades conocidas.
- En Windows, `npm.cmd run check` pasó con tres pruebas, análisis estático, formato, tipos y compilación. Vite generó dos fuentes WOFF2 locales. En la previsualización de producción bajo `/buildhub/`, Chrome con perfil temporal comprobó carga de ambas fuentes, recarga de `#/ajustes`, historial, recuperación de ruta desconocida, tema del sistema, Tab y flecha derecha. Se probó Escape en móvil y el plegado en escritorio.
- Se corrigieron el desplazamiento inicial que ocultaba la cabecera y el contraste de Personalizar. Las pruebas finales comprobaron desplazamiento inicial cero, contraste del botón de al menos 4,5 a 1 en ambos temas con acento predeterminado y ausencia de desbordamiento horizontal y errores de consola o red en 320 × 568, 390 × 844, 844 × 390, 1024 × 768 y 1366 × 900. Son emulaciones locales. Quedan la revisión en dispositivos físicos, la auditoría completa de accesibilidad y la verificación pública tras autorizar el despliegue.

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

Seguir [CONTINUITY](system/CONTINUITY.md), revisar las ramas abiertas y probar el launcher según [INTEGRATION](INTEGRATION.md). La base estable para volver a la versión publicada es `256e0f7`. Faltan T-002.4 a T-002.6 y la [verificación completa de R-049](DEPLOYMENT.md).
