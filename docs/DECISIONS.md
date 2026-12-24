# Registro de decisiones
Fecha de consolidación: 2026-12-15. Aprobadas por el propietario salvo indicación expresa.
| ID | Decisión | Motivo / alternativas |
|---|---|---|
| D-001 | Plataforma híbrida portfolio/launcher/laboratorio | Valor profesional y demostración funcional, no solo juegos; GameLab descartado |
| D-002 | Público sin cuenta, empresas prioritarias | Menor fricción; sin autenticación ni backend obligatorio |
| D-003 | 0 € infraestructura, GitHub Pages preferente y alternativas gratuitas | Evitar servidor permanente; cuotas verificadas antes de usar |
| D-004 | React + TypeScript + Vite | Interfaces interactivas y publicación estática; Laravel descartado para núcleo, Vue/Astro/JS evaluados |
| D-005 | Repositorios independientes y apps con identidad propia | Desacoplamiento, tecnologías libres por proyecto |
| D-006 | Visor iframe y apertura externa desde primer incremento funcional | Incompatibilidad y aislamiento; no eludir bloqueos |
| D-007 | Catálogo manual inicial, automatización posterior | Datos versionados; snapshot GitHub con respaldo local |
| D-008 | ES/EN ampliables; temas claro/oscuro/sistema, densidad y acento | Accesibilidad e internacionalización |
| D-009 | Home Bento creativa y launcher funcional, violeta, Inter/JetBrains Mono/Lucide | Identidad profesional tecnológica |
| D-010 | Pestañas antes de v1.0, una aplicación al principio | Resolver contradicción original y reducir complejidad |
| D-011 | Capturas en v1.0, vídeos futuros | Fichas informativas incluso sin demo |
| D-012 | CV web/PDF mismos datos, blog Markdown, email/enlaces | Sin backend ni duplicación de contenido |
| D-013 | Estadísticas catálogo/repos, no tráfico | Sin rastreo ni datos ficticios |
| D-014 | Dependencias complementarias aprobadas condicionalmente | Incorporar por necesidad, versiones/licencias a verificar |
| D-015 | Desarrollo incremental y aprendizaje con IA | No dependencia de proveedor, revisión humana y Git |
| D-016 | BuildHub, Imagine. Build. Explore.; logo capas seleccionado | Sustituye nombres NovaDeck y DevAtlas; Horizon fue exploración, no elección final |
| D-017 | Preferencia técnica HashRouter, estado React nativo, JSON/Markdown/localStorage | Propuesta técnica de referencia coherente con stack; revisar en T-001 si incompatibilidad |
| D-018 | Perfil de aprendizaje privado fuera de Git público | Decisión operativa de empaquetado para preservar privacidad; .gitignore inicial |
| D-019 | Compatibilidad completa de BuildHub con GitHub Pages obligatoria | Precisa D-003. Verificar los recorridos públicos en el sitio desplegado, sin servidor propio y con 0 € de infraestructura. |
| D-020 | Proteger la documentación al iniciar el desarrollo | Crear una configuración mínima revisada y conservar los documentos y recursos existentes. Evitar generar una plantilla sobre la raíz ocupada. |
| D-021 | Primer commit documental en `main` y después ramas por tarea aprobada | Permitir commits verificados, envío de ramas de trabajo y solicitudes de revisión según la [política Git](GITHUB.md). El propietario mantiene el control de las fusiones, permisos y publicación. |
| D-022 | Usar TypeScript 6.0.3 en T-002.2 con ESLint, Prettier, Vitest y Testing Library | typescript-eslint 8.76.0 requiere TypeScript anterior a 6.1. Revisar la compatibilidad antes de volver a la rama 7. |
| D-023 | Instalación autorizada de Inter y JetBrains Mono mediante Fontsource, Lucide React y React Router en T-002.3 | Fuentes locales, iconos y navegación por fragmento en GitHub Pages. Versiones en [STACK](STACK.md). |
| D-024 | Opción C del launcher | Al seleccionar un proyecto se abre directamente la aplicación disponible. Un botón independiente permite consultar su ficha completa. |
| D-025 | Filtros múltiples con exclusión y panel anclado bajo el botón | Permitir que una búsqueda exija varias tecnologías y descarte otras. Incluir opciones sin proyectos para probar el filtrado. |
| D-026 | Pestañas verticales animadas, catálogo ajustable, tarjetas renovadas y cabecera de escritorio | Mantener la identidad de BuildHub y el acceso móvil. Mostrar el idioma pendiente e incorporar un minijuego temporal para comprobar los controles del visor. |

Pendiente: comprobar marca BuildHub y licencia del repositorio; no afirmar exclusividad. Los detalles de SVG, tamaños, contraste, esquema de catálogo y política de pestañas se concretarán con pruebas durante sus tareas. No convertir una recomendación técnica nueva en aprobación automática.
