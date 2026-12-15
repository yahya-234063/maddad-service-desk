namespace Maddad.DTOs.Tickets
{
    public class GetTicketsParams
    {
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
        public string? Search { get; set; }
        public int? StatusId { get; set; }
        public int? TicketId { get; set; }
        public int? PriorityId { get; set; }
        public int? TechnicianId { get; set; }

        public int? EmployeeId { get; set; }
        public bool? IsSlaBreached { get; set; }

    }
}
