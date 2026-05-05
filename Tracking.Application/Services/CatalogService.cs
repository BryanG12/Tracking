namespace Tracking.Application.Services;

using System.Collections.Generic;
using System.Threading.Tasks;
using Tracking.Core.Entities;
using Tracking.Core.Interfaces;

public class CatalogService
{
    private readonly ICatalogRepository _repository;

    public CatalogService(ICatalogRepository repository)
    {
        _repository = repository;
    }

    public Task<IEnumerable<Catalogo>> GetTiposSolicitudAsync() => _repository.GetTiposSolicitudAsync();
    public Task<IEnumerable<Catalogo>> GetImportanciasAsync() => _repository.GetImportanciasAsync();
    public Task<IEnumerable<Catalogo>> GetSensibilidadesAsync() => _repository.GetSensibilidadesAsync();
    public Task<IEnumerable<Catalogo>> GetEstadosAsync() => _repository.GetEstadosAsync();
    public Task<IEnumerable<Catalogo>> GetEntidadesAsync() => _repository.GetEntidadesAsync();
}
