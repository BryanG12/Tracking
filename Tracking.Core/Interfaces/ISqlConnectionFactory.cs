namespace Tracking.Core.Interfaces;
using System.Data;

public interface ISqlConnectionFactory
{
    IDbConnection CreateConnection();
}
