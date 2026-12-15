namespace Maddad.DTOs.AssetAssignments
{
    public class AssignmentHistoryDto
    {
        public string UserName { get; set; } = string.Empty;
        public DateTime AssignedAt { get; set; }
        public DateTime? ReturnedAt { get; set; }
    }
}
