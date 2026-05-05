namespace Tracking.Application.Services;
using System.Threading.Tasks;
using System.Linq;
using Tracking.Application.DTOs;
using Tracking.Core.Interfaces;

public class TrackingService
{
    private readonly ITrackingRepository _repository;

    public TrackingService(ITrackingRepository repository)
    {
        _repository = repository;
    }

    public async Task<ResumenKpiDto> GetKpisAsync()
    {
        var data = await _repository.GetResumenKpiAsync();
        if (data == null) return new ResumenKpiDto();
        return new ResumenKpiDto
        {
            Pendientes = data.Pendientes,
            EnProceso = data.EnProceso,
            FinalizadasMes = data.FinalizadasMes
        };
    }

    public async Task<TrackingTimelineDto?> GetTimelineAsync(string correlativo)
    {
        var sol = await _repository.GetTimelineByCorrelativoAsync(correlativo);
        if (sol == null) return null;

        var bitacora = await _repository.GetBitacoraBySolicitudIdAsync((int)sol.Id);
        
        var dto = new TrackingTimelineDto
        {
            Correlativo = sol.Correlativo,
            EstadoGlobal = sol.EstadoGlobal,
            FechaRecepcion = sol.FechaRecepcion,
            FechaCierreGlobal = sol.FechaCierreGlobal
        };

        foreach (var b in bitacora)
        {
            dto.Historial.Add(new BitacoraDto
            {
                Fecha = b.Fecha,
                Accion = b.Accion,
                Comentario = b.Comentario,
                Usuario = b.Usuario
            });
        }

        return dto;
    }
}
