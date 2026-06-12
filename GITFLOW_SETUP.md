# Flujo Git del proyecto

## Ramas

- `main`: producción. Cada push activa el despliegue en GitHub Pages.
- `developer`: integración previa a producción.
- `feature/*`: trabajo de una funcionalidad o cambio concreto.

## Ciclo de trabajo

```bash
git switch developer
git switch -c feature/nombre-del-cambio

# Después de desarrollar y validar
git add .
git commit -m "feat: describir el cambio"
git push -u origin feature/nombre-del-cambio
```

La integración recomendada se realiza mediante pull requests:

1. `feature/*` hacia `developer`.
2. `developer` hacia `main`.
3. El merge en `main` activa el despliegue automático.

## Commits

Los mensajes siguen esta estructura:

```text
tipo: descripción breve en infinitivo
```

Tipos aceptados:

- `feat`: funcionalidad.
- `fix`: corrección.
- `style`: interfaz y estilos.
- `docs`: documentación.
- `ci`: pipeline o despliegue.
- `refactor`: reorganización sin cambio funcional.
- `test`: pruebas.
- `chore`: mantenimiento.

## CI/CD

`.github/workflows/ci-cd-pages.yml` ejecuta:

1. Instalación reproducible con `npm ci`.
2. Validación estática con `npm run lint`.
3. Compilación de producción con `npm run build`.
4. Publicación del artefacto en GitHub Pages cuando la rama es `main`.

La ruta base de producción es `/passSysteam/` y se inyecta mediante la variable
`VITE_BASE_PATH` durante el build.
