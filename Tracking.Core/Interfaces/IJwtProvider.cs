namespace Tracking.Core.Interfaces;

using Tracking.Core.Entities;

public interface IJwtProvider
{
    string Generate(Usuario usuario);
}
