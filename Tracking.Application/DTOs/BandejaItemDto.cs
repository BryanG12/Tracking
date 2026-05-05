namespace Tracking.Application.DTOs;
using System;
public class BandejaItemDto
{
    public int IdAsignacion { get; set; }
    public int IdSolicitud { get; set; }
    public string Correlativo { get; set; } = string.Empty;
    public DateTime FechaDocumento { get; set; }
    public DateTime FechaRecepcion { get; set; }
    public string Estado { get; set; } = string.Empty;
    public DateTime FechaAsignacion { get; set; }
}
