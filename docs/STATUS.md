# Estado actual

## 24/12/2026 · T-003.4 en revisión

Rama `t-003-4-interfaz` desde `main` en `7c139e5`. Implementadas las decisiones D-025 y D-026 sin paquetes nuevos. Los commits `55c17fb`, `4b16cda` y `eb1f7ad` separan filtros, interfaz y Nébula. El buscador rápido cubre las páginas actuales y los proyectos. El idioma sigue pendiente de T-002.4. Consultar [filtros y datos](DATA.md) y el [recordatorio de retirada](ROADMAP.md#recordatorio-para-el-primer-proyecto-real).

- En Windows con Node 26.15.0 y npm 11.21.3 pasó `npm.cmd run check` con 14 pruebas. En Chrome local se comprobaron compilaciones en la raíz y bajo `/buildhub/` a 1440 × 900, 1024 × 768, 844 × 390, 390 × 844 y 320 × 568. Se verificaron posición del panel, inclusión, exclusión, cierre exterior, apertura de búsqueda, ajuste del ancho y plegado en escritorio.
- En `#/proyectos/nebula` se comprobó la carga en cinco tamaños. Se probó movimiento por teclado y escudo en escritorio, arrastre táctil emulado en móvil y pausa al abrir la ficha. Faltan pruebas en dispositivos físicos y la verificación pública tras autorizar la fusión y publicación. Para volver a la versión anterior usar como referencia `7c139e5`.

## Publicación anterior

24/12/2026 · La [PR #5](https://github.com/Munios/buildhub/pull/5) integró el launcher en main. El [despliegue de 2a53705](https://github.com/Munios/buildhub/actions/runs/51582431293) publicó [Proyectos](https://munios.github.io/buildhub/#/proyectos).

## Punto de control del launcher

- D-024 aplicada. Inicio y Proyectos enlazan con `#/proyectos` y `#/proyectos/:id`. Una tarjeta abre la demo y Ficha muestra sus detalles sin desmontarla. En móvil se alternan lista y visor. Los filtros y el orden son temporales. Los favoritos usan `buildhub:favorites:v1`.
- El catálogo editorial está vacío. Mantener los ejemplos hasta incorporar el primer proyecto real. Validación provisional en TypeScript a falta de autorización para Zod. Ver [alta y permisos](INTEGRATION.md).
- Windows, Node 26.15.0 y npm 11.21.3. Pasó `npm.cmd run check` con 11 pruebas, formato, ESLint, tipos y compilación. En Chrome local con perfil temporal, compilaciones para `/` y `/buildhub/`, se probaron 1440 × 900, 1024 × 768, 844 × 390, 390 × 844 y 320 × 568. Se comprobó el acceso desde Inicio, selección, filtros desplegables, recarga de ruta, historial, apertura y cierre de ficha, plegado y pantalla completa en escritorio y cambio de vista en móvil. En Aurora se cambió el degradado y se verificó que persistía tras consultar la ficha.

- En Chrome con perfil temporal sin caché se verificó la web pública en 1440 × 900 y 390 × 844 emulados. Se probaron Inicio, el catálogo, las demos, la ficha, recarga e historial. En escritorio se comprobó también que cambiar colores en Aurora y consultar su ficha conserva el degradado. Quedan las integraciones reales, sus permisos y las pruebas en dispositivos físicos.

## Publicación de T-002.2 y T-002.3

- La [PR #4](https://github.com/Munios/buildhub/pull/4) integró el diseño `079af27` y la [PR #3](https://github.com/Munios/buildhub/pull/3) de calidad en `main`. El [flujo de publicación](https://github.com/Munios/buildhub/actions/runs/49766474984) completó la compilación y el despliegue de `256e0f7`.
- Chrome con perfil temporal sin sesión comprobó el enlace directo a [Ajustes](https://munios.github.io/buildhub/#/ajustes), Inicio, recarga, historial, ruta desconocida, teclado, cambio de tema del sistema y carga de fuentes. Pasaron los cinco tamaños emulados de T-002.3 sin errores de red ni consola. Los siete archivos respondieron con HTTP 200. JavaScript, CSS, fuentes y licencias coincidieron byte por byte con la compilación local. El SVG y el HTML de la raíz difieren en los retornos de carro.

## Punto de control de T-002.3

- Inicio provisional con ilustración de capas, recursos e historial seleccionado del repositorio. Ajustes ofrece tema de sistema, claro y oscuro, tres acentos, dos densidades y restauración en memoria. La marca conserva el violeta. Barra plegable en escritorio y diálogo de navegación móvil.
- Se autorizaron los cuatro [paquetes de diseño y navegación](STACK.md#t-0023-diseño-y-navegación). Se revisaron origen, integridad, licencias y lockfile antes de instalar con `npm.cmd install --ignore-scripts --no-fund`. npm añadió seis paquetes contando dos indirectos e informó de cero vulnerabilidades conocidas.
- En Windows, `npm.cmd run check` pasó con tres pruebas, análisis estático, formato, tipos y compilación. Vite generó dos fuentes WOFF2 locales. En la previsualización de producción bajo `/buildhub/`, Chrome con perfil temporal comprobó carga de ambas fuentes, recarga de `#/ajustes`, historial, recuperación de ruta desconocida, tema del sistema, Tab y flecha derecha. Se probó Escape en móvil y el plegado en escritorio.
- Se corrigieron el desplazamiento inicial que ocultaba la cabecera y el contraste de Personalizar. Las pruebas finales comprobaron desplazamiento inicial cero, contraste del botón de al menos 4,5 a 1 en ambos temas con acento predeterminado y ausencia de desbordamiento horizontal y errores de consola o red en 320 × 568, 390 × 844, 844 × 390, 1024 × 768 y 1366 × 900. Son emulaciones locales. Quedan la revisión en dispositivos físicos y la auditoría completa de accesibilidad.

## Punto de control de T-002.2

- D-022 aprobada. Se ajustó TypeScript y se instalaron las [herramientas de desarrollo](STACK.md#t-0022-calidad-y-pruebas). En Windows, Vite bloqueó el binario de Rolldown. Tras detener el servidor, `npm.cmd ci --ignore-scripts --no-fund` instaló 180 paquetes y npm informó de 0 vulnerabilidades conocidas. Una resolución en carpeta limpia reprodujo el lockfile. Se reinició el servidor local.
- `npm.cmd run check` pasó con Node 26.15.0 y npm 11.21.3. Incluye ESLint, Prettier, Vitest, tipos y compilación. Se verificó el fallo deliberado de [la prueba del título](../src/app/App.test.tsx) al cambiar el encabezado a párrafo. Se restauró el componente y `npm.cmd test` volvió a pasar.

## Evidencias previas

- La [solicitud #1](https://github.com/Munios/buildhub/pull/1) integró `t-002-fundamentos` en `main` con el commit `63d4434`. La rama de trabajo se conservó. Aplicar [D-021](GITHUB.md) antes de enviar cambios.
- [Deploy BuildHub #49644629930](https://github.com/Munios/buildhub/actions/runs/49644629930) terminó correctamente el 15/12/2026 a las 20:52 UTC. `gh run view 49644629930` confirmó el éxito de `build` y `deploy` para ese commit.
- Se autorizó y ejecutó T-002.1 con los [ocho paquetes directos](STACK.md#t-0021-primera-pantalla). Nuevo proyecto mínimo junto a los documentos, sin generador. La vista contiene el símbolo de capas, el título, el eslogan y el estado «En desarrollo». El tema sigue al sistema. El SVG es una primera adaptación de la referencia. Faltan validación de marca a tamaños pequeños, fuentes locales y ajustes.
- [Instrucciones para arrancar y compilar](../README.md). [Aprendizaje y ejercicio](learning/KNOWLEDGE.md). El catálogo y la navegación no forman parte de T-002.1.

## Evidencias de T-002.1

1. Windows 11 x64, Node 26.15.0 LTS y npm 11.21.3. Se revisó el lockfile antes de instalar. `npm.cmd ci --ignore-scripts --no-fund` instaló 27 paquetes y npm informó de 0 vulnerabilidades conocidas. `npm.cmd ls --depth=0` confirmó los ocho paquetes. Con `npm.cmd ci --offline --ignore-scripts --no-audit --no-fund` en una copia limpia con caché local, el lockfile no cambió y la compilación reprodujo los cuatro SHA-256 de `dist/`.
2. Pasaron `npm.cmd run typecheck`, `npm.cmd run build -- --base=/`, `npm.cmd run build -- --base=/buildhub/` y `npm.cmd run build`. La compilación predeterminada coincide con la de subruta. Solo se generaron HTML, CSS, JS y el símbolo SVG.
3. En Chrome 158 sin interfaz, con perfil temporal y caché desactivada, se probaron el servidor de desarrollo y la previsualización de Vite en ambas bases. Se revisaron carga, recarga, encabezado, eslogan, imagen, recursos locales, consola y desbordamiento en 1440 × 900 y 320 × 568 oscuros, 390 × 844 y 844 × 390 claros. El estado se recortaba en horizontal. Tras ajustar los tamaños y márgenes, las pruebas pasaron sin errores de red ni de consola. Son tamaños emulados, no pruebas en dispositivos físicos.
4. `git check-ignore -v docs/learning/PROFILE.local.md debug.log node_modules/react/package.json dist/index.html` confirmó las exclusiones. Se corrigió el acceso local al perfil y al registro. Las peticiones directas a ambos devolvieron 403 y la raíz devolvió 200. Ver [SECURITY](SECURITY.md).

5. En la URL pública, HTML, CSS, JavaScript y SVG devolvieron HTTP 200 y coincidieron byte por byte con la compilación local. Se repitieron en Chrome los cuatro tamaños y temas del punto 3, con carga y recarga sin caché. El nombre, eslogan y símbolo se mostraron sin recortes, solapamientos ni errores de consola o red. Esta prueba solo cubre la pantalla de T-002.1.

## Cómo retomar

Seguir [CONTINUITY](system/CONTINUITY.md) y partir de main actualizada. Revisar las propuestas de interfaz en [ROADMAP](ROADMAP.md). Quedan T-002.4 a T-002.6 y la [verificación completa de R-049](DEPLOYMENT.md).
