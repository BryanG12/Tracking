namespace Tracking.Application.DTOs;
using Microsoft.AspNetCore.Http;
public class ResolverSolicitudRequest
{
    public int IdAsignacion { get; set; }
    public int IdSolicitud { get; set; }
    public IFormFile? DocumentoResolucion { get; set; }
    public string Comentario { get; set; } = string.Empty;
}
