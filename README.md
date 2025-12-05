# Backend de CrediCoop

Este es el backend para la aplicación CrediCoop, construido con Node.js, Express y Supabase.

## Instalación

1. Instalar dependencias:
   ```
   npm install
   ```

2. Configurar variables de entorno:
   - Copiar `.env` y ajustar las credenciales de Supabase si es necesario.

## Ejecutar el servidor

```
npm start
```

El servidor correrá en `http://localhost:3000` por defecto.

## Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión con email y password.

### Socios
- `GET /api/socios` - Obtener todos los socios.
- `POST /api/socios` - Crear un nuevo socio (requiere nombre, email, telefono).
- `PUT /api/socios/:id` - Actualizar un socio por ID.
- `DELETE /api/socios/:id` - Eliminar un socio por ID.

### Préstamos
- `GET /api/prestamos` - Obtener todos los préstamos.
- `POST /api/prestamos` - Crear un nuevo préstamo (requiere socio_id, monto, tasa_interes, plazo).
- `PUT /api/prestamos/:id` - Actualizar un préstamo por ID.
- `DELETE /api/prestamos/:id` - Eliminar un préstamo por ID.

## Base de datos

La base de datos está alojada en Supabase. Las tablas `socios` y `prestamos` ya están creadas.

URL de Supabase: https://qwsvdkrboxjrgckqxsto.supabase.co