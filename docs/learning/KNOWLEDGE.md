# Aprendizaje
Estado inicial: no se han realizado sesiones de implementación ni verificado competencias nuevas. Consultar perfil local si disponible.
Ruta: Git/ramas/diff/reversión (T-001); cliente-servidor, npm, build, TypeScript y arquitectura (0.1); estado, rutas, iframe y DevTools (0.2); datos comunes y PDF (0.3); Markdown seguro (0.4); búsqueda y ciclo de vida (0.5); HTTP, API, CI y despliegue (0.6). Seguridad, accesibilidad y pruebas desde inicio.
Al finalizar tarea registrar fecha, ID, concepto, explicación breve, archivos reales, cómo comprobar, errores y evidencia de comprensión. Niveles: 0 desconocido, 1 familiarizado, 2 comprendido, 3 aplicado/verificado con IA, 4 autónomo. No subir nivel por una explicación. Evitar repetir fundamentos dominados. El propietario puede delegar escritura, no criterio ni responsabilidad.

## 15/12/2026 · T-001 · Preparación

- En la primera revisión la carpeta aún carecía de repositorio. `git init` crea el repositorio local. Un commit guarda una revisión de los cambios preparados y un push la envía a un remoto. Son pasos independientes.
- Se comprobó que `.gitignore` excluye el perfil local con [los comandos de STATUS](../STATUS.md). Este documento de aprendizaje sí se puede versionar porque no coincide con `*.local.md`. Un archivo ignorado sigue en el disco y podría incluirse al comprimir la carpeta.
- `origin` identifica el destino de [GitHub](../GITHUB.md). Antes del primer envío, `git ls-remote origin` terminó sin referencias porque el repositorio estaba vacío. Tras un envío, comparar los identificadores de `main` local y remota permite comprobar si apuntan al mismo commit. Una solicitud de revisión o *pull request* propone integrar los cambios.
- La versión instalada de Node satisface los requisitos declarados de Vite. La revisión de [STACK](../STACK.md) muestra por qué también hay que comprobar los parches de seguridad. Sin demostración práctica del propietario ni cambio de nivel.

## 15/12/2026 · T-002 · Planificación

- Se creó `t-002-fundamentos` desde el primer commit de `main`. Para ver los cambios de esta rama antes de fusionar, usar `git diff main...HEAD -- docs` después del commit. Las modificaciones sin guardar en un commit se revisan aparte con `git diff` y `git diff --staged`.
- En [T-002.1](../STACK.md#t-0021-primera-pantalla), React y React DOM formarán parte de la aplicación. TypeScript, Vite y los tipos se usarán durante el desarrollo. La prueba pendiente consiste en abrir el resultado compilado bajo `/buildhub/` e identificar qué archivos pide el navegador. Sin cambio de nivel.
