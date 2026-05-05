namespace Tracking.API.Controllers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Tracking.Application.Services;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TrackingController : ControllerBase
{
    private readonly TrackingService _trackingService;

    public TrackingController(TrackingService trackingService)
    {
        _trackingService = trackingService;
    }

    [HttpGet("kpis")]
    public async Task<IActionResult> GetKpis() => Ok(await _trackingService.GetKpisAsync());

    [HttpGet("timeline/{correlativo}")]
    public async Task<IActionResult> GetTimeline(string correlativo)
    {
        var result = await _trackingService.GetTimelineAsync(correlativo);
        if (result == null) return NotFound(new { message = "Correlativo no encontrado." });
        return Ok(result);
    }
}
