namespace Tracking.Application.DTOs;

public class AuthResponse
{
    public string Token { get; set; } = string.Empty;
    public int UsuarioId { get; set; }
    public string NombreApellido { get; set; } = string.Empty;
}
