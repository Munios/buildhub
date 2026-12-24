# Integración de aplicaciones

## Alta en el launcher de T-003

1. Añadir una entrada al array de [projects.json](../src/data/projects.json). Usar [examples.json](../src/data/examples.json) como referencia de campos y omitir `example`. Los ejemplos son recursos de prueba locales y se ocultan al existir proyectos reales. Usar un `id` único y estable de letras minúsculas ASCII, dígitos y guiones. Los enlaces compartidos y los favoritos dependen del ID.
2. Completar nombre, categoría, descripción, objetivo, instrucciones, limitaciones, idiomas, etiquetas y tecnologías. Los estados permitidos son `done`, `development`, `prototype` e `idea`. Omitir fechas desconocidas. Si se conoce la última actualización, usar `updatedAt` en formato AAAA-MM-DD. La miniatura opcional se guarda en `public/covers/` y se referencia como `covers/mi-proyecto.webp`. Marcar `featured` para destacar en Inicio.
3. Para código público, usar `repository` con URL de GitHub. Sin aplicación, omitir `demo`. Para una demo autorizada, revisar su URL HTTPS final, incluirla exactamente en [allowed-demos.json](../src/data/allowed-demos.json) y en `demo.url`. Usar `demo.embeddable` solo con valor booleano. Si no admite el aislamiento del visor o prohíbe marcos, usar `false`. Las ideas no admiten demo.
4. Ejecutar `npm.cmd run check` y `npm.cmd run preview`. Abrir `/buildhub/#/proyectos/mi-proyecto`, recargar, comprobar la ficha, la interacción en el visor y la apertura externa. Confirmar que no hay errores en consola y que cada aplicación funciona con sus propios permisos. La validación no comprueba disponibilidad, redirecciones ni titularidad.

El visor mantiene una sola aplicación. Cambiar de proyecto, salir de la vista o recargar puede perder el estado. Consultar la ficha y filtrar mantienen el marco montado. El visor usa `sandbox="allow-scripts"` y no envía el referente. La alternativa externa sigue disponible aunque el navegador no informe de un bloqueo.

## Criterios generales
Cada proyecto posee repositorio y despliegue propios. Alta manual por JSON; validar ID, campos, estado, traducciones y URLs. Contrato propuesto: id estable, name, category, status, technologies, featured, version opcional, localizedContent, repository opcional, demo {url, embeddable, permissions}, docs/capturas opcionales, updatedAt. Sin URL para ideas. No almacenar credenciales. Documentar hosting, requisitos de ejecución, soporte móvil y permisos.

Iframe solo para URLs HTTPS propias/autorizadas y permitidas. No intentar evadir X-Frame-Options o CSP frame-ancestors. Enlaces externos desde primer incremento; no depender de detectar bloqueo por eventos load/error. Mostrar alternativa siempre. Revisar origen compartido en GitHub Pages; separar apps no confiables en orígenes distintos. Permisos sandbox/allow mínimos, no combinar scripts y same-origin en contenido no confiable del mismo origen. Validar origin/source/esquema de mensajes postMessage si se usa. No compartir almacenamiento o token entre apps.

Pestañas 0.5: acordar límite de iframes activos y política de suspensión/reapertura; avisar pérdida de estado. Pantalla completa bajo gesto del usuario, foco y salida accesibles. Probar teclado, audio y pantalla completa por app.

Alta: crear repo y demo independiente, comprobar URL/permiso, añadir metadatos, validar esquema y probar ficha y visor/externo en escritorio y móvil; actualizar docs y catálogo. Integraciones no embebibles siguen visibles como enlaces externos.
