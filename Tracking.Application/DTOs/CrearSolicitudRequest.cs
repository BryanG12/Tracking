namespace Tracking.Application.DTOs;
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Http;
public class CrearSolicitudRequest
{
    public DateTime FechaDocumento { get; set; }
    public int IdEntidad { get; set; }
    public int IdTipoSolicitud { get; set; }
    public int IdImportancia { get; set; }
    public int IdSensibilidad { get; set; }
    public DateTime? PosibleFechaVencimiento { get; set; }
    public List<int> UnidadesDestino { get; set; } = new();
    public IFormFile? DocumentoPDF { get; set; }
}
