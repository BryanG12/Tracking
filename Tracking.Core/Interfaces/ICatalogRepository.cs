namespace Tracking.Core.Interfaces;

using Tracking.Core.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

public interface ICatalogRepository
{
    Task<IEnumerable<Catalogo>> GetTiposSolicitudAsync();
    Task<IEnumerable<Catalogo>> GetImportanciasAsync();
    Task<IEnumerable<Catalogo>> GetSensibilidadesAsync();
    Task<IEnumerable<Catalogo>> GetEstadosAsync();
    Task<IEnumerable<Catalogo>> GetEntidadesAsync();
}
