# Guía de Arranque y Despliegue del Sistema de Tracking

Esta guía documenta el paso a paso para configurar, arrancar en modo desarrollo, realizar pruebas y empaquetar para producción ambos proyectos (Backend en .NET 10 y Frontend en React).

---

## 1. Requisitos Previos
Asegúrate de tener instalado en tu máquina:
- **.NET 10 SDK**
- **Node.js** (versión 18 o superior) y **npm**
- **SQL Server** (LocalDB, Express o Standard)
- Editor de código (Ej. Visual Studio Code o Visual Studio 2022)

---

## 2. Configuración de Base de Datos (SQL Server)
Antes de iniciar los servicios, debes preparar la base de datos:
1. Abre tu gestor de base de datos (SQL Server Management Studio o Azure Data Studio).
2. Ejecuta el script maestro que se encuentra en la ruta:
   ```bash
   scripts/database.sql
   ```
3. Dirígete al proyecto de la API en la ruta `Tracking.API/appsettings.json`.
4. Verifica y ajusta tu **Cadena de Conexión** (`DefaultConnection`) para que apunte a tu servidor local de SQL. Por ejemplo:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost;Database=TrackingDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```

*(Nota: Si no conectas la BD, la API entrará automáticamente en modo "Mock" (datos simulados) permitiendo que el Frontend siga operando sin fallar).*

---

## 3. Arranque del Backend (.NET Core 10 API)

Abre una terminal y colócate en la raíz del proyecto.

### Modo Desarrollo (Hot Reload)
Usa el comando `watch run` para que el servidor se recargue automáticamente si haces cambios en el código C#:
```bash
cd Tracking.API
dotnet watch run
```
* Una vez iniciado, puedes probar los endpoints y explorar la documentación Swagger en tu navegador: `https://localhost:7157/swagger` (el puerto puede variar, fíjate en la consola).

### Ejecutar Pruebas
Si posteriormente agregas proyectos de test (ej. `Tracking.Tests`), puedes correrlos desde la raíz con:
```bash
dotnet test
```

### Build para Producción
Para compilar y empaquetar el backend de cara a un servidor productivo (como IIS o un contenedor Linux):
```bash
cd Tracking.API
dotnet publish -c Release -o ./publish
```
* Los binarios listos para producción quedarán dentro de la carpeta `/publish`.

---

## 4. Arranque del Frontend (React + Vite)

Abre otra pestaña en tu terminal.

### Modo Desarrollo
1. Entra a la carpeta del cliente e instala las dependencias (solo la primera vez o si agregas paquetes nuevos):
   ```bash
   cd client
   npm install --legacy-peer-deps
   ```
2. Levanta el servidor de Vite con carga rápida:
   ```bash
   npm run dev
   ```
* El frontend estará accesible normalmente en: `http://localhost:5173`. 
* *(Si tu backend corre en un puerto diferente al `7157`, asegúrate de cambiar la URL en `client/src/api/axios.ts`).*

### Ejecutar Pruebas (Linting y Typescript)
Para asegurarte de que el código no tenga errores de tipeo o formato:
```bash
cd client
npm run lint
```

### Build para Producción
Para minimizar, ofuscar y generar los archivos estáticos HTML/CSS/JS de React:
```bash
cd client
npm run build
```
Esto creará una carpeta llamada `/dist`. Puedes previsualizar cómo quedó el empaquetado de producción ejecutando:
```bash
npm run preview
```
* La carpeta `/dist` es la que debes subir a tu servidor web (Ej. Nginx, Apache, Azure Static Web Apps, o IIS).

---

## 5. Resumen de Puertos por Defecto
- **Frontend (React):** `http://localhost:5173`
- **Backend (API):** `https://localhost:7157` (Swagger en `/swagger`)
- **Base de Datos:** Puerto estándar SQL `1433`
