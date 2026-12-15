using Maddad.DTOs.Assets;
using Maddad.DTOs.Roles;
using Maddad.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace Maddad.Controllers
{
    [Authorize]
    [Route("api/Role")]
    [ApiController]
    public class RoleController:Controller
    {
        private readonly MaddadContext _context;
        public RoleController(MaddadContext context)
        {
            _context = context;
        }


        [Authorize(Roles = "Admin")]
        [HttpGet("All")]
        [ProducesResponseType(typeof(IReadOnlyList<GetRoleDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        public async Task<ActionResult<IReadOnlyList<GetRoleDto>>> GetRole()
        {
            
             
            var role = await _context.Roles
                     .AsNoTracking()
                     .OrderBy(r => r.RoleId)
                     .Select(r => new GetRoleDto { 
                         RoleId = r.RoleId,
                         RoleName = r.RoleName,
                         TotalUsers = r.Users.Count(),
                         ActiveUsers = r.Users.Count(u=>u.IsActive)
                     })
                     .ToListAsync();

            return Ok(role);
        }
        
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateRole([FromBody] CreateRoles dto)
        {
            if (await _context.Roles.AnyAsync(r => r.RoleName == dto.RoleName))
                return Conflict(new { message = "Role already exists." });

            if (dto.RoleName == "Admin")
                return BadRequest("the Admin Role Just Be One on the Systme");

            string.Equals(dto.RoleName, "Admin", StringComparison.OrdinalIgnoreCase);
            
            var Role = new Role
            {
       
                RoleName = dto.RoleName
            };
            await _context.Roles.AddAsync(Role);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Add Completed Successfully", RoleID = Role.RoleId });

        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateRole(int id, [FromBody] UpdateRole dto)
        {
            var role = await _context.Roles.FirstOrDefaultAsync(r => r.RoleId == id);
            if (role == null)
                return NotFound(new { message = "Role Not Found" });

            if (role.RoleName == "Admin")
                return BadRequest(new { message = "The Admin role cannot be modified." });

            if (dto.RoleName == "Admin")
                return BadRequest(new { message = "Role name 'Admin' is reserved." });

            role.RoleName = dto.RoleName;  
            await _context.SaveChangesAsync();

            return Ok(new { message = "Role updated successfully", RoleID = role.RoleId });

        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteRole(int id)
        {
            if (id < 1)
                return BadRequest("Invalid Role id.");
                   

            var Role = await _context.Roles.FindAsync(id);
            if (Role == null)
                return NotFound(new { message = "Role Not Found" });

            if(Role.RoleName=="Admin")
                return BadRequest(new { message = "The Admin role cannot be deleted." });

            if (await _context.Users.AnyAsync(u => u.RoleId == id))
                return BadRequest(new { message = "Cannot delete a role that has users." });

            _context.Roles.Remove(Role);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Role Deleted Successfully" });

        }
    }
}