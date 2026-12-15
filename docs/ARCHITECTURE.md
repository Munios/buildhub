# Arquitectura de referencia
SPA estática compilada con Vite. Node/npm en desarrollo y CI, no servidor Node en producción. React/TypeScript. HashRouter recomendado para enlaces directos en Pages sin rewrite; comprobar base path / y /repositorio/. Sin backend ni base de datos central.

## Límites
- app/: shell, rutas, proveedores de tema/idioma, errores globales.
- features/: catalog, launcher, portfolio, laboratory, devlog, settings, search; componentes y lógica propios de cada dominio.
- components/: UI compartida, sin dependencias hacia módulos específicos.
- services/: adaptadores catálogo, preferencias, snapshot GitHub, validación e integración. data/ y content/: fuentes locales JSON/Markdown. locales/: traducciones. styles/: tokens y temas. hooks/, types/, utils/: solo elementos realmente compartidos.
- tests/ y .github/workflows/ según necesidad. No generar carpetas vacías por estética.

## Flujo
Catálogo JSON -> validación -> modelo de dominio -> selectores/búsqueda compartida -> tarjetas/fichas/estadísticas; metadata GitHub snapshot enriquece, nunca sustituye datos editoriales. Preferencias versionadas via adaptador localStorage; sin datos de otras apps. Visor consume URL validada y configuración explícita de permisos. CV usa un único modelo para web y PDF. Markdown se renderiza sin HTML crudo no confiable.

Dependencias dirigidas de UI a lógica y adaptadores; evitar importaciones circulares y estado global innecesario. Estado nativo React; no Redux/Zustand inicialmente. Separar interfaces de persistencia si aporta valor, no diseñar backend hipotético. Cada app se aloja y ejecuta independientemente; no imponer stack BuildHub.

## Rutas propuestas
Inicio, proyectos, ficha, visor, laboratorio, DevLog y artículo, sobre mí/CV, configuración. Navegación con historial, enlaces profundos y fallback de ruta desconocida. IDs estables, no traducir identificadores técnicos. Los detalles de rutas se confirman al implementar.
