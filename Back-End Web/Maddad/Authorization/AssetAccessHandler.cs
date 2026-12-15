using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
//using Maddad.Data;
using Maddad.Models;
using System.Security.Claims;

namespace Maddad.Authorization
{
   

    public class AssetAccessHandler : AuthorizationHandler <AssetAccessRequirement, int>
    {
        private readonly MaddadContext _context;

        public AssetAccessHandler(MaddadContext context)
        {
            _context = context;
        }

        protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context,AssetAccessRequirement requirement,int assetId)
        {
            if ( context.User.IsInRole("Admin"))
            {
                context.Succeed(requirement);
                return;
            }

            var userIdString = context.User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdString, out int currentUserId))
            {
                return;
            }

            var assetExists = await _context.Assets.AnyAsync(a => a.AssetId == assetId);
            if (!assetExists) return;

            var isCurrentlyAssignedToUser = await _context.AssetAssignments
                .AnyAsync(aa => aa.AssetId == assetId
                             && aa.UserId == currentUserId
                             && aa.ReturnedAt == null);

            if (isCurrentlyAssignedToUser)
            {
                context.Succeed(requirement);
                return;
            }

          
            if (context.User.IsInRole("Technician"))
            { 
                var hasTicketOnAsset = await _context.Tickets
                    .AnyAsync(t => t.AssetId == assetId && (
                        t.UserId == currentUserId ||
                        t.TechnicalWorkRecords.Any(tw => tw.TechnicianId == currentUserId) 
                    ));

                if (hasTicketOnAsset)
                {
                    context.Succeed(requirement);
                }
            }
        }
    }
}
