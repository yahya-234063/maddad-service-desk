using Maddad.Common;
using Maddad.DTOs.AssignTickets;
using Maddad.DTOs.Tickets;
using Maddad.DTOs.TicketStatusHistory;
using Maddad.Models;
using Microsoft.EntityFrameworkCore;

namespace Maddad.Services
{
    public class TicketWorkflowService : ITicketWorkflowService
    {

        public readonly MaddadContext _context;
        public TicketWorkflowService(MaddadContext context)
        {
            _context = context;
        }
        public enum TicketStatus
        {
    	    Open = 1,
       	    Assigned = 2,
	        InProgress = 3,
	        Resolved  =4 ,
	        Closed = 5,
	        Canceled = 6
        }
        public async Task<PagedResult<TicketDto>> GetTicketsAsync(GetTicketsParams param)
        {
            var query = _context.Tickets.AsNoTracking();

            if(!string.IsNullOrWhiteSpace(param.Search))
                query= query.Where(t=>t.TicketNumber.Contains(param.Search)||t.Title.Contains(param.Search));

            if(param.StatusId.HasValue)
                query = query.Where(t => t.StatusId == param.StatusId.Value) ;

            if(param.PriorityId.HasValue)
                query = query.Where(t=>t.PriorityId == param.PriorityId.Value) ;

            if(param.TechnicianId.HasValue)
                query = query.Where(t=> t.TicketAssignment != null && t.TicketAssignment.TechnicianId == param.TechnicianId.Value) ;

            if (param.EmployeeId.HasValue)
                query = query.Where(t=>t.UserId == param.EmployeeId.Value) ;

            if (param.IsSlaBreached.HasValue && param.IsSlaBreached.Value)
                query = query.Where(t => t.DueAt < DateTime.UtcNow && t.StatusId != 4 && t.StatusId != 5 && t.StatusId != 6);


            if (param.TicketId.HasValue)
                query =  query .Where(t=>t.TicketId == param.TicketId) ;
             
            var totalCount = await query.CountAsync();


            var tickets = await query.OrderByDescending(t => t.CreatedAt)
                .Skip((param.Page - 1) * param.PageSize)
                .Take(param.PageSize)
                .Select(t => new TicketDto
                {
                    TicketId = t.TicketId,
                    TicketNumber = t.TicketNumber,
                    Title = t.Title,
                    EmployeeName = t.User.FullName,
                    TechnicianName = t.TicketAssignment != null && t.TicketAssignment.UnassignedAt == null ?
                      t.TicketAssignment.Technician.FullName
                     : "غير مسند",
                    Priority = t.Priority.Name,
                    Status = t.Status.StatusName,
                    StatusId = t.StatusId,
                    CreatedAt = t.CreatedAt,
                    DueAt = t.DueAt,
                    priorityId = t.PriorityId,

                    IsSlaBreached = t.DueAt < DateTime.UtcNow
                            && t.StatusId != 4 && t.StatusId != 5 && t.StatusId != 6,

                    AssetId = t.AssetId,
                    AssetTypeName = t.Asset != null ? t.Asset.AssetType.Name : null,
                    AssetModel = t.Asset != null ? t.Asset.Model : null,
                    AssetSerialNo = t.Asset != null ? t.Asset.SerialNo : null,
                    AssetLocation = t.Asset != null ? t.Asset.Location.LocationName : null,
                    AssetImageUri = t.Asset != null && t.Asset.AssetType != null ? t.Asset.AssetType.ImageUri : null,
                })
                .ToListAsync();

          return new PagedResult<TicketDto>(tickets, totalCount, param.Page, param.PageSize);
        }
        public async Task<TicketSummaryDto> GetSummaryAsync()
        {

            var now = DateTime.UtcNow;
            var tickets = _context.Tickets.AsNoTracking();

            return new TicketSummaryDto
            {
                Total = await tickets.CountAsync(),
                Open = await tickets.CountAsync(t => t.StatusId == 1),
                Assigned = await tickets.CountAsync(t => t.StatusId == 2),
                InProgress = await tickets.CountAsync(t => t.StatusId == 3),
                Resolved = await tickets.CountAsync(t => t.StatusId == 4),
                SlaBreached = await tickets.CountAsync(t => t.DueAt < now && t.StatusId != 4 && t.StatusId != 5 && t.StatusId != 6)
            };




         
        }

        public async Task<Result<bool>> AssignTicketAsync(int ticketId, int adminId, AssignTicketDto dto)
        {

            var rules = new List<Func<Ticket, User, string?>>
            {
                (t, tech) => t.StatusId != (int)TicketStatus.Open ? "التذكرة ليست مفتوحة للإسناد" : null,
                (t, tech) => tech == null ? "التقني غير موجود" : null,
                (t, tech) => tech.IsActive == false ? "حساب التقني موقوف" : null,
                (t, tech) => tech.Role?.RoleName != "Technician" ? "هذا المستخدم ليس تقنياً" : null
            };

            var ticket = await _context.Tickets.FirstOrDefaultAsync(t => t.TicketId == ticketId);
            var technician = await _context.Users.Include(u => u.Role).FirstOrDefaultAsync(u => u.UserId == dto.TechnicianId);

            if (ticket == null)
                return Result<bool>.Failure("التذكرة غير موجودة", 404);

            if (technician == null)
                return Result<bool>.Failure("تقني غير موجودة", 404);


            foreach (var rule in rules)
            {
                var errorMessage = rule(ticket, technician);



                if (errorMessage != null)
                {
                    return Result<bool>.Failure(errorMessage, 400);
                }


            }

            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {

                // igess that mean there is assign to that ticket and still assign
                var ticketAssingment = await _context.TicketAssignments
                    .FirstOrDefaultAsync(ts => ts.TicketId == ticketId && ts.UnassignedAt == null);
                

                ticketAssingment = new TicketAssignment
                {
                    TicketId = ticketId,
                    TechnicianId = dto.TechnicianId,
                    AssignedAt = DateTime.UtcNow
                   
                };

                _context.TicketAssignments.Add(ticketAssingment);

                ticket.StatusId = (int)TicketStatus.Assigned;
                var ticketHistory = new TicketStatusHistory
                {
                    TicketId = ticketId,
                    FromStatusId = (int)TicketStatus.Open,
                    ToStatusId = (int)TicketStatus.Assigned,
                    ChangedBy = adminId,
                    ChangedAt = DateTime.UtcNow
                };
                _context.TicketStatusHistories.Add(ticketHistory);


                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

            }
            catch (Exception )
            {
                await transaction.RollbackAsync();
                return Result<bool>.Failure( "error",500);
            }
            finally
            {
                 await transaction.DisposeAsync();
            }




            return Result<bool>.Success(true);
        }


        public async Task<Result<List<TicketAssignmentHistoryDto>>> GetTicketAssignmetsAsync(int ticketId) 
        {
            var ticketExists = await _context.Tickets.AnyAsync(t => t.TicketId == ticketId);
            if (!ticketExists)
                return Result<List<TicketAssignmentHistoryDto>>.Failure("Ticket Not Found", 404); 

             var ticketAssignments = await _context.TicketAssignments
                .AsNoTracking()
                .Where(ta => ta.TicketId == ticketId)
                .OrderByDescending(ta => ta.AssignedAt)
                .Select(ta => new TicketAssignmentHistoryDto(
                    ta.AssignmentId,
                    ta.Technician != null ? ta.Technician.FullName : "Unknown",
                    ta.AssignedAt,
                    ta.UnassignedAt
                ))
                .ToListAsync();  

            return Result<List<TicketAssignmentHistoryDto>>.Success(ticketAssignments);
        }


        public async Task<Result<List<TicketStatusHistoryDto>>> GetTicketStatusHistoryAsync(int ticketId) 
        {

            var ticketExists = await _context.Tickets.AnyAsync(t => t.TicketId == ticketId);
            if (!ticketExists)
                return Result<List<TicketStatusHistoryDto>>.Failure("Ticket Not Found", 404);

            var History = await _context.TicketStatusHistories
              .AsNoTracking()
              .Where(ta => ta.TicketId == ticketId)
              .OrderByDescending(ta => ta.ChangedAt)
              .Select(ta => new TicketStatusHistoryDto(
                ta.HistoryId,
                ta.FromStatus != null ? ta.FromStatus.StatusName :"" ,
                ta.ToStatus != null ? ta.ToStatus.StatusName : "",
                ta.ChangedByNavigation.FullName ,
                ta.ChangedAt
              ))
              .ToListAsync();

            return Result<List<TicketStatusHistoryDto>>.Success(History);
         }
    }
 
}
