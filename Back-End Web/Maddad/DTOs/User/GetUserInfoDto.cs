namespace Maddad.DTOs.User
{
    public class GetUserInfoDto
    {
        //search=ahmed&page=1&pageSize=10

        public string? Search { get; set; } = string.Empty;
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;


        public bool? IsActive { get; set; }
        public int? RoleId { get; set; }
    }
}
