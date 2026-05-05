namespace Tracking.Application.Services;
using System;
using System.IO;
using System.Threading.Tasks;
using Tracking.Application.DTOs;
using Tracking.Core.Entities;
using Tracking.Core.Interfaces;

public class SolicitudService
{
    private readonly ISolicitudRepository _repository;
    private readonly string _storagePath = Path.Combine(Directory.GetCurrentDirectory(), "Storage");

    public SolicitudService(ISolicitudRepository repository)
    {
        _repository = repository;
        if (!Directory.Exists(_storagePath))
        {
            Directory.CreateDirectory(_storagePath);
        }
    }

    public async Task<string> CrearSolicitudAsync(CrearSolicitudRequest request, int idUsuario)
    {
        string correlativo = await _repository.GenerateCorrelativoAsync();
        
        if (request.DocumentoPDF == null || request.DocumentoPDF.Length == 0)
            throw new Exception("El archivo PDF es obligatorio.");
            
        string fileName = $"{correlativo}_{Guid.NewGuid()}.pdf";
        string filePath = Path.Combine(_storagePath, fileName);
        
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await request.DocumentoPDF.CopyToAsync(stream);
        }

        var solicitud = new Solicitud
        {
            Correlativo = correlativo,
            FechaDocumento = request.FechaDocumento,
            FechaRecepcion = DateTime.Now,
            IdEntidad = request.IdEntidad,
            IdTipoSolicitud = request.IdTipoSolicitud,
            IdImportancia = request.IdImportancia,
            IdSensibilidad = request.IdSensibilidad,
            PosibleFechaVencimiento = request.PosibleFechaVencimiento,
            IdEstadoGlobal = 1 
        };

        await _repository.CrearSolicitudAsync(solicitud, request.UnidadesDestino, filePath, idUsuario);

        return correlativo;
    }
}
