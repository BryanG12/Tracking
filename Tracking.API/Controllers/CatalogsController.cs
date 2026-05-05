namespace Tracking.API.Controllers;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Tracking.Application.Services;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class CatalogsController : ControllerBase
{
    private readonly CatalogService _catalogService;

    public CatalogsController(CatalogService catalogService)
    {
        _catalogService = catalogService;
    }

    [HttpGet("tipos-solicitud")]
    public async Task<IActionResult> GetTiposSolicitud() => Ok(await _catalogService.GetTiposSolicitudAsync());

    [HttpGet("importancias")]
    public async Task<IActionResult> GetImportancias() => Ok(await _catalogService.GetImportanciasAsync());

    [HttpGet("sensibilidades")]
    public async Task<IActionResult> GetSensibilidades() => Ok(await _catalogService.GetSensibilidadesAsync());

    [HttpGet("estados")]
    public async Task<IActionResult> GetEstados() => Ok(await _catalogService.GetEstadosAsync());

    [HttpGet("entidades")]
    public async Task<IActionResult> GetEntidades() => Ok(await _catalogService.GetEntidadesAsync());
}
