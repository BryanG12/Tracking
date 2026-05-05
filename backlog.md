# Backlog del Sistema de Tracking de Documentos (MVP)

Este documento contiene las Historias de Usuario y Escenarios de Fallo validados para el desarrollo del MVP del sistema.

---

## 1. Historias de Usuario (Formato BDD Gherkin)

### HU01: Ingesta, Registro y Enrutamiento Inicial
**Como** Recepcionista  
**Quiero** registrar una nueva solicitud en el sistema adjuntando su documento digitalizado y asignándolo a una o varias unidades administrativas  
**Para que** inicie formalmente el flujo de tracking, se comiencen a medir los tiempos de atención y las unidades responsables sean notificadas.

* **Escenario: Registro exitoso y almacenamiento de path en .NET Core**
    * **Given** que la Recepcionista tiene un documento escaneado y los datos requeridos (fecha de documento, entidad, nivel de importancia)
    * **When** registra la solicitud y adjunta el archivo PDF a través de la interfaz
    * **Then** la API en .NET almacena el archivo físicamente en el storage local del servidor
    * **And** guarda únicamente la ruta (path) del archivo en la base de datos relacional
    * **And** el sistema registra la fecha y hora exacta de recepción para iniciar el tracking
    * **And** la solicitud queda disponible en la bandeja de entrada de la(s) unidad(es) asignada(s).

### HU02: Resolución de Unidad y Carga Inmutable (Append-Only)
**Como** Usuario de Unidad Administrativa (Ej. Revisor / Informática)  
**Quiero** revisar la solicitud asignada, cargar mi documento de resolución y marcar mi tarea como finalizada  
**Para que** quede registrado mi tiempo de atención y el flujo pueda retornar a Recepción para su evaluación final.

* **Escenario: Finalización de tarea departamental con carga de respaldo**
    * **Given** que una unidad administrativa tiene una solicitud asignada en estado pendiente
    * **When** el usuario carga un documento de resolución y marca la etapa como finalizada
    * **Then** el sistema registra el *timestamp* exacto de finalización exclusivo para esa unidad
    * **And** actualiza el registro apuntando al nuevo path del documento en la base de datos.

* **Escenario: Corrección de documento cargado antes del cierre global**
    * **Given** que la unidad administrativa marcó su tarea como finalizada
    * **But** la Recepción aún no ha cerrado el ciclo global
    * **When** el usuario sube un archivo corregido para reemplazar el anterior
    * **Then** el sistema actualiza el path del documento activo en la base de datos
    * **And** crea un nuevo registro inmutable en la tabla de bitácora con la actualización
    * **And** mantiene intacto el archivo físico anterior en el servidor local.

### HU03: Orquestación Centralizada y Cierre Global
**Como** Recepcionista  
**Quiero** visualizar el estado y los documentos de todas las unidades involucradas en un flujo paralelo  
**Para que** pueda validar las resoluciones de forma manual y ejecutar el cierre global de la solicitud.

* **Escenario: Consolidación manual de un flujo finalizado**
    * **Given** que todas las unidades requeridas han marcado sus tareas como finalizadas
    * **When** la Recepcionista aprueba las respuestas y ejecuta la acción de finalizar todo el proceso
    * **Then** el sistema cambia el estado global de la solicitud a "Finalizado"
    * **And** registra el tiempo total transcurrido desde el ingreso hasta el cierre.

---

## 2. Casos de Borde y Escenarios de Fallo (Edge Cases)

### EC01: Validación de Integridad en el Registro
**Escenario: Registro fallido por datos obligatorios nulos**
* **Given** que la Recepcionista se encuentra en el formulario de "Nueva Solicitud"
* **When** intenta guardar la solicitud sin adjuntar un archivo PDF o dejando campos nulos
* **Then** el sistema muestra un error de validación en el frontend
* **And** bloquea la petición hacia la API para evitar registros incompletos en SQL Server.

### EC02: Control de Flujos Paralelos Pendientes
**Escenario: Bloqueo de cierre global prematuro**
* **Given** una solicitud que requiere respuesta de múltiples unidades (ej. Informática y RRHH)
* **And** la unidad de RRHH aún no ha subido su resolución (estado Pendiente)
* **When** la Recepcionista intenta ejecutar la acción de "Finalizar Proceso"
* **Then** el sistema deniega la acción y resalta visualmente las unidades que faltan por completar su tarea
* **And** el estado global de la solicitud permanece como "En Proceso".
