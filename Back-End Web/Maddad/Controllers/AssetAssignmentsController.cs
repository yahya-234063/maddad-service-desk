using Maddad.DTOs.AssetAssignments;
using Maddad.Models;
using Maddad.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Maddad.Controllers
{
    [ApiController]
    [Route("api/AssetAssignments")]
    [Authorize(Roles = "Admin")]
    public class AssetAssignmentsController : ControllerBase
    {
        private readonly IAssetAssignmentService _assignmentService;
      
        public AssetAssignmentsController(IAssetAssignmentService assignmentService)
        {
            _assignmentService = assignmentService;

        }

        [HttpPost("assign")]
        public async Task<IActionResult> Assign([FromBody] AssignAssetDto dto)
        {
            var errorMsg = await _assignmentService.AssignAsync(dto);
            if (errorMsg != null)
                return BadRequest(new { message = errorMsg });

            return Ok(new { message = "Asset assigned successfully" });
        }

        [HttpPut("return")]
        public async Task<IActionResult> Return([FromBody] ReturnAssetDto dto)
        {
            var errorMsg = await _assignmentService.ReturnAsync(dto);
            if (errorMsg != null)
                return BadRequest(new { message = errorMsg });

           
            return Ok(new { message = "Asset returned successfully" });
        }

        [HttpPost("transfer")]
        public async Task<IActionResult> Transfer([FromBody] TransferAssetDto dto)
        {
            var errorMsg = await _assignmentService.TransferAsync(dto);
            if (errorMsg != null)
                return BadRequest(new { message = errorMsg });

          
            return Ok(new { message = "Asset transferred successfully" });
        }

        [HttpGet("{assetId}")]
        public async Task<IActionResult> GetAssignments([FromRoute] int assetId)
        {
         
            var history = await _assignmentService.GetAssignmentsByAssetIdAsync(assetId);

        
            if (history == null || !history.Any())
                return NotFound(new { message = "No assignment history found for this asset." });

            return Ok(history);
        }

    }
}
