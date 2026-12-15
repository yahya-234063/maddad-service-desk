using System.ComponentModel.DataAnnotations;

namespace Maddad.DTOs.Roles
{
    public class UpdateRole
    {
        [Required, StringLength(50, MinimumLength = 2)]
        public string RoleName { get; set; } = null!;
    }
}
