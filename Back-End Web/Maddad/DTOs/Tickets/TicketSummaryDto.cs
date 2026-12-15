namespace Maddad.DTOs.Tickets
{
    public class TicketSummaryDto
    {
        public int Total { get; set; }
        public int Open { get; set; }
        public int Assigned { get; set; }
        public int InProgress { get; set; }
        public int Resolved { get; set; }
        public int SlaBreached { get; set; }
    }
}
