# Generador de contraseñas

Aplicación web desarrollada con React y Vite para crear, copiar y guardar
contraseñas configurables.

## Desarrollo local

```bash
npm install
npm run dev
```

## Validación

```bash
npm run lint
npm run build
```

## Flujo de ramas

- `main`: versión estable y desplegada en producción.
- `developer`: integración de funcionalidades terminadas.
- `feature/*`: desarrollo aislado de cada cambio.

Las ramas `feature/*` se integran en `developer`. Cuando el conjunto está listo
para producción, `developer` se integra en `main`.

## Convención de commits

Se utilizan mensajes de estilo Conventional Commits:

- `feat:` nueva funcionalidad.
- `fix:` corrección de errores.
- `style:` cambios visuales sin alterar la lógica.
- `docs:` documentación.
- `ci:` automatización y despliegue.
- `chore:` mantenimiento.

## CI/CD

El workflow de GitHub Actions valida lint y build en `main`, `developer`,
`feature/*` y pull requests. Los pushes a `main` se despliegan automáticamente
en GitHub Pages.

Producción: <https://programmer15424.github.io/passSysteam/>
