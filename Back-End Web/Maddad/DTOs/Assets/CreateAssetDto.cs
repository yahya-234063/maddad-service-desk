using System.ComponentModel.DataAnnotations;

 namespace Maddad.DTOs.Assets
{
    public class CreateAssetDto
    {

        //[StringLength(50)]
        //public string? AssetTag { get; set; }

        //[Required, StringLength(100)]
        //public string SerialNo { get; set; } = string.Empty;

        //[Range(1, int.MaxValue)]
        //public int AssetTypeId { get; set; }

        //[Range(1, int.MaxValue)]
        //public int AssetStatusId { get; set; }

        public string? AssetTag { get; set; }
        public string SerialNo { get; set; } = string.Empty;
        public int AssetTypeId { get; set; }
        public int AssetStatusId { get; set; }
        public DateTime PurchaseDate { get; set; }
        public DateTime? WarrantyExpiration { get; set; }
        public int LocationID { get; set; }
 
        public string Model { get; set; } 
    }
}
