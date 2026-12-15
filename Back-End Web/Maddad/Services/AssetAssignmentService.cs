using Maddad.DTOs.AssetAssignments;
using Maddad.Models;
using Microsoft.EntityFrameworkCore;

namespace Maddad.Services
{
    public class AssetAssignmentService:IAssetAssignmentService
    {


        private readonly MaddadContext _context;
        public AssetAssignmentService(MaddadContext context)
        {
            _context = context;
        }

        public enum AssetStatus
        {
            Available = 1,
            InUse = 2,
            InMaintenance = 3,
            Retired = 4
        }

        //Assign\\
        public async Task<string?> AssignAsync(AssignAssetDto dto)
        {
            var asset = await _context.Assets.FirstOrDefaultAsync(a=>a.AssetId==dto.AssetId);
            if (asset == null || asset!.AssetStatusId != (int)AssetStatus.Available)
                return asset==null? "Asset not found" : "Asset is currently not available for assignment";

           

            var user = await _context.Users.FirstOrDefaultAsync(u => u.UserId==dto.UserId);
            if(user == null || user!.IsActive == false)
                return "User not found or account is inactive";


            bool isAssetAssigned = await _context.AssetAssignments.AnyAsync(aa=> aa.AssetId == dto.AssetId && aa.ReturnedAt ==null);
            if (isAssetAssigned)
                return "Asset is already assigned to a user";

            if (asset.AssetStatusId != (int)AssetStatus.Available)
                return "Asset is currently not available for assignment";


            var assetAssignments = new AssetAssignment
            {
                AssetId = dto.AssetId,
                UserId = dto.UserId,
                AssignedAt = DateTime.UtcNow,

            };
            asset.AssetStatusId = (int)AssetStatus.InUse;

            _context.AssetAssignments.Add(assetAssignments);
            await _context.SaveChangesAsync();

            return null;
        }

        //Return\\
       public async Task<string?> ReturnAsync(ReturnAssetDto dto)
       {

            if (dto.NewAssetStatusId == (int)AssetStatus.InUse)
                return "You cannot return an asset and set its status to InUse. Choose Available or InMaintenance.";

            var asset =  await _context.Assets.FirstOrDefaultAsync(a=>a.AssetId== dto.AssetId);
            if (asset == null)
                return "Asset not found";


            var AssetAssignments = await _context.AssetAssignments.FirstOrDefaultAsync(aa => aa.AssetId == dto.AssetId&&aa.ReturnedAt==null);
 
             if(AssetAssignments == null ) return "This asset is not currently assigned to anyone"  ;

            AssetAssignments.ReturnedAt = DateTime.UtcNow;

            asset.AssetStatusId = dto.NewAssetStatusId;

            await _context.SaveChangesAsync();

            return null;
       }
   
       //Transfer\\ 
       public async Task<string?> TransferAsync(TransferAssetDto dto)
       {

            var asset = await _context.Assets.FirstOrDefaultAsync(a=>a.AssetId == dto.AssetId) ;
            if (asset == null) return "Asset not found";

            if (asset.AssetStatusId == (int)AssetStatus.Retired || asset.AssetStatusId == (int)AssetStatus.InMaintenance)
                return "Cannot transfer an asset that is Retired or under Maintenance.";

            var newUser = await _context.Users.FirstOrDefaultAsync(u => u.UserId == dto.NewUserId && u.IsActive == true);
            if (newUser == null) return "User not found";

            var AssetAssignment = await _context.AssetAssignments.FirstOrDefaultAsync(aa => aa.AssetId == dto.AssetId && aa.ReturnedAt == null);
            if (AssetAssignment == null) return "This asset is not currently assigned to anyone";

            AssetAssignment.ReturnedAt = DateTime.UtcNow;

           var NewAssetAssignments = new AssetAssignment
            {
               AssignedAt = DateTime.UtcNow,
               AssetId = dto.AssetId,
               UserId = dto.NewUserId,

           };
            _context.AssetAssignments.Add(NewAssetAssignments);
           await _context.SaveChangesAsync();

            return null;
       }


        //Histroy\\
        public async Task<List<AssignmentHistoryDto>> GetAssignmentsByAssetIdAsync(int assetId)
        {

            var history = await _context.AssetAssignments
            .AsNoTracking()
            .Where(aa => aa.AssetId == assetId)
            .OrderByDescending(aa => aa.AssignedAt)
            .Select(aa=> new AssignmentHistoryDto
            {
                UserName = aa.User.FullName,
                AssignedAt = aa.AssignedAt,
                ReturnedAt = aa.ReturnedAt


            }).ToListAsync();

            

            return history;
        }

    }
}
