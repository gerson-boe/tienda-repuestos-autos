# Tienda de Repuestos y Accesorios de Autos

Proyecto desarrollado para la materia **Programacion WEB III**.

## Que hace este proyecto

Es una aplicacion web para administrar y consultar repuestos y accesorios de autos. Cuenta con una parte visual hecha en React y un servidor hecho en Node.js con Express y documentacion Swagger.

## Estructura del proyecto

- `frontend`: aplicacion hecha con React, Vite y Bootstrap. Incluye el catalogo, el CRUD con eliminacion logica, reportes en PDF, grafico estadistico, login con CAPTCHA, bloqueo tras 3 intentos, recuperacion de contrasena, registro de usuarios con medidor de fuerza de contrasena y vista de logs de acceso (ingreso y salida).
- `backend`: servidor en Node.js con Express, CORS y Swagger UI en `/api-docs`, con rutas para productos y logs de acceso.
- `index.html`: archivo de entrega con datos del estudiante, enlace de GitHub y enlace del sitio gratuito.

## Enlaces del proyecto

- Repositorio en GitHub: https://github.com/gerson-boe/tienda-repuestos-autos
- Sitio web gratuito (Vercel): https://tienda-repuestos-autos.vercel.app/

## Como explicarlo rapido en clase o revision

1. Muestro el catalogo y el menu adaptable en el frontend hecho con React y Bootstrap.
2. Muestro el CRUD donde se crean o gestionan repuestos y se usa eliminacion logica en vez de borrar el registro de golpe.
3. Muestro las vistas de login con CAPTCHA, bloqueo tras 3 intentos fallidos, registro con fuerza de contrasena, recuperacion de contrasena y los logs de ingreso y salida.
4. Muestro los reportes en PDF y el grafico estadistico.
5. Muestro el backend en Node.js corriendo con `node server.js` y la documentacion interactiva de Swagger en `/api-docs`.
6. Muestro el repositorio en GitHub y la pagina ya publicada en Vercel.
