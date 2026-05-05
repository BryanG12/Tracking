namespace Tracking.Application.Services;
using System;
using System.IO;
using System.Threading.Tasks;
using System.Collections.Generic;
using Tracking.Application.DTOs;
using Tracking.Core.Interfaces;

public class BandejaService
{
    private readonly IBandejaRepository _repository;
    private readonly string _storagePath = Path.Combine(Directory.GetCurrentDirectory(), "Storage");

    public BandejaService(IBandejaRepository repository)
    {
        _repository = repository;
    }

    public Task<IEnumerable<dynamic>> GetPendientesPorUnidadAsync(int unidadId) => _repository.GetPendientesPorUnidadAsync(unidadId);

    public async Task<bool> ResolverSolicitudAsync(ResolverSolicitudRequest request, int idUsuario)
    {
        if (request.DocumentoResolucion == null || request.DocumentoResolucion.Length == 0)
            throw new Exception("El archivo de resolución PDF es obligatorio.");

        string fileName = $"RES_{request.IdSolicitud}_{Guid.NewGuid()}.pdf";
        string filePath = Path.Combine(_storagePath, fileName);
        
        if (!Directory.Exists(_storagePath))
            Directory.CreateDirectory(_storagePath);
            
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await request.DocumentoResolucion.CopyToAsync(stream);
        }

        return await _repository.ResolverAsignacionAsync(request.IdAsignacion, request.IdSolicitud, filePath, request.Comentario, idUsuario);
    }
}
