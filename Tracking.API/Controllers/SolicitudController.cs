namespace Tracking.API.Controllers;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System;
using Tracking.Application.DTOs;
using Tracking.Application.Services;
using System.Security.Claims;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class SolicitudController : ControllerBase
{
    private readonly SolicitudService _solicitudService;

    public SolicitudController(SolicitudService solicitudService)
    {
        _solicitudService = solicitudService;
    }

    [HttpPost]
    public async Task<IActionResult> CrearSolicitud([FromForm] CrearSolicitudRequest request)
    {
        try
        {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            int userId = string.IsNullOrEmpty(userIdString) ? 1 : int.Parse(userIdString);

            var correlativo = await _solicitudService.CrearSolicitudAsync(request, userId);
            return Ok(new { correlativo, mensaje = "Solicitud creada exitosamente." });
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
