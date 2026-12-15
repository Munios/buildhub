# Estado actual

15/12/2026 · Base documental 1.0.0 · T-002.1 implementada y verificada en local en la rama `t-002-fundamentos`. [T-002.2](ROADMAP.md) pendiente de análisis y autorización. La v0.1 continúa en desarrollo.

## Punto de control

- Repositorio público [Munios/buildhub](https://github.com/Munios/buildhub), [revisión en borrador #1](https://github.com/Munios/buildhub/pull/1). Base `main` en `ca25941`, planificación en `beb988c` e implementación en `0bb3279`. Aplicar [D-021](GITHUB.md) antes de enviar cambios.
- Pages ya usa GitHub Actions. Se revisó [deploy.yml](../.github/workflows/deploy.yml) en la rama de trabajo. Pasaron el análisis sintáctico YAML, la comprobación de los cuatro identificadores de acciones en GitHub y `npm.cmd run build` con las rutas de `/buildhub/`. Quedan pendientes la fusión autorizada, la ejecución en GitHub y la [verificación de la web](DEPLOYMENT.md).
- Se autorizó y ejecutó T-002.1 con los [ocho paquetes directos](STACK.md#t-0021-primera-pantalla). Nuevo proyecto mínimo junto a los documentos, sin generador. La vista contiene el símbolo de capas, el título, el eslogan y el estado «En desarrollo». El tema sigue al sistema. El SVG es una primera adaptación de la referencia. Faltan validación de marca a tamaños pequeños, fuentes locales y ajustes.
- [Instrucciones para arrancar y compilar](../README.md). [Aprendizaje y ejercicio](learning/KNOWLEDGE.md). El catálogo y la navegación no forman parte de T-002.1.

## Evidencias de T-002.1

1. Windows 11 x64, Node 26.15.0 LTS y npm 11.21.3. Se revisó el lockfile antes de instalar. `npm.cmd ci --ignore-scripts --no-fund` instaló 27 paquetes y npm informó de 0 vulnerabilidades conocidas. `npm.cmd ls --depth=0` confirmó los ocho paquetes. Con `npm.cmd ci --offline --ignore-scripts --no-audit --no-fund` en una copia limpia con caché local, el lockfile no cambió y la compilación reprodujo los cuatro SHA-256 de `dist/`.
2. Pasaron `npm.cmd run typecheck`, `npm.cmd run build -- --base=/`, `npm.cmd run build -- --base=/buildhub/` y `npm.cmd run build`. La compilación predeterminada coincide con la de subruta. Solo se generaron HTML, CSS, JS y el símbolo SVG.
3. En Chrome 158 sin interfaz, con perfil temporal y caché desactivada, se probaron el servidor de desarrollo y la previsualización de Vite en ambas bases. Se revisaron carga, recarga, encabezado, eslogan, imagen, recursos locales, consola y desbordamiento en 1440 × 900 y 320 × 568 oscuros, 390 × 844 y 844 × 390 claros. El estado se recortaba en horizontal. Tras ajustar los tamaños y márgenes, las pruebas pasaron sin errores de red ni de consola. Son tamaños emulados, no pruebas en dispositivos físicos.
4. `git check-ignore -v docs/learning/PROFILE.local.md debug.log node_modules/react/package.json dist/index.html` confirmó las exclusiones. Se corrigió el acceso local al perfil y al registro. Las peticiones directas a ambos devolvieron 403 y la raíz devolvió 200. Ver [SECURITY](SECURITY.md).

## Cómo retomar

Comprobar `git status --short --branch`, historial y diferencias según [CONTINUITY](system/CONTINUITY.md) y consultar `gh pr view 1`. Proponer las dependencias de T-002.2 para análisis estático, formato y pruebas de componente. Su instalación requiere autorización. Todavía no hay suite de pruebas, auditoría de accesibilidad ni [prueba real en GitHub Pages](DEPLOYMENT.md). R-038, R-044, R-045 y el cierre de R-049 siguen pendientes.
