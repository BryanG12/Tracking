namespace Tracking.API.Controllers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System;
using System.Security.Claims;
using Tracking.Application.Services;
using Tracking.Application.DTOs;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class BandejaController : ControllerBase
{
    private readonly BandejaService _bandejaService;

    public BandejaController(BandejaService bandejaService)
    {
        _bandejaService = bandejaService;
    }

    [HttpGet("pendientes")]
    public async Task<IActionResult> GetPendientes()
    {
        try {
            var entidadIdString = User.FindFirstValue("EntidadId");
            int unidadId = string.IsNullOrEmpty(entidadIdString) ? 1 : int.Parse(entidadIdString);
            
            var items = await _bandejaService.GetPendientesPorUnidadAsync(unidadId);
            return Ok(items);
        } catch (Exception ex) {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("resolver")]
    public async Task<IActionResult> Resolver([FromForm] ResolverSolicitudRequest request)
    {
        try {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            int userId = string.IsNullOrEmpty(userIdString) ? 1 : int.Parse(userIdString);

            var success = await _bandejaService.ResolverSolicitudAsync(request, userId);
            return Ok(new { success, message = "Resuelto correctamente" });
        } catch (Exception ex) {
            return BadRequest(new { message = ex.Message });
        }
    }
}
