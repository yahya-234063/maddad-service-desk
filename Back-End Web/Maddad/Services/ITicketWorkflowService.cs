using Maddad.Common;
using Maddad.DTOs.AssignTickets;
using Maddad.DTOs.Tickets;
using Maddad.DTOs.TicketStatusHistory;

namespace Maddad.Services
{
    public interface ITicketWorkflowService
    {
        Task<PagedResult<TicketDto>> GetTicketsAsync(GetTicketsParams param);
        Task<TicketSummaryDto> GetSummaryAsync();
        Task<Result<bool>> AssignTicketAsync(int ticketId, int adminId, AssignTicketDto dto);

        Task<Result<List<TicketAssignmentHistoryDto>>> GetTicketAssignmetsAsync(int ticketId);
        Task<Result<List<TicketStatusHistoryDto>>>  GetTicketStatusHistoryAsync(int ticketId);

    }
}
