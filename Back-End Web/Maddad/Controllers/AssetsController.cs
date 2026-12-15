
using BCrypt.Net;
using Maddad.Common;
using Maddad.DTOs;
using Maddad.DTOs.Assets;
using Maddad.DTOs.User;
using Maddad.Models;
//using Maddad.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq.Expressions;
using System.Security.Claims;
using System.Text;

namespace Maddad.Controllers
{
    [Authorize]
    [Route("api/Assest")]
    [ApiController]
    public class AssetsController : Controller
    {
        private readonly MaddadContext _context;

        public AssetsController(MaddadContext context)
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


        [Authorize(Roles = "Admin")]
        [HttpGet("All", Name = "GetAllAsset")]
        [ProducesResponseType(typeof(PagedResult<AssetDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        public async Task<ActionResult<PagedResult<AssetDto>>> GetAssets([FromQuery] GetAssetsParams ParamsDto)
        {
            var query = _context.Assets.AsNoTracking();

            if (!string.IsNullOrWhiteSpace(ParamsDto.Search))
                query = query.Where(a =>
                (a.AssetTag != null && a.AssetTag.Contains(ParamsDto.Search))||
                a.SerialNo.Contains(ParamsDto.Search) ||
                a.Model.Contains(ParamsDto.Search));
            
            
            if (ParamsDto.AssetStatusId.HasValue)
                query = query.Where(a => a.AssetStatusId == ParamsDto.AssetStatusId.Value);
            

            if (ParamsDto.LocationID.HasValue)
                query = query.Where(a=>a.LocationId ==ParamsDto.LocationID);

            if (ParamsDto.AssetTypeId.HasValue)
                query = query.Where(a => a.AssetTypeId == ParamsDto.AssetTypeId.Value);


            if (ParamsDto.IsAssigned.HasValue)
            {
                if(ParamsDto.IsAssigned.Value == true)
                  query = query.Where(a => a.AssetAssignments.Any(x => x.ReturnedAt == null));
                else
                    query = query.Where(a => !a.AssetAssignments.Any(x => x.ReturnedAt == null));
            }


            var totalCount = await query.CountAsync();
            var assets = await query
                
                .OrderBy(a => a.AssetId)
                .Skip((ParamsDto.Page - 1) * ParamsDto.PageSize)
                .Take(ParamsDto.PageSize)
                .Select(ToDto) 
                .ToListAsync();

             var response = new PagedResult<AssetDto>
            {
                Items = assets,
                TotalCount = totalCount,
            };

              

            return Ok(response);
        }

        [HttpPost ("Create")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> CreateAsset([FromBody] CreateAssetDto dto)
        {
            if (dto.WarrantyExpiration.HasValue && dto.WarrantyExpiration < dto.PurchaseDate)
            {
                return BadRequest("The warranty expiration date cannot be earlier than the purchase date");
            }
            var asset = new Asset
            {
                AssetTag = dto.AssetTag,
                SerialNo = dto.SerialNo,
                AssetTypeId = dto.AssetTypeId,
                AssetStatusId = dto.AssetStatusId,
                PurchaseDate = dto.PurchaseDate,
                WarrantyExpiration = dto.WarrantyExpiration,
                LocationId = dto.LocationID,
                
                Model = dto.Model,
            };

            if (await IsDuplicateAsync(dto.AssetTag, dto.SerialNo))
                return Conflict(new { message = "The Asset Tag or Serial Number already exists." });

            if (!await TypeAndStatusExistAsync(dto.AssetTypeId, dto.AssetStatusId))
                return BadRequest(new { message = "Invalid asset type or status." });

            if (dto.AssetStatusId == (int)AssetStatus.InUse)
            {
                return BadRequest(new { message = "should'nt assign from create assest" });

            }

            await _context.Assets.AddAsync(asset);
            await _context.SaveChangesAsync();
            var createdDto = await _context.Assets
            .Where(a => a.AssetId == asset.AssetId)
            .Select(ToDto)  
            .FirstOrDefaultAsync();

            return Ok(createdDto);
        }  

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> UpdateAsset(int id, [FromBody] UpdateAssetDto dto)
        {

            var asset = await _context.Assets.FindAsync(id);
            if (asset == null)
                return NotFound(new { message = "Asset Not Found" });

            if (dto.WarrantyExpiration.HasValue && dto.WarrantyExpiration < dto.PurchaseDate)
                return BadRequest("The warranty expiration date cannot be earlier than the purchase date");
 
            bool isCurrentlyAssigned = await _context.AssetAssignments
                .AnyAsync(aa => aa.AssetId == id && aa.ReturnedAt == null);

            if (isCurrentlyAssigned)
            {
    
                if (dto.AssetStatusId == (int)AssetStatus.Available || dto.AssetStatusId == (int)AssetStatus.Retired)
                {
                    return BadRequest(new { message = "Cannot change status to Available or Retired while the asset is still assigned. Please return the asset first." });
                }
            }
            else
            {
           
                if (dto.AssetStatusId == (int)AssetStatus.InUse)
                {
                    return BadRequest(new { message = "Cannot set status to InUse from update. Use the Assignment module." });
                }
            }



            if (await IsDuplicateAsync(dto.AssetTag, dto.SerialNo, id))
                return Conflict(new { message = "the assest tag or serial number already exists" });

            if(!await TypeAndStatusExistAsync(dto.AssetTypeId,dto.AssetStatusId))
                return BadRequest(new { message = "Invalid asset type or status." });

          
            asset.AssetTag = dto.AssetTag;
            asset.SerialNo = dto.SerialNo;
            asset.AssetTypeId = dto.AssetTypeId;
            asset.AssetStatusId = dto.AssetStatusId;
            asset.PurchaseDate = dto.PurchaseDate;
            asset.WarrantyExpiration = dto.WarrantyExpiration;
            asset.LocationId = dto.LocationID;
            asset.Model = dto.Model;
 




            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                return Conflict(new { message = " A database error occurred. Please check your data and try again. " });
            }

            var updatedDto = await _context.Assets
             .Where(a => a.AssetId == id)
             .Select(ToDto)            
             .FirstOrDefaultAsync();

            return Ok(updatedDto);


 
        }


        [HttpGet("{id}", Name = "GetAssetById")]
        public async Task<ActionResult<AssetDto>> GetAssetById(int id, [FromServices] IAuthorizationService authorizationService)
        {
            if (id < 1)
                return BadRequest("Invalid asset id.");

            var authResult = await authorizationService.AuthorizeAsync(User, id, "CanAccessAsset");
            if (!authResult.Succeeded)
                return Forbid();

            var assetDto = await _context.Assets
               .AsNoTracking()
               .Where(a => a.AssetId == id)
               .Select(ToDto)
               .FirstOrDefaultAsync();

            if (assetDto == null)
                return NotFound("Asset not found.");

             return Ok(assetDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteAsset(int id)
        {
            if (id < 1)
                return BadRequest("Invalid asset id.");



            var asset = await _context.Assets.FindAsync(id);
            if (asset == null)
                return NotFound(new { message = "Asset Not Found" });

            _context.Assets.Remove(asset);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Asset Deleted Successfully" });

        }

        // Helper Function \\
        private Task<bool> IsDuplicateAsync(string? tag, string serialNo, int excludeId = 0) =>
          _context.Assets.AnyAsync(a => a.AssetId != excludeId && 
          (tag != null && a.AssetTag == tag || a.SerialNo == serialNo));
        private async Task<bool> TypeAndStatusExistAsync(int typeId, int statusId) =>
            await _context.AssetTypes.AnyAsync(t => t.AssetTypeId == typeId)
         && await _context.AssetStatuses.AnyAsync(s => s.AssetStatusId == statusId);
        
        [Authorize(Roles = "Admin")]
        [HttpGet("locations-dropdown")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetLocationsDropdown()
        {
            var locations = await _context.Locations
                .AsNoTracking()
                .Where(l => l.IsActive)  
                .Select(l => new
                {
                    Value = l.LocationId,
                    Label = l.LocationName
                })
                .ToListAsync();

            return Ok(locations);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("AssetType-dropdown")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAssetTypeDropdown()
        {
            var AssetType = await _context.AssetTypes
                .AsNoTracking()
                   
                .Select(l => new
                {
                    Value = l.AssetTypeId,
                    Label = l.Name
                })
                .ToListAsync();

            return Ok(AssetType);
        }
        private static readonly Expression<Func<Asset, AssetDto>> ToDto = static a => new AssetDto
        {


            AssetId = a.AssetId,
            AssetTag = a.AssetTag,
            SerialNumber = a.SerialNo,
            Status = a.AssetStatus != null ? a.AssetStatus.StatusName : "Unknown",
            AssetStatusId = a.AssetStatusId,
            PurchaseDate = a.PurchaseDate,
            WarrantyExpirationDate = a.WarrantyExpiration,
            AssetTypeName = a.AssetType != null ? a.AssetType.Name : "Unknown",
            LocationID = a.LocationId,
            assetTypeId = a.AssetTypeId,
            LocationName = a.Location != null ? a.Location.LocationName : "غير محدد",
            Model = a.Model,
            AssignTo = a.AssetAssignments
                    .Where(aa => aa.ReturnedAt == null)
                    .Select(aa => aa.User.FullName)
                    .FirstOrDefault() ?? "-",
            
            ImageUri = a.AssetType != null ? a.AssetType.ImageUri : ""

        };



    }

}
