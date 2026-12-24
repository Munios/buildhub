# BuildHub
**Imagine. Build. Explore.**
Portfolio interactivo, launcher de aplicaciones y laboratorio personal de desarrollo. Público, sin cuenta, dirigido principalmente a empresas tecnológicas. Aplicaciones independientes y coste obligatorio de infraestructura 0 €.

En Inicio, pulsa **Explorar proyectos** para abrir `#/proyectos`. Busca por nombre o etiqueta, combina filtros y pulsa una tarjeta para interactuar con la aplicación. **Ficha** muestra los detalles sin reiniciarla. En móvil, la flecha devuelve al catálogo. Los favoritos se guardan en este navegador. El tema, la densidad y el acento de `#/ajustes` se reinician al recargar.

El catálogo muestra ejemplos interactivos mientras no haya proyectos propios. Consulta la [guía de integración](docs/INTEGRATION.md) para añadir una aplicación. BuildHub usa React, TypeScript y Vite y se compila para GitHub Pages.

Usa **Ctrl + K** o **Cmd + K** desde BuildHub para buscar páginas y proyectos. En **Filtros → Tecnología**, incluye o excluye nombres y elige «Todas» o «Alguna». En escritorio, arrastra el borde del catálogo o usa sus flechas de teclado. El doble clic restablece el ancho. Las pestañas laterales pliegan los paneles.

Para probar el teclado dentro del visor, abre `#/proyectos/nebula` y pulsa **Jugar**. Mueve la nave con A/D, las flechas o arrastrando. Espacio activa el escudo y P pausa la partida. Al salir del marco, la partida se pausa.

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
| `npm.cmd test` | Vitest comprueba [Inicio y Ajustes](src/app/App.test.tsx) y el [launcher](src/features/launcher/Launcher.test.tsx) en un DOM simulado. |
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
