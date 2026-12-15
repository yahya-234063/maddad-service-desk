namespace Maddad.DTOs.Auth
{
    public class UserResponseDto
    {
        public int UserID { get; set; }
        public string UserName { get; set; } = null!;
        public string RoleName { get; set; } = null!;
        public string FullName { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }


    }
}
