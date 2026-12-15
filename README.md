# BuildHub
**Imagine. Build. Explore.**
Portfolio interactivo, launcher de aplicaciones y laboratorio personal de desarrollo. Público, sin cuenta, dirigido principalmente a empresas tecnológicas. Aplicaciones independientes y coste obligatorio de infraestructura 0 €.

La primera pantalla ejecutable muestra la identidad de BuildHub y se adapta al tema del sistema. El catálogo, el visor y los ajustes siguen pendientes. El proyecto usa React, TypeScript y Vite y deberá funcionar íntegramente en GitHub Pages.

## Inicio
Leer [START_HERE.md](START_HERE.md) y la [política Git](docs/GITHUB.md). Se ha probado con Node.js 26.15.0 LTS y npm 11.21.3 en Windows. Desde la raíz de una copia limpia, ejecutar en PowerShell lo siguiente.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run dev
```

Abrir la URL local que indique Vite. Para volver a iniciar el servidor en el mismo entorno basta con `npm.cmd run dev`. Detenerlo con Ctrl+C. En sistemas sin PowerShell se puede usar `npm` en lugar de `npm.cmd`.

## Comprobar la compilación

```powershell
npm.cmd run build
npm.cmd run preview
```

El primer comando verifica los tipos y genera `dist/`. El segundo sirve esos archivos locales bajo `/buildhub/`. Comprobar el nombre, el eslogan y el símbolo al cargar y recargar la página. Para probar en la raíz, repetir ambos comandos añadiendo `-- --base=/` a cada uno. Ver [entorno y dependencias](docs/STACK.md) y [pruebas pendientes en Pages](docs/DEPLOYMENT.md). No hay despliegue público.

## Documentación
[Índice](docs/INDEX.md) · [Visión](docs/VISION.md) · [Requisitos](docs/REQUIREMENTS.md) · [Roadmap](docs/ROADMAP.md) · [Estado](docs/STATUS.md).
