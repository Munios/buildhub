# Calidad y definición de terminado

La exigencia se adapta al riesgo, no se elimina. No prometer calidad absoluta ni seguridad certificada.

## Antes de cerrar
- Criterios de aceptación comprobados y comportamiento esperado.
- Revisar diferencias: alcance, legibilidad, duplicaciones, errores y estados vacíos.
- Ejecutar pruebas relevantes, compilación, análisis estático o lint cuando existan. Registrar comando exacto, resultado y entorno. Si no se pueden ejecutar, marcar no verificado y explicar cómo hacerlo.
- Validar errores, entradas, límites, privacidad y permisos cuando proceda; no confiar en validación cliente para seguridad de servidor.
- Revisar accesibilidad: teclado, foco, nombres accesibles, contraste y alternativas textuales según interfaz. No afirmar conformidad sin auditoría.
- Revisar rendimiento con medidas cuando sea relevante; no introducir optimizaciones sin evidencia.
- Revisar dependencias, licencias y riesgos de cadena de suministro; evitar secretos expuestos en frontend y repositorios.
- Revisar documentación, requisitos, estado y plan de reversión.

## Pruebas
Unitarias para reglas aisladas; integración para límites entre módulos; extremo a extremo para recorridos críticos. Pruebas manuales reproducibles cuando corresponda. Priorizar casos normales, límites, fallos y regresiones. No debilitar pruebas para que pasen sin justificación.

## Evidencia y cierre
Estados: verificado / parcialmente verificado / no verificado / fallido. Un resultado de build no prueba todas las funcionalidades. Si falta evidencia, el cierre debe reflejarlo. No introducir métricas, porcentajes o certificaciones ficticias.
