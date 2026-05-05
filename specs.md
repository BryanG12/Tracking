# Product Requirements Document (PRD)
**Proyecto:** Sistema de Tracking de Documentos
**Documento:** `specs.md`

## 1. Visión General
El Sistema de Tracking de Documentos tiene como objetivo gestionar y auditar el ciclo de vida de las solicitudes internas y externas. Permite registrar tiempos de atención por etapa, cargar documentación de respaldo y enrutar las tareas entre diferentes unidades administrativas (Gerencia, Informática, RRHH, etc.), garantizando la trazabilidad mediante bitácoras detalladas.

## 2. Arquitectura Base
* **Frontend:** React (gestión de vistas basada en roles).
* **Backend:** API en .NET Core 10.
* **Base de Datos:** Relacional (almacenamiento de metadatos, paths y bitácoras).
* **Almacenamiento de Archivos:** Storage local en el servidor.

## 3. In-Scope (Dentro del Alcance)

### 3.1. Gestión de Permisos y Control de Acceso
* **RBAC (Role-Based Access Control):** El acceso a las vistas de React y opciones de menú estará restringido por los roles definidos en el sistema.
* **Delegación Temporal:** Capacidad de asignar un puesto temporal (ej. "Gerente en funciones") en la tabla `PerfilUsuario` a un usuario que cubre vacaciones o ausencias. Esto heredará los permisos de visualización y aprobación de la jefatura ausente.

### 3.2. Gestión de Datos, Ciclo de Vida y Almacenamiento
* **Almacenamiento Local:** Los documentos PDF se guardarán en un storage local gestionado por métodos del backend en .NET Core 10.
* **Referencias en Base de Datos:** La base de datos no almacenará binarios, únicamente el `path` absoluto o relativo del documento. El sistema leerá este path para renderizar el visor de documentos.
* **Política de Retención (Append-Only lógico):** Los archivos nunca se eliminan físicamente del storage. El sistema asume que existe capacidad escalable suficiente.
* **Corrección de Documentos:** Si un usuario sube un archivo incorrecto, no puede borrarlo directamente. Debe esperar a que el flujo sea rechazado en una etapa posterior. Al re-subir, se actualizará el `path` en el registro principal.
* **Bitácora Histórica:** Cada carga y actualización de `path` dejará un registro inmutable en una tabla de bitácora, permitiendo auditar cuántas veces y en qué momento se modificaron los adjuntos de una solicitud.

### 3.3. Flujo de Trabajo y Manejo de Concurrencia
* **Orquestación Centralizada en Recepción:** Recepción actúa como el nodo controlador para flujos paralelos. Es el único rol autorizado para hacer el "cierre" de la etapa de recolección de documentos múltiples.
* **Recordatorios de Unidades Pendientes:** La vista de la recepcionista incluirá alertas visuales o recordatorios indicando qué unidades (ej. Informática, RRHH) aún tienen cargas pendientes para una solicitud en curso.
* **Finalización por Unidad:** Cuando una unidad sube su documento, puede cambiar su estado interno a "Finalizado", lo cual registrará un *timestamp* (fecha y hora) de finalización de su tarea específica.
* **Actualización Post-Finalización:** Si una unidad marcó su tarea como "Finalizada" pero Recepción aún no ha cerrado el ciclo global, la unidad puede cargar un nuevo documento para corregir un error. Esto actualizará el `path` y registrará un nuevo *timestamp* de finalización.

## 4. Out-Scope (Fuera del Alcance)

* **Cloud Storage:** Integración con proveedores de nube (AWS S3, Azure Blob Storage) para la persistencia de archivos. Toda la infraestructura de archivos será local.
* **Eliminación Física (Hard Deletes):** Funcionalidad en el frontend o backend para que los usuarios borren definitivamente archivos PDF del disco del servidor.
* **Consolidación Automática de Flujos Paralelos:** El sistema no transicionará automáticamente el estado global de la solicitud cuando todas las unidades terminen; requerirá siempre la intervención manual de Recepción para validar y avanzar al siguiente paso.
* **Versionado de Archivos en Disco:** No se agregarán sufijos lógicos (`_v1`, `_v2`) al nombre del archivo físico ni se mantendrá un visor de versiones antiguas en la interfaz principal; la interfaz mostrará siempre el documento apuntado por el `path` actual, limitando la historia anterior solo a consultas de auditoría en base de datos.
* **Motor de Reglas de Delegación Automática:** No habrá programaciones automáticas de vacaciones en el sistema que deleguen roles sin intervención humana; la asignación del puesto "Gerente en funciones" será un proceso administrativo manual.