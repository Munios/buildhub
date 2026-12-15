# Conectar BuildHub con GitHub desde Windows

Git guarda revisiones y ramas en el equipo. GitHub CLI (`gh`) permite crear el repositorio remoto y abrir solicitudes de revisión desde PowerShell. La conexión del asistente con GitHub es opcional y tiene permisos propios. Si se usa, limitarla a BuildHub cuando el repositorio exista y el selector lo permita.

## 1. Iniciar sesión una vez

1. En PowerShell, comprobar `gh --version`. Si falta y decides instalar [GitHub CLI para Windows](https://github.com/cli/cli/blob/trunk/docs/install_windows.md), ejecutar `winget install --id GitHub.cli --source winget`. Cerrar y volver a abrir la terminal.
2. Ejecutar los comandos siguientes con la cuenta de Windows que se usará para trabajar en BuildHub.

```powershell
gh auth login --hostname github.com --git-protocol https --web
gh auth status --hostname github.com --active
```

En el primer comando, confirmar en el navegador la cuenta, el código temporal y los permisos. Si se ofrece autenticar Git, aceptar si se desea usar esa cuenta para Git por HTTPS en este equipo. Revisar el alcance si ya se usan otras cuentas. El segundo comando debe confirmar la cuenta activa y el almacén seguro. Si se indica almacenamiento en texto plano, resolverlo antes de seguir. No compartir contraseñas, códigos, tokens ni la salida completa. Basta con comunicar que la sesión está lista.

La [sesión de GitHub CLI](https://cli.github.com/manual/gh_auth_login) y el acceso del asistente al equipo son independientes. Comprobar la sesión desde el entorno de trabajo antes de operar. Si Git pide autenticación adicional, [Git Credential Manager](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) permite completarla en el navegador.

## 2. Política Git aprobada para BuildHub (D-021)

El propietario autorizó el primer commit documental y su envío directo a `main` como excepción inicial. Para el trabajo posterior en `Munios/buildhub` rige la siguiente política.

- **Sin nueva consulta dentro de una tarea aprobada.** Crear ramas de trabajo, revisar y verificar cambios, hacer commits de esos cambios, subir las ramas de trabajo y abrir solicitudes de revisión.
- **Requiere autorización expresa.** Fusionar o enviar directamente a `main`, incorporar dependencias, eliminar ramas o datos, cambiar permisos o visibilidad, publicar o desplegar. La aprobación de la política Git no autoriza por sí misma una tarea nueva.
- **Operaciones forzadas.** Prohibidas por defecto.

Antes de cada commit, comprobar la rama, la identidad de autor y la selección con `git diff --staged --name-only` y `git diff --staged`. Preservar la privacidad del correo mediante la dirección `noreply` de la cuenta cuando corresponda. Excluir el perfil local, registros como `debug.log`, credenciales y datos privados. Verificar el destino antes del envío y comparar la referencia remota con el commit local después. No subir un ZIP de la carpeta.

## 3. Trabajar por ramas

El remoto ya existe. Al retomar, comprobar la rama y el destino. Desde una `main` actualizada y con la tarea aprobada, el ejemplo siguiente crea una rama local.

```powershell
git status --short --branch
git remote get-url origin
git switch -c t-002-fundamentos
```

Tras revisar, probar y guardar los cambios en commits, usar `git push -u origin t-002-fundamentos` y [abrir una revisión](https://cli.github.com/manual/gh_pr_create) con `gh pr create --draft --base main --head t-002-fundamentos`. Los siguientes envíos en esa rama se hacen con `git push`.

El repositorio comienza en privado. [GitHub Pages con GitHub Free](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) requiere un repositorio público. Antes del cambio de visibilidad, revisar también el historial completo y obtener autorización. Ver [pruebas y publicación](DEPLOYMENT.md).
