# ExamenFinal - CRUD Vehículos

Estructura mínima creada para un CRUD de vehículos usando Express, EJS y MySQL (mysql2).

Pasos rápidos:

1. Copiar/crear la base de datos y la tabla `vehiculo` (ejemplo):

```sql
CREATE DATABASE IF NOT EXISTS examenfinal;
USE examenfinal;

CREATE TABLE IF NOT EXISTS vehiculo (
  id INT AUTO_INCREMENT PRIMARY KEY,
  placa VARCHAR(50),
  marca VARCHAR(100),
  modelo VARCHAR(100),
  anio VARCHAR(10)
);
```

2. Crear un archivo `.env` en la raíz con tus credenciales:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=examenfinal
PORT=3000
```

3. Instalar dependencias:

```powershell
npm install
```

4. Ejecutar la app:

```powershell
node index.js
```

Luego visita http://localhost:3000
