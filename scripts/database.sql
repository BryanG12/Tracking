-- Scripts de creación de base de datos para Sistema de Tracking de Documentos

CREATE DATABASE TrackingDB;
GO
USE TrackingDB;
GO

-- Catálogos de Personal y Estructura
CREATE TABLE Cargo (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL
);

CREATE TABLE Entidad (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(150) NOT NULL
);

CREATE TABLE Puesto (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL
);

CREATE TABLE TituloPersonal (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);

-- Tabla de Usuario Perfil (Proporcionada en analisis-inicial.txt)
CREATE TABLE PerfilUsuario
(
    Id                   int identity
        constraint PK_Correo_Id
            primary key,
    NombreApellido       varchar(150)                        not null,
    CorreoDestinatario   varchar(75)                         not null,
    CargoId              int
        constraint FK_Correo_Cargo_Cargo_Id
            references Cargo,
    FechaCreacion        datetime
        constraint DF_Correo_FechaCreacion default getdate() not null,
    UsuarioCreacion      int                                 not null,
    Activo               bit
        constraint DF_Correo_Activo default 1                not null,
    FechaModificacion    datetime,
    UsuarioModificacion  int,
    FechaDesactivacion   datetime,
    UsuarioDesactivacion int,
    TipoCorreo           char
        constraint UK_Correo_TipoCorreo
            check ([TipoCorreo] = 'E' OR [TipoCorreo] = 'I'),
    EntidadId            int                                 not null
        constraint FK_PerfilUsuario_EntidadId_Entidad_Id
            references Entidad,
    UsuarioId            int                                 not null,
    PuestoId             int
        constraint FK_PerfilUsuario_PuestoId_Puesto_Id
            references Puesto,
    TituloPersonalId     int                                 not null
        constraint FK_PerfilUsuario_PerfilUsuarioId_TituloPersonal_Id
            references TituloPersonal,
    
    -- Manejo temporal de puesto ("Gerente en funciones")
    PuestoTemporalId     int NULL
        constraint FK_PerfilUsuario_PuestoTemporalId_Puesto_Id
            references Puesto
);

-- Catálogos del Sistema
CREATE TABLE TiposSolicitud (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL
);

CREATE TABLE Importancia (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);

CREATE TABLE Sensibilidad (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);

CREATE TABLE Estados (
    Id INT IDENTITY PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);

-- Inserción de estados básicos
INSERT INTO Estados (Nombre) VALUES ('En Proceso'), ('Pendiente'), ('Finalizado'), ('Rechazado');

-- Tablas Principales
CREATE TABLE Solicitudes (
    Id INT IDENTITY PRIMARY KEY,
    Correlativo VARCHAR(20) NOT NULL UNIQUE, -- Ej: DI-001-2025
    FechaDocumento DATE NOT NULL,
    FechaRecepcion DATETIME NOT NULL,
    IdEntidad INT NOT NULL REFERENCES Entidad(Id),
    IdTipoSolicitud INT NOT NULL REFERENCES TiposSolicitud(Id),
    IdImportancia INT NOT NULL REFERENCES Importancia(Id),
    IdSensibilidad INT NOT NULL REFERENCES Sensibilidad(Id),
    PosibleFechaVencimiento DATE NULL,
    IdEstadoGlobal INT NOT NULL REFERENCES Estados(Id) DEFAULT 1, -- 1: En Proceso
    FechaCierreGlobal DATETIME NULL
);

CREATE TABLE Documentos (
    Id INT IDENTITY PRIMARY KEY,
    IdSolicitud INT NOT NULL REFERENCES Solicitudes(Id),
    PathArchivo VARCHAR(500) NOT NULL,
    EsPrincipal BIT NOT NULL DEFAULT 0,
    IdUnidadOrigen INT NULL REFERENCES Entidad(Id),
    FechaCarga DATETIME NOT NULL DEFAULT GETDATE(),
    IdUsuarioCarga INT NOT NULL REFERENCES PerfilUsuario(Id)
);

CREATE TABLE Asignaciones (
    Id INT IDENTITY PRIMARY KEY,
    IdSolicitud INT NOT NULL REFERENCES Solicitudes(Id),
    IdUnidadDestino INT NOT NULL REFERENCES Entidad(Id),
    FechaAsignacion DATETIME NOT NULL DEFAULT GETDATE(),
    FechaLectura DATETIME NULL,
    FechaFinalizacion DATETIME NULL,
    IdEstado INT NOT NULL REFERENCES Estados(Id) DEFAULT 2 -- 2: Pendiente
);

CREATE TABLE Bitacora (
    Id INT IDENTITY PRIMARY KEY,
    IdSolicitud INT NOT NULL REFERENCES Solicitudes(Id),
    Accion VARCHAR(255) NOT NULL,
    Fecha DATETIME NOT NULL DEFAULT GETDATE(),
    IdUsuario INT NOT NULL REFERENCES PerfilUsuario(Id),
    PathInvolucrado VARCHAR(500) NULL,
    Comentario VARCHAR(MAX) NULL
);
