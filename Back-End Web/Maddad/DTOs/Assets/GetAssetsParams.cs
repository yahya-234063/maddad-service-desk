using System.ComponentModel.DataAnnotations;

namespace Maddad.DTOs.Assets
{
    public class GetAssetsParams
    {

        public string? Search { get; set; } = string.Empty;

        [Range(1, int.MaxValue)]
        public int Page { get; set; } = 1;

        [Range(1, 100)]
        public int PageSize { get; set; } = 10;
        public int? AssetStatusId { get; set; }
        public bool? IsAssigned { get; set; }
        public int? AssetTypeId { get; set; }
        public int?LocationID {  get; set; }
        public string? Model {  get; set; }
 
    }
}
