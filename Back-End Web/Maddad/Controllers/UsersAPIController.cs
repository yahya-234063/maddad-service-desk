
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using Microsoft.AspNetCore.Authorization;
using Maddad.Models;

namespace Maddad.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/User")]
    public class UsersAPIController : ControllerBase
    {
        private readonly MaddadContext _Context;

        public UsersAPIController(MaddadContext Context)
        {
            _Context = Context;
        }



        [Authorize]
        [HttpGet]
        public IActionResult GetUsers()
        {
            var Users = _Context.Users.ToList();
            return Ok(Users);
        }
  
    }
}
