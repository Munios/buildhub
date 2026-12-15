# Estado actual

15/12/2026 · Base documental 1.0.0 · T-001 completada. [T-002](ROADMAP.md) en planificación. Pendiente de autorización para instalar los ocho paquetes directos de [T-002.1](STACK.md#t-0021-primera-pantalla) y programar la primera pantalla.

## Punto de control de T-002

- `git ls-remote --heads origin` confirmó el commit inicial `ca25941` en `main`. El repositorio [Munios/buildhub](https://github.com/Munios/buildhub) sigue privado. Se creó la rama `t-002-fundamentos` desde esa base conforme a [D-021](GITHUB.md). No fusionar sin permiso.
- Se actualizó el [inventario local](STACK.md) tras comprobar Node 26.15.0 LTS, npm 11.21.3 y Git 2.56.1.windows.2. Se consultaron los metadatos de ocho versiones candidatas mediante peticiones de lectura al registro de npm. No se modificó el entorno.
- El [roadmap](ROADMAP.md) desglosa T-002.1 a T-002.6 con sus criterios de prueba. [STACK](STACK.md) recoge las versiones, licencias, estructura y comandos propuestos para T-002.1. No hay nuevas decisiones aprobadas.
- Verificación documental en PowerShell mediante `git diff --check` y revisión de enlaces, anclas e identificadores. Se comprobaron 61 enlaces internos en 29 documentos, seis subtareas y las referencias a R-038, R-044, R-045 y R-049. Esto acredita la cobertura del plan, no la implementación.
- `git check-ignore -v -- docs/learning/PROFILE.local.md debug.log` permite comprobar las dos exclusiones locales. El registro de diagnóstico de VS Code permanece en el equipo. Las dos referencias PNG forman parte de la documentación. Evitar exponer el correo personal en la identidad de Git.
- Sin manifiesto, dependencias, aplicación ni pruebas de software. Compilación, pruebas y [compatibilidad con Pages](DEPLOYMENT.md) pendientes.

## Cómo retomar

1. Comprobar `git status --short --branch`, `git log -5 --oneline` y las diferencias locales según [CONTINUITY](system/CONTINUITY.md). Continuar en la rama existente si sigue abierta. Revisar el estado de la solicitud de cambios con `gh pr status`.
2. Con aprobación de T-002.1, crear el manifiesto mínimo sin ejecutar generadores sobre la carpeta existente. Revisar el lockfile, instalar, crear la vista y registrar los resultados en ambas bases. La aprobación de este paso no cubre los paquetes de las subtareas posteriores.
3. Mantener el repositorio privado hasta que el propietario autorice cambiar su visibilidad. Quedan pendientes para sus respectivas fases la licencia del código, los datos profesionales y enlaces públicos, las primeras demos, el arte vectorial final y la comprobación de marca.
