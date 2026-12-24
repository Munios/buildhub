# Aprendizaje
La implementación comenzó en T-002.1. Consultar el perfil local si está disponible. Las comprobaciones del asistente no acreditan por sí solas competencias del propietario.
Ruta: Git/ramas/diff/reversión (T-001); cliente-servidor, npm, build, TypeScript y arquitectura (0.1); estado, rutas, iframe y DevTools (0.2); datos comunes y PDF (0.3); Markdown seguro (0.4); búsqueda y ciclo de vida (0.5); HTTP, API, CI y despliegue (0.6). Seguridad, accesibilidad y pruebas desde inicio.
Al finalizar tarea registrar fecha, ID, concepto, explicación breve, archivos reales, cómo comprobar, errores y evidencia de comprensión. Niveles: 0 desconocido, 1 familiarizado, 2 comprendido, 3 aplicado/verificado con IA, 4 autónomo. No subir nivel por una explicación. Evitar repetir fundamentos dominados. El propietario puede delegar escritura, no criterio ni responsabilidad.

## 15/12/2026 · T-001 · Preparación

- En la primera revisión la carpeta aún carecía de repositorio. `git init` crea el repositorio local. Un commit guarda una revisión de los cambios preparados y un push la envía a un remoto. Son pasos independientes.
- Se comprobó que `.gitignore` excluye el perfil local con [los comandos de STATUS](../STATUS.md). Este documento de aprendizaje sí se puede versionar porque no coincide con `*.local.md`. Un archivo ignorado sigue en el disco y podría incluirse al comprimir la carpeta.
- `origin` identifica el destino de [GitHub](../GITHUB.md). Antes del primer envío, `git ls-remote origin` terminó sin referencias porque el repositorio estaba vacío. Tras un envío, comparar los identificadores de `main` local y remota permite comprobar si apuntan al mismo commit. Una solicitud de revisión o *pull request* propone integrar los cambios.
- La versión instalada de Node satisface los requisitos declarados de Vite. La revisión de [STACK](../STACK.md) muestra por qué también hay que comprobar los parches de seguridad. Sin demostración práctica del propietario ni cambio de nivel.

## 15/12/2026 · T-002 · Planificación

- Se creó `t-002-fundamentos` desde el primer commit de `main`. Para ver los cambios de esta rama antes de fusionar, usar `git diff main...HEAD -- docs` después del commit. Las modificaciones sin guardar en un commit se revisan aparte con `git diff` y `git diff --staged`.

## 15/12/2026 · T-002.1 · De React al navegador

- En desarrollo, [index.html](../../index.html) carga [main.tsx](../../src/main.tsx), que monta [App.tsx](../../src/app/App.tsx) dentro de `#root`. La compilación empaqueta el código del navegador. Se comprobó que la vista compilada pide HTML, JavaScript, CSS y el símbolo SVG local.
- En [App.tsx](../../src/app/App.tsx), `import.meta.env.BASE_URL` permite que la imagen se cargue tanto desde `/buildhub.svg` como desde `/buildhub/buildhub.svg`. Para practicar, abrir la pestaña Red del navegador, recargar la previsualización y localizar la petición del símbolo. Compararla con la del servidor de desarrollo.
- La regla de `.gitignore` impedía versionar el perfil privado. La primera prueba HTTP local mostró que Vite sí lo servía. Se verificó el bloqueo tras ajustar [la configuración](../../vite.config.ts). Sin cambio de nivel.

## 15/12/2026 · T-002.1 · Primera publicación

La [fusión #1](https://github.com/Munios/buildhub/pull/1) actualizó `main` y activó el [workflow](../../.github/workflows/deploy.yml). El trabajo `build` generó y guardó `dist/` como artefacto. El trabajo `deploy` esperó a que terminara correctamente y publicó ese artefacto. Para comprobar qué versión se publicó, comparar el commit de la [ejecución](https://github.com/Munios/buildhub/actions/runs/49644629930) con el de la fusión. Ambos apuntan a `63d4434`.

## 15/12/2026 · T-002.2 · Probar el significado del encabezado

[App.test.tsx](../../src/app/App.test.tsx) busca un encabezado de nivel 1 con el nombre accesible de BuildHub. Testing Library puede separar las dos partes del nombre al leer el `span` de color. La prueba admite ese espacio y comprueba también el texto visible exacto. Al sustituir temporalmente `h1` por `p`, el texto seguía presente pero la búsqueda falló. Tras restaurarlo, `npm.cmd test` volvió a pasar. La simulación en jsdom no comprueba el diseño visual. Sin cambio de nivel del propietario.

## 16/12/2026 · T-002.3 · Navegar en GitHub Pages

En `/buildhub/#/ajustes`, el navegador solo solicita `/buildhub/` al servidor. React lee el fragmento que empieza por `#` para elegir la vista. Para comprobarlo, abrir Red en las herramientas de desarrollo, filtrar por documentos, pasar de Inicio a Ajustes y recargar. Solo la recarga solicita otro documento. El fragmento sigue en la URL y el estado temporal de React se reinicia. La persistencia se aborda en T-002.5.

## 24/12/2026 · T-003 · La ficha y el visor

[Launcher.tsx](../../src/features/launcher/Launcher.tsx) identifica la demo con el ID del proyecto y un contador de recargas. React conserva el mismo iframe cuando la clave se mantiene. Cambiar de proyecto o confirmar la recarga crea otro marco. El diálogo de la ficha se abre junto al visor.

Para comprobarlo, abrir Aurora, cambiar el degradado y consultar Ficha. Al cerrarla se mantienen los colores. Cancelar la recarga también los conserva y confirmarla devuelve los valores iniciales. [Pruebas del launcher](../../src/features/launcher/Launcher.test.tsx).

## 24/12/2026 · T-003.4 · Filtrar sin alterar los datos

El componente [FilterMenu](../../src/features/launcher/FilterMenu.tsx) combina las tecnologías de los proyectos con nombres de prueba mediante un conjunto que elimina duplicados. [filterProjects](../../src/features/launcher/filters.ts) evalúa las reglas contra las tecnologías reales. Para practicar, incluir HTML, CSS y JavaScript en modo Todas y excluir Canvas. Nébula desaparece de la lista. Incluir Rust dejará la lista vacía mientras ningún ejemplo lo use. El visor conserva la aplicación seleccionada durante el filtrado.
