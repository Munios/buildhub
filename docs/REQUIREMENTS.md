# Requisitos aprobados y criterios de aceptación
Todos los R se encuentran pendientes de implementación. Fase 0.x = objetivo antes de v1.0; Futuro = backlog no comprometido. Los criterios concretan lo acordado; si su implementación requiere una nueva decisión, pedir aprobación. Las fases son incrementos, no fechas.
| ID | Área | Requisito | Fase | Aceptación |
|---|---|---|---|---|
| R-001 | Catálogo | Buscador de proyectos | 0.2 | Busca título, descripción y etiquetas sin distinguir mayúsculas; muestra vacío y limpiar. |
| R-002 | Catálogo | Filtros por categoría | 0.2 | Combina categorías con otros filtros; se puede restablecer. |
| R-003 | Catálogo | Filtros por tecnología | 0.2 | Opciones derivadas del catálogo; combinación con estado y categoría. |
| R-004 | Catálogo | Filtros por estado | 0.2 | Distingue terminado, en desarrollo, prototipo e idea futura. |
| R-005 | Catálogo | Ordenación | 0.2 | Orden estable por nombre y fecha disponible; no inventar fechas. |
| R-006 | Catálogo | Destacados | 0.3 | Home muestra solo entradas marcadas destacadas y enlace a ficha. |
| R-007 | Catálogo | Favoritos locales | Futuro | Persistencia local con eliminación y recuperación ante datos inválidos. |
| R-008 | Catálogo | Historial reciente | 0.5 | Registra aperturas de demos localmente, orden reciente, sin seguimiento remoto; permite limpiar. |
| R-009 | Catálogo | Paleta de comandos y atajos | 0.5 | Ctrl/Cmd+K abre búsqueda; Escape cierra; teclado, foco y no interceptar escritura. |
| R-010 | Visor | Pantalla completa | 0.2 | Entra/sale por acción del usuario si API disponible; fallback visible. |
| R-011 | Visor | Apertura externa | 0.2 | Enlace seguro a demo HTTPS autorizada desde ficha y visor; abre pestaña nueva. |
| R-012 | Visor | Recarga | 0.2 | Recarga solo aplicación activa; advierte posible pérdida de estado. |
| R-013 | Visor | Sidebar plegable | 0.2 | Visible en escritorio, plegable; en móvil menú accesible sin tapar contenido permanentemente. |
| R-014 | Visor | Incompatibilidad de integración | 0.2 | Si marcado no embebible, error conocido o espera prolongada, muestra alternativa externa; no promete detección infalible. |
| R-015 | Visor | Pestañas internas | 0.5 | Abrir, cambiar y cerrar pestañas sin duplicados; política explícita de memoria/estado y teclado; una demo en versiones previas. |
| R-016 | Visor | Modo sin distracciones | 0.5 | Oculta elementos no esenciales; salida evidente y por teclado. |
| R-017 | Ficha | Descripción y objetivos | 0.3 | Presenta problema, solución, alcance, estado e idiomas. |
| R-018 | Ficha | Capturas | 0.3 | Imágenes autorizadas con alt; ficha sin demo funciona aun sin captura. |
| R-019 | Ficha | Vídeos | Futuro | Reproducción accesible opcional sin autoplay ni dependencia obligatoria. |
| R-020 | Ficha | Tecnologías | 0.3 | Muestra stack real según metadatos declarados. |
| R-021 | Ficha | Enlace GitHub | 0.3 | Enlace válido cuando público y disponible; estado sin repo si falta. |
| R-022 | Ficha | Documentación técnica | 0.3 | Muestra enlaces o Markdown seguro, sin contenido inventado. |
| R-023 | Ficha | Historial de versiones | 0.4 | Ordena versiones reales y distingue ausencia de releases. |
| R-024 | Ficha | Roadmap individual | 0.4 | Diferencia aprobado, futuro y realizado; enlaces a tareas si existen. |
| R-025 | Ficha | Limitaciones conocidas | 0.3 | Expone limitaciones y requisitos de ejecución, móvil o demo. |
| R-026 | Ficha | Decisiones y aportaciones | 0.3 | Distingue contribución del propietario, asistencia IA y evidencias. |
| R-027 | Portfolio | Sobre mí | 0.3 | Perfil profesional aportado y autorizado; no datos ficticios. |
| R-028 | Portfolio | Currículum web y PDF | 0.3 | Ambos derivados de mismos datos aprobados, idioma coherente; PDF descargable y texto legible. |
| R-029 | Portfolio | Contacto profesional | 0.3 | Correo y enlaces autorizados; no formulario ni credenciales. |
| R-030 | Portfolio | Competencias | 0.3 | Muestra habilidades respaldadas por ejemplos y nivel real. |
| R-031 | Portfolio | Metodología IA | 0.3 | Sección general y aportación por proyecto; explica revisión y verificación. |
| R-032 | Laboratorio | Ideas futuras | 0.4 | Fichas sin demo muestran objetivos, roadmap y estado; no enlaces falsos. |
| R-033 | Laboratorio | Experimentos | 0.4 | Prototipos etiquetados con hipótesis, resultado y limitaciones. |
| R-034 | DevLog | Blog Markdown | 0.4 | Lista y detalle de artículos locales con fecha, idioma y enlaces seguros. |
| R-035 | DevLog | Roadmap general | 0.4 | Muestra fases y estado de BuildHub, separa futuro de compromiso. |
| R-036 | Portfolio | Estadísticas de catálogo/repositorios | 0.4 | Calculadas de datos reales; indica fecha y falta de metadatos; sin analítica de visitantes. |
| R-037 | Avanzado | PWA | Futuro | Instalación y caché evaluadas sin romper actualización ni demos. |
| R-038 | Avanzado | Preferencias locales | 0.1 | Tema/idioma/densidad/acento persisten y se validan; restaurar valores por defecto. |
| R-039 | Avanzado | Sincronización GitHub | 0.6 | Workflow manual y automatizado actualiza snapshot público; ante fallo conserva último válido y fecha. |
| R-040 | Avanzado | Enlaces rotos | 0.6 | Workflow informa fallos, distingue transitorios y no elimina proyectos automáticamente. |
| R-041 | Avanzado | Notificaciones | Futuro | Opt-in local, sin servidor ni envío obligatorio. |
| R-042 | Avanzado | Buscador global | 0.5 | Motor compartido con catálogo; distingue resultados de proyectos, páginas y artículos. |
| R-043 | Avanzado | Importación/exportación | Futuro | Formato versionado, validación y restauración segura. |
| R-044 | Avanzado | Personalización | 0.1 | Temas claro/oscuro/sistema, densidad y acentos accesibles; marca oficial violeta. |
| R-045 | Base | Internacionalización | 0.1 | ES/EN seleccionables, fallback explícito, traducciones externas al componente; nuevas lenguas sin reescritura. |
| R-046 | Base | Home Bento y navegación | 0.2 | Home combina presentación y destacados; acceso a ficha o demo directa; navegación consistente y responsive. |
| R-047 | Base | Alta manual de proyectos | 0.2 | Añadir entrada validada sin modificar componentes; repos independientes; documentación de integración. |
| R-048 | Base | Acceso sin cuenta | 0.2 | Todos los recorridos públicos del launcher sin autenticación ni backend propio. |
| R-049 | Base | Calidad transversal | 0.9 | Objetivo WCAG 2.2 AA, pruebas y revisión de seguridad/rendimiento, sin secretos y funcionamiento completo en GitHub Pages a 0 €. Aplicar desde cada incremento y verificar los recorridos de lanzamiento en la URL publicada según [DEPLOYMENT](DEPLOYMENT.md). |
