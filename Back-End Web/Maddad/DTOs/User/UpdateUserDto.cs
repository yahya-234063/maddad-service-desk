using System.ComponentModel.DataAnnotations;

namespace Maddad.DTOs.User
{
    public class UpdateUserDto
    {
        [Required]
        [StringLength(50, MinimumLength = 3)]
        public string UserName { get; set; } = string.Empty;

        [Required]
        [StringLength(100, MinimumLength = 1)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        public int RoleId { get; set; } = 0;

        
    }
}
