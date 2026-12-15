# Datos y persistencia
Fuentes canónicas: catálogo JSON versionado, CV estructurado único, artículos Markdown y traducciones por idioma. Snapshot de GitHub separado, con timestamp y estado. Validar datos con Zod antes de render/build. No sustituir campos editoriales por API. IDs estables. Estados de proyecto: estable/terminado, en desarrollo, prototipo, idea futura; valores técnicos a definir en esquema con traducción de etiquetas. No inventar fechas, versiones o stats.

localStorage con prefijo buildhub:, versión de esquema, validación y recuperación ante JSON corrupto, cuota o almacenamiento bloqueado. Preferencias e historial únicamente; favoritos/exportación futura. Sin sincronización entre dispositivos; borrar almacenamiento puede perder datos. No guardar secretos ni PII. Migraciones conservadoras y reset explícito. Los proyectos embebidos gestionan su propio almacenamiento, que puede compartir origen; prefijos no son aislamiento de seguridad.

Snapshot: conservar última copia válida ante error, fecha visible; actualización manual/CI y validación. Datos de CV y contacto solo públicos aprobados. Copias de seguridad Git y exportación cuando proceda.
