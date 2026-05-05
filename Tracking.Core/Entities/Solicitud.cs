namespace Tracking.Core.Entities;
using System;
public class Solicitud
{
    public int Id { get; set; }
    public string Correlativo { get; set; } = string.Empty;
    public DateTime FechaDocumento { get; set; }
    public DateTime FechaRecepcion { get; set; }
    public int IdEntidad { get; set; }
    public int IdTipoSolicitud { get; set; }
    public int IdImportancia { get; set; }
    public int IdSensibilidad { get; set; }
    public DateTime? PosibleFechaVencimiento { get; set; }
    public int IdEstadoGlobal { get; set; }
    public DateTime? FechaCierreGlobal { get; set; }
}
