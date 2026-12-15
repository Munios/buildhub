# Despliegue
BuildHub debe funcionar íntegramente en GitHub Pages a 0 € (D-019, R-049). Node se usa en desarrollo y compilación. Con [GitHub Free](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) el repositorio de Pages debe ser público. Confirmar visibilidad, [límites](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), licencias y permisos antes de publicar. La [conexión con GitHub](GITHUB.md) no autoriza el despliegue.

## Comprobaciones de aceptación

1. Desde T-002, compilar y servir el resultado estático en la raíz y bajo una subruta. Para un sitio de proyecto, [Vite](https://vite.dev/guide/static-deploy.html#github-pages) necesita la base `/<repositorio>/` con el nombre real. Probar scripts, estilos, imágenes, fuentes, traducciones, datos y PDF bajo esa base. Documentar los comandos una vez verificados.
2. Probar navegación, enlace directo en una ventana nueva, recarga, atrás y adelante. Con [HashRouter](https://reactrouter.com/api/declarative-routers/HashRouter), en el ejemplo `/buildhub/#/proyectos` Pages recibe `/buildhub/` y el navegador resuelve la vista. Comprobar también la ruta desconocida.
3. En T-007, separar validación y despliegue. GitHub Actions debe instalar de forma reproducible, comprobar tipos, ejecutar pruebas y compilar. Con autorización, seleccionar **Settings → Pages → GitHub Actions** y publicar solo `dist/` con permisos mínimos. Revisar el contenido del artefacto antes de publicarlo.
4. Antes de cerrar T-009, repetir las comprobaciones en la URL real sin iniciar sesión, en móvil y escritorio. Verificar todos los requisitos de lanzamiento aplicables, incluidas preferencias, ES/EN, búsqueda, fichas, CV, visor y apertura externa si una demo impide la integración. Revisar errores de consola y recursos fallidos. Registrar URL, commit, fecha, resultados por recorrido y fallos pendientes. Una compilación local por sí sola no acredita la compatibilidad completa.

## Automatización y recuperación

GitHub API: workflow programado/manual y al desplegar si conviene; consultar datos públicos, cachear, respetar rate limits, evitar tokens en frontend. Ante error conservar snapshot; workflows programados pueden desactivarse por inactividad, por eso permitir ejecución manual. Comprobador de enlaces usa timeout/reintentos limitados y reporta errores sin borrar entradas; no pedir URLs privadas ni seguir destinos peligrosos. Revisar cuotas y posibles costes antes de habilitar. Rollback: redeploy de commit estable autorizado; no force push.
