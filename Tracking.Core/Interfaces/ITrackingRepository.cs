namespace Tracking.Core.Interfaces;
using System.Threading.Tasks;
using System.Collections.Generic;

public interface ITrackingRepository
{
    Task<dynamic> GetResumenKpiAsync();
    Task<dynamic> GetTimelineByCorrelativoAsync(string correlativo);
    Task<IEnumerable<dynamic>> GetBitacoraBySolicitudIdAsync(int solicitudId);
}
