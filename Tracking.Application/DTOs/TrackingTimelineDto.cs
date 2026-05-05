namespace Tracking.Application.DTOs;
using System;
using System.Collections.Generic;

public class ResumenKpiDto
{
    public int Pendientes { get; set; }
    public int EnProceso { get; set; }
    public int FinalizadasMes { get; set; }
}

public class TrackingTimelineDto
{
    public string Correlativo { get; set; } = string.Empty;
    public string EstadoGlobal { get; set; } = string.Empty;
    public DateTime FechaRecepcion { get; set; }
    public DateTime? FechaCierreGlobal { get; set; }
    public List<BitacoraDto> Historial { get; set; } = new();
}

public class BitacoraDto
{
    public DateTime Fecha { get; set; }
    public string Accion { get; set; } = string.Empty;
    public string Usuario { get; set; } = string.Empty;
    public string Comentario { get; set; } = string.Empty;
}
