# Estado actual

15/12/2026 · Base documental 1.0.0 · T-002.1 verificada en local y en [GitHub Pages](https://munios.github.io/buildhub/). [T-002.2](ROADMAP.md) pendiente de análisis y autorización. La v0.1 continúa en desarrollo.

## Punto de control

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

Comprobar el estado de Git y las revisiones abiertas según [CONTINUITY](system/CONTINUITY.md). Partir de `main` actualizada para T-002.2 y proponer dependencias para análisis estático, formato y pruebas de componente. Su instalación requiere autorización. Siguen pendientes la suite de pruebas, la auditoría de accesibilidad, R-038, R-044, R-045 y la [verificación completa de R-049](DEPLOYMENT.md).
