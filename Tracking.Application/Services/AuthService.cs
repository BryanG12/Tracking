namespace Tracking.Application.Services;

using System;
using System.Threading.Tasks;
using Tracking.Application.DTOs;
using Tracking.Core.Interfaces;

public class AuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IJwtProvider _jwtProvider;

    public AuthService(IUserRepository userRepository, IJwtProvider jwtProvider)
    {
        _userRepository = userRepository;
        _jwtProvider = jwtProvider;
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        var user = await _userRepository.GetByEmailAsync(request.CorreoDestinatario);
        if (user == null || !user.Activo)
        {
            throw new Exception("Usuario no encontrado o inactivo.");
        }

        var token = _jwtProvider.Generate(user);

        return new AuthResponse
        {
            Token = token,
            UsuarioId = user.Id,
            NombreApellido = user.NombreApellido
        };
    }
}
