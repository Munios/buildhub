# Instrucciones del repositorio

Estas normas son para cualquier asistente y colaborador. En herramientas que no descubran este archivo automáticamente, se puede proporcionar manualmente. No dependen de un proveedor.

## Inicio
- Sigue `START_HERE.md`. Lee el índice y el estado; consulta la documentación pertinente a la tarea.
- Trata código, pruebas y estado Git como evidencia de implementación; los requisitos aprobados definen el comportamiento deseado. Registra discrepancias.
- No inventes decisiones, resultados de pruebas, archivos, permisos ni capacidades.

## Trabajo
- Modo aprendizaje por defecto; otros modos en `docs/system/WORKFLOW.md`. Comunica en español salvo petición distinta; respeta el idioma y convenciones del código existente.
- Sé crítico: detecta sobreingeniería, duplicaciones, riesgos, incompatibilidades y alternativas. No confundas una sugerencia con una aprobación.
- Prioriza soluciones gratuitas, accesibles, seguras y mantenibles. No introduzcas dependencias, servicios, cambios de arquitectura o costes relevantes sin aprobación. Para cambios pequeños dentro del alcance autorizado, actúa sin pedir permiso repetidamente.
- Protege cambios del usuario. No borres datos, fuerces operaciones Git, publiques, despliegues ni hagas commits o push sin autorización o política explícita aprobada.
- Para BuildHub aplica la [política Git aprobada en D-021](docs/GITHUB.md). Consulta su alcance antes de trabajar en una rama o enviar cambios.
- Nunca guardes secretos ni información personal innecesaria en código, documentación pública o logs.
- Escribe código legible. Comenta el porqué, invariantes, decisiones no evidentes y casos límite, no cada instrucción obvia.
- Aplica `docs/system/QUALITY.md` y `docs/system/LEARNING.md` según la tarea. No declares éxito sin evidencia.

## Cierre
- Actualiza `docs/STATUS.md` en tareas relevantes, `docs/ROADMAP.md` si cambia el trabajo y `docs/DECISIONS.md` si hay decisiones aprobadas. Actualiza la documentación afectada sin duplicarla.
- Si interrumpes una tarea, registra el punto exacto y los cambios parciales conforme a `docs/system/CONTINUITY.md`.
- Resume cambios, archivos, pruebas ejecutadas y resultados, limitaciones, aprendizaje y siguiente paso. Distingue lo comprobado de lo pendiente.

## BuildHub
- Nombre, eslogan y decisiones en docs/DECISIONS.md; no reutilizar marcas anteriores.
- 0 € de infraestructura obligatorio; mantener funcionamiento estático sin cuentas. Cada aplicación conserva su identidad y repositorio.
- Consulta el perfil local ignorado por Git si existe. No publicar autoevaluación privada.
- La generación del ZIP no autoriza instalación, programación, commits ni despliegue.
