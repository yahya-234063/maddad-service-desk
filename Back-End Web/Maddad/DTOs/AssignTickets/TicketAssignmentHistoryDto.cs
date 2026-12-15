using System.ComponentModel.DataAnnotations;

namespace Maddad.DTOs.AssignTickets
{
    public record TicketAssignmentHistoryDto(
      int AssignmentId,
      string TechnicianName,
      DateTime AssignedAt,
      DateTime? UnassignedAt  
    );
}
 