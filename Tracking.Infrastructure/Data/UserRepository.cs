namespace Tracking.Infrastructure.Data;

using Dapper;
using System.Threading.Tasks;
using Tracking.Core.Entities;
using Tracking.Core.Interfaces;

public class UserRepository : IUserRepository
{
    private readonly ISqlConnectionFactory _connectionFactory;

    public UserRepository(ISqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    public async Task<Usuario?> GetByEmailAsync(string email)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = "SELECT * FROM PerfilUsuario WHERE CorreoDestinatario = @Email";
        return await connection.QuerySingleOrDefaultAsync<Usuario>(sql, new { Email = email });
    }
}
