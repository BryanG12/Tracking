namespace Tracking.Core.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

public interface IBandejaRepository
{
    Task<IEnumerable<dynamic>> GetPendientesPorUnidadAsync(int idUnidadDestino);
    Task<bool> ResolverAsignacionAsync(int idAsignacion, int idSolicitud, string pathArchivo, string comentario, int idUsuario);
}
