namespace Tracking.Core.Interfaces;
using System.Threading.Tasks;
using Tracking.Core.Entities;
using System.Collections.Generic;
public interface ISolicitudRepository
{
    Task<string> GenerateCorrelativoAsync();
    Task<int> CrearSolicitudAsync(Solicitud solicitud, List<int> unidadesDestino, string pathArchivo, int idUsuarioCarga);
}
