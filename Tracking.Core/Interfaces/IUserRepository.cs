namespace Tracking.Core.Interfaces;

using Tracking.Core.Entities;
using System.Threading.Tasks;

public interface IUserRepository
{
    Task<Usuario?> GetByEmailAsync(string email);
}
