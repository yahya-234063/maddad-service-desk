using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
 

namespace Maddad.DTOs.User

{
    public class UserDto
    {
        public int UserID { get; set; }
        public string UserName { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string RoleName { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public int RoleID { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
