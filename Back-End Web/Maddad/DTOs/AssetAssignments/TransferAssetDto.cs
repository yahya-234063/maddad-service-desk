namespace Maddad.DTOs.AssetAssignments
{
    public class TransferAssetDto
    {
        public int AssetId { get; set; }

        public int NewUserId { get; set; }

        public DateTime AssignedAt { get; set; }

    }
}
