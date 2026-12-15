namespace Maddad.DTOs.Tickets
{
    public class TicketDto
    {
        public int TicketId { get; set; }
        public string TicketNumber { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string EmployeeName { get; set; } = string.Empty;  
        public string TechnicianName { get; set; } = "غير مسند";  
        public string Priority { get; set; } = string.Empty;
        public int priorityId { get; set; } 
        public string Status { get; set; } = string.Empty;
        public int StatusId { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? DueAt { get; set; }
        public bool IsSlaBreached { get; set; }

        public int? AssetId { get; set; }
        public string? AssetTypeName { get; set; }
        public string? AssetModel { get; set; }
        public string? AssetSerialNo { get; set; }
        public string? AssetLocation { get; set; }
        public string? AssetImageUri { get; set; }
    }
}
