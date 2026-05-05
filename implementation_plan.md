# Plan de Implementación: Sistema de Tracking de Documentos (Correspondencia)

Este plan de implementación detalla la arquitectura, fases de desarrollo y componentes necesarios para construir el Sistema de Tracking de Documentos, basándose en los requerimientos recopilados en `specs.md`, `drp.md`, `backlog.md`, `respuesta.md` y `analisis-inicial.txt`.

## User Review Required

> [!IMPORTANT]
> **Aprobación del Plan:** Por favor, revisa las fases propuestas y la arquitectura. Una vez aprobado este plan, comenzaremos con la ejecución (creación del proyecto base, configuración de la base de datos, etc.).

> [!NOTE]
> **Base de Datos:** Se asume el uso de SQL Server como base de datos relacional, dado que se menciona en los documentos (ej. EC01 en `backlog.md`). ¿Confirmas que utilizaremos SQL Server?

## Open Questions

> [!WARNING]
> 1. **Framework Frontend:** Para React, ¿prefieres utilizar un framework como Vite o Next.js, o Create React App clásico? (Se recomienda Vite para mayor velocidad).
> 2. **Autenticación:** Dado que se menciona RBAC (Role-Based Access Control) y permisos, ¿cómo se manejará la autenticación (ej. JWT, Active Directory, Identity de .NET Core)?
> 3. **ORM Backend:** Para el backend en .NET Core 10, ¿utilizaremos Entity Framework Core (Code-First o Database-First) o Dapper?

## Arquitectura y Stack Tecnológico

*   **Frontend:** React (gestión de vistas basada en roles).
*   **Backend:** API REST en .NET Core 10.
*   **Base de Datos:** SQL Server (relacional, almacenamiento de metadatos, paths y bitácoras).
*   **Almacenamiento:** Storage local en el servidor (Append-Only lógico, sin borrado físico).

---

## Fases de Desarrollo

### Fase 1: Configuración Inicial e Infraestructura (Foundation)

Esta fase se centrará en inicializar los repositorios y la base de datos.

*   **1.1. Inicialización del Backend:**
    *   Crear solución y proyecto Web API en .NET Core 10.
    *   Configurar conexión a la base de datos y Storage Local.
    *   Implementar middleware de manejo de errores y logging.
*   **1.2. Inicialización del Frontend:**
    *   Crear proyecto React (ej. Vite + React + TypeScript).
    *   Configurar enrutamiento (`react-router-dom`).
    *   Configurar sistema de diseño base (paleta de colores: Deep blue `#0D3B66`, tipografía, componentes UI compartidos).
*   **1.3. Diseño y Creación de Base de Datos:**
    *   Crear tablas para RBAC: `Roles`, `Usuarios`, `PerfilUsuario` (con delegación), `Cargo`, `Entidad`, `Puesto`.
    *   Crear tablas de catálogos: `TiposSolicitud`, `Importancia`, `Sensibilidad`, `Estados`.
    *   Crear tablas principales: `Solicitudes`, `Documentos` (paths), `Bitacora`, `Asignaciones` (tracking de tiempos y etapas).

### Fase 2: Módulo de Seguridad y Catálogos

*   **2.1. Backend (Seguridad):**
    *   Endpoints de autenticación y generación de JWT.
    *   Implementación de roles y permisos (Authorization policies).
    *   Lógica para delegación temporal ("Gerente en funciones").
*   **2.2. Backend (Catálogos):**
    *   Endpoints CRUD para catálogos del sistema.
*   **2.3. Frontend (Seguridad y Menús):**
    *   Pantalla de Login.
    *   Context/State para manejar la sesión y rol del usuario.
    *   Menú de navegación dinámico basado en RBAC.

### Fase 3: Ingesta y Registro (HU01)

Implementación del registro inicial por parte de la Recepcionista.

*   **3.1. Backend:**
    *   Servicio de guardado de archivos PDF en storage local (generación de path seguro).
    *   Endpoint para crear nueva `Solicitud` y sus metadatos (fecha, entidad, importancia, correlativo anual autogenerado ej. `DI-001-2025`).
    *   Enrutamiento: Creación de registros en tabla `Asignaciones` para las unidades destino.
*   **3.2. Frontend:**
    *   Formulario de "Nueva Solicitud" para Recepción.
    *   Componente de carga de archivos (File Upload).
    *   Validación de integridad (campos requeridos, archivo obligatorio).

### Fase 4: Bandeja de Trabajo, Trazabilidad y Carga de Resolución (HU02)

Flujo de trabajo para las Unidades Administrativas y Gerencia.

*   **4.1. Backend:**
    *   Endpoints para consultar bandejas de entrada por rol/usuario.
    *   Endpoint para registrar lectura de documento (iniciar temporizador).
    *   Endpoint para cargar documento de resolución (actualizar path, registrar timestamp de finalización y escribir en `Bitacora` inmutable).
*   **4.2. Frontend:**
    *   Dashboard / Bandeja de entrada con indicadores visuales (SLA, pendientes).
    *   Vista de Detalle de Solicitud (Visualizador de PDF integrado).
    *   Panel de acciones: Agregar comentario, adjuntar archivo, finalizar etapa.

### Fase 5: Orquestación, Cierre Global y Tracking (HU03)

Control final por parte de Recepción y visualización general de la bitácora.

*   **5.1. Backend:**
    *   Endpoint para visualización de estado global de un flujo paralelo.
    *   Validación de cierre: Prevenir cierre si hay unidades pendientes.
    *   Endpoint para ejecutar "Cierre Global" y calcular tiempo total transcurrido.
    *   Endpoint para consultar el Tracking completo (bitácora histórica) de una solicitud.
*   **5.2. Frontend:**
    *   Vista de consolidación para Recepción (alertas de unidades pendientes).
    *   Botón/Acción de "Aprobar y Finalizar Proceso".
    *   Vista de Tracking (Línea de tiempo / Timeline mostrando cada etapa, usuario, tiempos y cambios de documentos).

---

## Verification Plan

### Automated Tests
*   Pruebas unitarias en el backend para la generación de correlativos.
*   Pruebas de los servicios de subida de archivos (asegurar validaciones y generación de path).
*   Pruebas de persistencia en la bitácora (asegurar que es append-only y las actualizaciones generan nuevos registros).

### Manual Verification
*   **Flujo HU01:** Login como Recepcionista, cargar un PDF, llenar metadatos obligatorios y verificar que se genera el ID correcto (ej. DI-001-2025) y aparece en la DB el path.
*   **Flujo HU02:** Login como Unidad Administrativa, abrir solicitud (verificar inicio de tiempo), subir resolución y dar finalizar. Resubir documento antes del cierre y verificar que en DB hay un nuevo registro en bitácora.
*   **Flujo HU03:** Verificar que el sistema bloquea a Recepción de cerrar globalmente si una unidad no ha terminado. Una vez terminen, realizar cierre manual y verificar tiempo total.
*   **Roles:** Verificar que la asignación del puesto "Gerente en funciones" permita a un usuario ver documentos de gerencia temporalmente.
