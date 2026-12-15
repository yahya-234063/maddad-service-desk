using Maddad.DTOs.AssetAssignments;

namespace Maddad.Services
{
    public interface IAssetAssignmentService
    {
        public Task <string?> AssignAsync(AssignAssetDto dto);
        public  Task <string?> ReturnAsync(ReturnAssetDto dto);
        public  Task <string?> TransferAsync(TransferAssetDto dto);
        Task<List<AssignmentHistoryDto>> GetAssignmentsByAssetIdAsync(int assetId);

    }
}
