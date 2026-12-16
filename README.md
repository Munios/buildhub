# BuildHub
**Imagine. Build. Explore.**
Portfolio interactivo, launcher de aplicaciones y laboratorio personal de desarrollo. Público, sin cuenta, dirigido principalmente a empresas tecnológicas. Aplicaciones independientes y coste obligatorio de infraestructura 0 €.

Inicio presenta BuildHub, sus recursos públicos y una selección de cambios. En `#/ajustes` puedes elegir tema, densidad y color de acento. Las preferencias se conservan al navegar y vuelven a los valores iniciales al recargar. El catálogo y el visor llegarán en T-003. El proyecto usa React, TypeScript y Vite y deberá funcionar íntegramente en GitHub Pages.

## Inicio
Leer [START_HERE.md](START_HERE.md) y la [política Git](docs/GITHUB.md). Se ha probado con Node.js 26.15.0 LTS y npm 11.21.3 en Windows. Desde la raíz de una copia limpia, ejecutar en PowerShell lo siguiente.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run dev
```

Abrir la URL local que indique Vite. Para volver a iniciar el servidor en el mismo entorno basta con `npm.cmd run dev`. Detenerlo con Ctrl+C. En sistemas sin PowerShell se puede usar `npm` en lugar de `npm.cmd`.

## Revisar cambios antes de enviar

Ejecutar `npm.cmd run check` para reproducir los controles de GitHub Actions. El proceso se detiene al primer fallo. Se puede aislar cada paso con estos comandos.

| Comando | Comprobación |
|---|---|
| `npm.cmd run lint` | ESLint revisa JavaScript, TypeScript y TSX sin admitir advertencias. |
| `npm.cmd run format:check` | Prettier comprueba el formato sin editar archivos. |
| `npm.cmd test` | Vitest comprueba el [encabezado, los ajustes y la recuperación de rutas](src/app/App.test.tsx) en un DOM simulado. |
| `npm.cmd run build` | TypeScript comprueba los tipos y Vite genera la web. |

Una solicitud de revisión hacia `main` ejecuta estos controles sin publicar. Una vez integrado el flujo, un envío a `main` que supere los controles activa la publicación.

## Comprobar la compilación

```powershell
npm.cmd run build
npm.cmd run preview
```

El primer comando verifica los tipos y genera `dist/`. El segundo sirve esos archivos locales bajo `/buildhub/`. Comprobar el nombre, el eslogan y el símbolo al cargar y recargar la página. Para probar en la raíz, repetir ambos comandos añadiendo `-- --base=/` a cada uno. Ver [entorno y dependencias](docs/STACK.md) y [despliegue en Pages](docs/DEPLOYMENT.md).

## Documentación
[Índice](docs/INDEX.md) · [Visión](docs/VISION.md) · [Requisitos](docs/REQUIREMENTS.md) · [Roadmap](docs/ROADMAP.md) · [Estado](docs/STATUS.md).
