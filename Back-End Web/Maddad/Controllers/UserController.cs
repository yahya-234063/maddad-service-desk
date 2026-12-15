using Azure;
using BCrypt.Net;
using Maddad.Common;
using Maddad.DTOs;
using Maddad.DTOs.Assets;
using Maddad.DTOs.Auth;
using Maddad.DTOs.User;
using Maddad.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
 
 
//using Maddad.Entities;
 
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
 
using Microsoft.IdentityModel.Tokens;
using System.Collections;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;


namespace Maddad.Controllers
{
    [Authorize]
    [Route("api/User")]
    [ApiController]

    public class UserController:Controller
    {
        private readonly MaddadContext _context;
        public UserController(MaddadContext context)
        {
            _context = context;
        }


        [Authorize(Roles="Admin")]
        [HttpPost(Name = nameof(CreateUser))]
        [ProducesResponseType<UserResponseDto>(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
 
        public async Task<ActionResult<UserResponseDto>> CreateUser([FromBody]CreateUserRequestDto dto)
        {
            // Does User Exsits
            if ( await _context.Users.AnyAsync(U => U.UserName == dto.UserName ))
                return Conflict("User Already Exsists");

            // Role Exsits in DB
            var role = await _context.Roles
                .Where(r => r.RoleId == dto.RoleId) // تم التعديل هنا
                .Select(r => new { r.RoleId, r.RoleName })
                .FirstOrDefaultAsync();

            if (role is null)
                return BadRequest($"Role '{dto.RoleId}' does not exist.");

   

            var newUser = new User
            {
                UserName = dto.UserName,
                FullName = dto.FullName,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.PasswordHash),
                RoleId = role.RoleId,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            _context.Users.Add(newUser);
            await _context.SaveChangesAsync();

            var response = new UserResponseDto
            {
                UserID = newUser.UserId,
                UserName = newUser.UserName,
                FullName = newUser.FullName,
                RoleName = role.RoleName,
                IsActive = newUser.IsActive,
                CreatedAt = newUser.CreatedAt
            };

            return StatusCode(StatusCodes.Status201Created, response);

        }


        [Authorize(Roles = "Admin")]
        [HttpGet("All", Name = "GetAllUsers")]

        [ProducesResponseType(typeof(PagedResult<UserDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        public async Task<ActionResult<PagedResult<UserDto>>> GetUsers([FromQuery] GetUserInfoDto dtoInfo)
        {
            var query = _context.Users.AsNoTracking();

            if (!string.IsNullOrWhiteSpace(dtoInfo.Search))
            {
               query= query.Where(u => u.FullName.Contains(dtoInfo.Search) || u.UserName.Contains(dtoInfo.Search));
            }

            if (dtoInfo.IsActive.HasValue)
            {
                query = query.Where(u => u.IsActive == dtoInfo.IsActive.Value);
            }

            if (dtoInfo.RoleId.HasValue)
            {
                query = query.Where(u => u.RoleId == dtoInfo.RoleId.Value);
            }


            var users = await query
              .OrderByDescending(u => u.CreatedAt)
              .Skip((dtoInfo.Page - 1) * dtoInfo.PageSize)
              .Take(dtoInfo.PageSize)
              .Select(u => new UserDto
              {
                  UserID = u.UserId,
                  UserName = u.UserName,
                  FullName = u.FullName,
                  RoleName = u.Role.RoleName,
                  IsActive = u.IsActive,
                  CreatedAt = u.CreatedAt
              })
              .ToListAsync();

            var totalCount = await query.CountAsync();
            var response = new PagedResult<UserDto>
            {
                Items = users,
                TotalCount = totalCount
            };

            return Ok(response);

        }


        [Authorize(Roles = "Admin")]
        [HttpPut("{id:int}")]
        [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<UserDto>> UpdateUsers(int id, [FromBody] UpdateUserDto dto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null)
                return NotFound(new { message = "User not found." });

            var usernameTaken = await _context.Users
                .AnyAsync(u => u.UserName == dto.UserName && u.UserId != id);
            if (usernameTaken)
                return Conflict(new { message = "Username already in use." });

            //// The role of an admin cannot be changed
            //if (user.RoleId == 1 && dto.RoleId != 1)
            //    return BadRequest(new { message = "The role of an admin cannot be changed." });

            //// The new role must exist
            //var role = await _context.Roles.FirstOrDefaultAsync(r => r.RoleId == dto.RoleId);
            //if (role == null)
            //    return BadRequest(new { message = "Role not found." });

            user.UserName = dto.UserName;
            user.FullName = dto.FullName;
            //user.RoleId = dto.RoleId;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                return Conflict(new { message = "Username already in use." });
            }

            return Ok(new UserDto
            {
                UserID = user.UserId,
                UserName = user.UserName,
                FullName = user.FullName,
                //RoleID = role.RoleId,
                //RoleName = role.RoleName,
                IsActive = user.IsActive,
                CreatedAt = user.CreatedAt
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null)
                return NotFound(new { message = "User not found." });

           
            var currentUserId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            if (currentUserId == id)
                return BadRequest(new { message = "You cannot delete your own account." });

            if (!user.IsActive)
                return NoContent();

            user.IsActive = false;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
           
                return Conflict(new { message = "Cannot delete user: related records exist." });
            }

            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPost("{id:int}/activate")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> ActivateUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null)
                return NotFound(new { message = "User not found." });

            if (user.IsActive)
                return NoContent();    

            user.IsActive = true;
            await _context.SaveChangesAsync();
            return NoContent();
        }


        [Authorize(Roles = "Admin")]
        [HttpGet("{id:int}")]
        [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<UserDto>> GetUserByID(int id)
        {
            if (id < 1)
                return BadRequest(new { message = "Invalid user id." });

            var userDto = await _context.Users
                .AsNoTracking()
                .Where(u => u.UserId == id)
                .Select(u => new UserDto
                {
                    UserID = u.UserId,
                    UserName = u.UserName,
                    FullName = u.FullName,
                    RoleName = u.Role.RoleName,
                    IsActive = u.IsActive,
                    CreatedAt = u.CreatedAt
                })
                .FirstOrDefaultAsync();

            if (userDto == null)
                return NotFound(new { message = "User not found." });

            return Ok(userDto);
        }
    }
}
