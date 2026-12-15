using Maddad.DTOs.AssignTickets;
using Maddad.DTOs.Tickets;
using Maddad.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Maddad.Controllers
{
    [ApiController]
    [Route("api/Tickets")]
    [Authorize(Roles = "Admin")]
    public class TicketsController:ControllerBase
    {
        private readonly ITicketWorkflowService _ticketService;
        public TicketsController(ITicketWorkflowService ticketSevice)
        {
            _ticketService = ticketSevice;
        }

        [HttpGet]
        public async Task<IActionResult> GetTickets([FromQuery] GetTicketsParams p)
            => Ok(await _ticketService.GetTicketsAsync(p));


        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        => Ok(await _ticketService.GetSummaryAsync());


        [HttpPost("{id:int}/assign")]
        public async Task<IActionResult> AssignTicketAsync(int id, [FromBody] AssignTicketDto dto)
        {
            var adminString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(adminString, out int adminId))
                return Unauthorized(new { msg = "invalid user token" });

            var result = await _ticketService.AssignTicketAsync(id, adminId, dto);


            if (result.IsSuccess)      
                return Ok(new { msg = "Assign Successfully" });


            return StatusCode(result.StatusCode, new { message = result.ErrorMessage });
        }


        [HttpGet("{id:int}/assignments")]
        public async Task<IActionResult> GetAssignments(int id)
        {
            var result = await _ticketService.GetTicketAssignmetsAsync(id);

            if (result.IsSuccess)
                return Ok(result.Value);

            return StatusCode(result.StatusCode, new { message = result.ErrorMessage });
        }

        [HttpGet("{id:int}/history")]
        public async Task<IActionResult> GetHistory(int id)
        {
            var result = await _ticketService.GetTicketStatusHistoryAsync(id);

            if (result.IsSuccess)
                return Ok(result.Value);

            return StatusCode(result.StatusCode, new { message = result.ErrorMessage });
        }
    }
}
