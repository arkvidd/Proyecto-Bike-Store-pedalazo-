# Bike Store Backend

Node.js + Express + MySQL backend designed to work with your provided frontend.

## Endpoints (summary)

Auth:
- POST /auth/register  -> registrar usuario (nombre, apellido, cedula, correo, telefono, contraseña, id_rol)
- POST /auth/login     -> iniciar sesión (correo, contraseña) -> devuelve token JWT

Usuarios:
- GET /usuarios -> lista usuarios
- GET /usuarios/:id -> usuario por id
- PUT /usuarios/:id -> actualizar usuario
- DELETE /usuarios/:id -> eliminar

Categorias:
- GET /categorias
- GET /categorias/:id

Productos:
- GET /productos
- GET /productos/:id
- POST /productos -> crear (soporta imagen en base64 o multipart form-data)
- PUT /productos/:id
- DELETE /productos/:id

Ventas:
- POST /ventas -> crear venta con detalle
- GET /ventas -> lista ventas
- GET /ventas/:id -> venta con detalle

Detalle venta:
- GET /detalle_venta?ventaId=ID

## Quick setup

1. Copia `.env.example` a `.env` y ajusta credenciales.
2. Ejecuta `npm install`.
3. Importa `init.sql` en tu MySQL (crea la bd y tablas con los datos de ejemplo).
4. Ejecuta `npm run dev` o `npm start`.
5. Conecta tu frontend (si subiste `FrontEnd.rar`, está en `/mnt/data/FrontEnd.rar` del entorno).

Notes:
- Passwords are hashed on registration. If you import the sample SQL that contains plain passwords, either re-register those users through the API or run the `hash_passwords.sql` helper (instructions included).
