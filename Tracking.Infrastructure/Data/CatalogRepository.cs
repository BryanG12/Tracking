namespace Tracking.Infrastructure.Data;

using Dapper;
using System.Collections.Generic;
using System.Threading.Tasks;
using Tracking.Core.Entities;
using Tracking.Core.Interfaces;

public class CatalogRepository : ICatalogRepository
{
    private readonly ISqlConnectionFactory _connectionFactory;

    public CatalogRepository(ISqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    private async Task<IEnumerable<Catalogo>> GetAllAsync(string tableName)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $"SELECT Id, Nombre FROM {tableName}";
        return await connection.QueryAsync<Catalogo>(sql);
    }

    public Task<IEnumerable<Catalogo>> GetTiposSolicitudAsync() => GetAllAsync("TiposSolicitud");
    public Task<IEnumerable<Catalogo>> GetImportanciasAsync() => GetAllAsync("Importancia");
    public Task<IEnumerable<Catalogo>> GetSensibilidadesAsync() => GetAllAsync("Sensibilidad");
    public Task<IEnumerable<Catalogo>> GetEstadosAsync() => GetAllAsync("Estados");
    public Task<IEnumerable<Catalogo>> GetEntidadesAsync() => GetAllAsync("Entidad");
}
