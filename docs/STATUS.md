# Estado actual

15/12/2026 · Base documental 1.0.0 · [T-001](ROADMAP.md) completada. T-002 pendiente de planificación. El software y los requisitos de producto están pendientes de implementación.

## Punto de control de T-001

- [Entorno revisado](STACK.md) en Windows. GitHub CLI 2.106.1 y Git Credential Manager 3.1.0 disponibles. La versión instalada de Node satisface los requisitos declarados de Vite. Revisar por separado las actualizaciones recomendadas de Git y Node antes de instalar paquetes.
- [Munios/buildhub](https://github.com/Munios/buildhub) se creó privado y sin GitHub Pages. Se verificaron la cuenta y el destino con `gh api user`, `gh repo view Munios/buildhub` y `git remote get-url --push origin`. El remoto estaba vacío antes del primer envío.
- Rama inicial `main`. El primer commit documental y su envío están autorizados. [D-021](GITHUB.md) regula el trabajo posterior por ramas. La protección documental y el funcionamiento completo en GitHub Pages siguen siendo obligatorios según [D-019 y D-020](DECISIONS.md).
- `git check-ignore -v -- docs/learning/PROFILE.local.md debug.log` permite comprobar las dos exclusiones locales. El registro de diagnóstico de VS Code permanece en el equipo. Las dos referencias PNG forman parte de la documentación. Evitar exponer el correo personal en la identidad de Git.
- Sin manifiesto, dependencias, aplicación ni pruebas de software. Compilación, pruebas y [compatibilidad con Pages](DEPLOYMENT.md) pendientes.

## Cómo retomar

1. Comprobar `git status --short --branch`, `git log -5 --oneline` y las diferencias locales según [CONTINUITY](system/CONTINUITY.md). Identificar el commit documental inicial mediante `git rev-list --max-parents=0 main`. Para confirmar la sincronización de `main`, comparar `git rev-parse main` con el identificador de `git ls-remote origin refs/heads/main`. No repetir la creación del remoto.
2. Desglosar T-002 en subtareas con identificadores antes de implementar. Presentar los paquetes mínimos, versiones, licencias y comandos para aprobación. Conservar los archivos existentes y probar la compilación bajo una subruta desde el primer incremento.
3. Mantener el repositorio privado hasta que el propietario autorice cambiar su visibilidad. Quedan pendientes para sus respectivas fases la licencia del código, los datos profesionales y enlaces públicos, las primeras demos, el arte vectorial final y la comprobación de marca.
