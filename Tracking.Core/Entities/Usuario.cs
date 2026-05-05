namespace Tracking.Core.Entities;

public class Usuario
{
    public int Id { get; set; }
    public string NombreApellido { get; set; } = string.Empty;
    public string CorreoDestinatario { get; set; } = string.Empty;
    public int CargoId { get; set; }
    public int EntidadId { get; set; }
    public int PuestoId { get; set; }
    public int TituloPersonalId { get; set; }
    public int? PuestoTemporalId { get; set; }
    public bool Activo { get; set; }
}
