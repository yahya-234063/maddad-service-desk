using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
 

namespace Maddad.DTOs.User

{
    public class CreateUserRequestDto
    {

      

         public string UserName { get; set; } = string.Empty;

         public string PasswordHash { get; set; } = null!;

         public string FullName { get; set; } = string.Empty;

         public int RoleId { get; set; }


    }
}
