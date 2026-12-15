using System.ComponentModel.DataAnnotations;

namespace Maddad.DTOs.Roles
{
    public class CreateRoles
    {
        [Required(ErrorMessage = "Role name is required.")]
        [StringLength(50, MinimumLength = 2,
             ErrorMessage = "Role name must be between 2 and 50 characters.")]
        public string RoleName { get; set; } = null!;

    }
}
