# Continuidad, Git y recuperación

## Inicio de sesión
- Leer START_HERE y STATUS. Verificar rama, commit, cambios rastreados y no rastreados (por ejemplo, `git status --short --branch`, `git log -5 --oneline`, `git diff`, `git diff --staged`, si Git existe).
- Revisar manifiestos, lockfiles, scripts y pruebas relevantes. No asumir que las instrucciones de instalación están actualizadas.
- Si hay trabajo ajeno o parcial, preservarlo. No usar reset destructivo, clean, force push ni sobrescribir cambios sin autorización.
- Si Git no existe, informarlo y proponer inicialización; no inventar rama o commit.

## Punto de control
Antes de un cambio de riesgo, guardar un punto recuperable autorizado (commit, rama o copia). Un commit debe ser coherente y revisado. No incorporar secretos, dependencias descargables ni archivos personales por accidente. Git remoto no respalda cambios sin push; Git local no protege ante pérdida de disco.

## Traspaso de tarea incompleta
Actualizar STATUS con tarea y criterio de aceptación, último punto comprobado, rama/commit, cambios parciales, archivos pendientes, comandos y resultados, bloqueos, decisiones no aprobadas y siguiente paso exacto. Registrar un estado reproducible, no una transcripción del chat. No afirmar que está listo si no lo está.

## Migrar a otro equipo o agente
1. Conservar código y documentación, incluido trabajo sin commit si procede. Revisar archivos no rastreados; copiar únicamente lo necesario. Usar commit/branch autorizado o copia segura; no confiar en que un clon incluya cambios locales.
2. Conservar manifiestos, lockfiles, configuración de ejemplo, migraciones y datos de prueba permitidos. Secretos se transfieren por canal seguro, nunca dentro de documentación. Bases de datos y archivos de usuario requieren exportación/backup específico.
3. Restaurar entorno según README y verificar instalación, compilación y pruebas. Si algo falta, registrar el bloqueo.
4. Abrir START_HERE con el nuevo agente; contrastar documentación y estado real. Confirmar tarea activa antes de continuar.

## Portabilidad de asistentes
AGENTS.md es una entrada convencional, no universalmente automática. START_HERE.md es el contrato manual. Si una herramienta requiere su archivo propio, crear un adaptador breve que remita a estas normas, sin duplicarlas. No incluir identificadores de chats ni enlaces privados como requisitos para continuar. Si el agente carece de acceso a terminal o archivos, ajustar la tarea y registrar limitaciones.
