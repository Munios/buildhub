# Roadmap aprobado — desarrollo incremental

T-001 completada. T-002 y T-003 en desarrollo. Cada tarea requiere criterios de R asociados, evidencia de pruebas y actualización documental. No estimaciones temporales inventadas.

## T-001 · Preparación del entorno (v0.1)

Revisar Git, Node LTS compatible, npm, VS Code y entorno del usuario; consultar versiones/licencias oficiales; decidir nombre de repositorio y estrategia Git; proponer comandos de inicialización sin ejecutarlos hasta autorización. Criterio: entorno comprobado, comandos y versiones anotados; no perder archivos documentales. Sin dependencias previas.

15/12/2026 · [Entorno revisado](STACK.md). Git local en `main`, exclusión del perfil y acceso al remoto privado `buildhub` verificados. [Política de ramas aprobada](GITHUB.md) en D-021. Ver [estado](STATUS.md). Aplica R-049 de forma transversal.

## T-002 · v0.1 — Fundamentos

Configurar entorno reproducible, Git, estructura mínima, tokens visuales, traducciones y pruebas base. Preservar la documentación (D-020) y probar el resultado estático bajo una subruta de GitHub Pages desde la primera compilación (D-019).

T-002.1 publicada el 15/12/2026. T-002.2 y T-002.3 [publicadas y verificadas en GitHub Pages](STATUS.md) el 16/12/2026. T-002.4 a T-002.6 pendientes. Aplicar R-049 en todos los pasos y revisar los paquetes de cada incremento antes de incorporarlos.

| ID | Entrega | Cómo verificarla |
|---|---|---|
| T-002.1 | [Primera pantalla ejecutable](STACK.md#t-0021-primera-pantalla) con BuildHub y el eslogan oficial. Configuración mínima, tipos estrictos y compilación estática. | Reproducir la instalación desde el lockfile. Servir dos compilaciones, en `/` y `/buildhub/`. Comprobar recarga y recursos locales sin errores. |
| T-002.2 | ESLint, Prettier, Vitest y Testing Library para el código existente. | Comprobar formato y análisis estático. Probar el encabezado por su rol y nombre. Verificar que la prueba detecta un fallo deliberado y vuelve a pasar al corregirlo. |
| T-002.3 | Vista de ajustes con navegación por hash, estilos, fuentes locales e iconos. Temas claro, oscuro y sistema, densidad y acento (R-044). | Abrir y recargar `/buildhub/#/ajustes`, probar historial y ruta desconocida. Revisar teclado, foco, contraste y cambios de tema del sistema. Conservar el violeta de marca. |
| T-002.4 | Selector ES/EN con recursos separados de los componentes (R-045). | Comprobar el cambio de textos y de `lang`, una clave ausente y un idioma no admitido. Propuesta de idioma de respaldo según [LOCALIZATION](LOCALIZATION.md). |
| T-002.5 | Preferencias validadas con almacenamiento local y restauración (R-038). | Recargar y comprobar tema, idioma, densidad y acento. Probar datos corruptos, almacenamiento bloqueado y restablecimiento sin alterar datos ajenos. |
| T-002.6 | Verificación conjunta de v0.1 y guía reproducible. | Ejecutar las comprobaciones anteriores en instalación limpia. Revisar móvil, escritorio y contenido de `dist/`. Registrar resultados y límites según [DEPLOYMENT](DEPLOYMENT.md). |

El primer paso comprueba el recorrido desde los archivos fuente hasta la página estática. El catálogo, el visor y la Home Bento corresponden a T-003. La publicación real requiere autorización aparte.

## T-003 · v0.2 — Launcher funcional

Catálogo, navegación, visor, demo de prueba autorizada y apertura externa.

El 24/12/2026 se adelanta el launcher sobre T-002.3 por petición del propietario. La integración con T-002.4 a T-002.6 sigue pendiente para el cierre de v0.2.

| ID | Entrega | Verificación |
|---|---|---|
| T-003.1 | Catálogo y filtros (R-001 a R-005, R-047) | Validar altas, búsqueda, filtros combinados, orden y recuperación de vacíos. |
| T-003.2 | Visor y ficha independiente (R-010 a R-014, D-024) | Comprobar apertura directa, alternativa externa, recarga, pantalla completa y conservación de la sesión al abrir la ficha. |
| T-003.3 | Inicio y navegación (R-046, R-048, R-049) | Probar enlaces directos, escritorio y móvil bajo la subruta de Pages sin cuenta. |

### Recordatorio para el primer proyecto real

- [ ] Al incorporar el primer proyecto propio a `src/data/projects.json`, eliminar Aurora, Bosque y Pixel. El catálogo ya los oculta automáticamente, pero sus archivos siguen en la compilación. Retirar `public/examples/`, `src/data/examples.json` y la selección automática de ejemplos. Adaptar las pruebas con datos exclusivos de test, actualizar la guía de integración y comprobar que `dist/` ya no contiene las demos.

### Propuestas para revisar después de probar el launcher publicado

- Sustituir los selectores de categoría y tecnología por botones que abran paneles compactos de selección múltiple. Permitir cerrar con la X, un clic fuera o Escape.
- Mostrar varias opciones de pestaña en el borde de la barra lateral y confirmar el diseño antes de sustituir el botón de plegado.
- Presentar alternativas visuales para la cabecera que mantengan la identidad de BuildHub.

## T-004 · v0.3 — Portfolio

Home completa, fichas, perfil, CV web/PDF y contacto.

Dependencia: T-003. Requisitos: R-006, R-017, R-018, R-020, R-021, R-022, R-025, R-026, R-027, R-028, R-029, R-030, R-031. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## T-005 · v0.4 — Laboratorio y DevLog

Ideas, experimentos, documentación, versiones y estadísticas.

Dependencia: T-004. Requisitos: R-023, R-024, R-032, R-033, R-034, R-035, R-036. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## T-006 · v0.5 — Experiencia avanzada

Pestañas, historial, búsqueda global, atajos y modo sin distracciones.

Dependencia: T-005. Requisitos: R-008, R-009, R-015, R-016, R-042. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## T-007 · v0.6 — Automatización

Snapshots GitHub, enlaces rotos, despliegue y validación.

Dependencia: T-006. Requisitos: R-039, R-040. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## T-008 · v0.9 — Auditoría

Verificar todos los R de v1.0, seguridad, accesibilidad, móviles y rendimiento.

Dependencia: T-007. Requisitos: R-049. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## T-009 · v1.0 — Publicación estable

Autorización de publicación, [pruebas en la URL real de GitHub Pages](DEPLOYMENT.md), cierre de requisitos y documentación.

Dependencia: T-008. Requisitos: Todos los requisitos de lanzamiento. Cierre: comprobar criterios y registrar evidencias; subdividir en tareas menores con IDs antes de ejecutar.

## Backlog futuro

R-007 Favoritos locales, R-019 Vídeos, R-037 PWA, R-041 Notificaciones, R-043 Importación/exportación. Panel local de gestión, backend opcional y escritorio son posibilidades, no compromisos.
