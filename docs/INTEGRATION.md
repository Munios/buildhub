# Integración de aplicaciones
Cada proyecto posee repositorio y despliegue propios. Alta manual por JSON; validar ID, campos, estado, traducciones y URLs. Contrato propuesto: id estable, name, category, status, technologies, featured, version opcional, localizedContent, repository opcional, demo {url, embeddable, permissions}, docs/capturas opcionales, updatedAt. Sin URL para ideas. No almacenar credenciales. Documentar hosting, requisitos de ejecución, soporte móvil y permisos.

Iframe solo para URLs HTTPS propias/autorizadas y permitidas. No intentar evadir X-Frame-Options o CSP frame-ancestors. Enlaces externos desde primer incremento; no depender de detectar bloqueo por eventos load/error. Mostrar alternativa siempre. Revisar origen compartido en GitHub Pages; separar apps no confiables en orígenes distintos. Permisos sandbox/allow mínimos, no combinar scripts y same-origin en contenido no confiable del mismo origen. Validar origin/source/esquema de mensajes postMessage si se usa. No compartir almacenamiento o token entre apps.

Pestañas 0.5: acordar límite de iframes activos y política de suspensión/reapertura; avisar pérdida de estado. Pantalla completa bajo gesto del usuario, foco y salida accesibles. Probar teclado, audio y pantalla completa por app.

Alta: crear repo y demo independiente, comprobar URL/permiso, añadir metadatos, validar esquema y probar ficha y visor/externo en escritorio y móvil; actualizar docs y catálogo. Integraciones no embebibles siguen visibles como enlaces externos.
