# Datos y persistencia

## Filtros del launcher

[FilterMenu.tsx](../src/features/launcher/FilterMenu.tsx) extrae las categorías y tecnologías del catálogo activo. Une las tecnologías con las 15 de [test-technologies.json](../src/data/test-technologies.json) y elimina duplicados. Estos nombres de prueba no se asignan a proyectos. Los contadores se calculan sobre el catálogo completo. Las etiquetas libres de `tags` se buscan como texto y se ven en la ficha. Las tarjetas muestran `technologies`.

[filters.ts](../src/features/launcher/filters.ts) exige coincidencia entre grupos. Dentro de categoría o estado basta con una opción. En tecnología se puede exigir «Todas» o «Alguna». Cualquier exclusión coincidente descarta el proyecto. Una misma opción solo puede estar incluida, excluida o sin marcar. Los filtros y el ancho se mantienen mientras se usa la vista. No se guardan al recargar.

## Catálogo y almacenamiento
En T-003, [catalog.ts](../src/features/launcher/catalog.ts) valida el JSON con TypeScript y comprobaciones en ejecución. La adopción prevista de Zod sigue pendiente. [Guía de alta](INTEGRATION.md). El launcher adelanta los favoritos por ID en `buildhub:favorites:v1`. Al leer descarta IDs ausentes y recupera una lista vacía con datos corruptos. Si falla la escritura mantiene la selección en memoria y avisa. No registra aperturas.

Fuentes canónicas: catálogo JSON versionado, CV estructurado único, artículos Markdown y traducciones por idioma. Snapshot de GitHub separado, con timestamp y estado. Validar datos con Zod antes de render/build. No sustituir campos editoriales por API. IDs estables. Estados de proyecto: estable/terminado, en desarrollo, prototipo, idea futura; valores técnicos a definir en esquema con traducción de etiquetas. No inventar fechas, versiones o stats.

localStorage con prefijo buildhub:, versión de esquema, validación y recuperación ante JSON corrupto, cuota o almacenamiento bloqueado. Preferencias e historial únicamente; favoritos/exportación futura. Sin sincronización entre dispositivos; borrar almacenamiento puede perder datos. No guardar secretos ni PII. Migraciones conservadoras y reset explícito. Los proyectos embebidos gestionan su propio almacenamiento, que puede compartir origen; prefijos no son aislamiento de seguridad.

Snapshot: conservar última copia válida ante error, fecha visible; actualización manual/CI y validación. Datos de CV y contacto solo públicos aprobados. Copias de seguridad Git y exportación cuando proceda.
