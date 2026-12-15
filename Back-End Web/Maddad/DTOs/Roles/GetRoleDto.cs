namespace Maddad.DTOs.Roles
{
    public class GetRoleDto
    {
 
        public int RoleId { get; set; }
        public string RoleName { get; set; } = null!;

        public int TotalUsers { get; set; }    
        public int ActiveUsers { get; set; }    
    }
}
