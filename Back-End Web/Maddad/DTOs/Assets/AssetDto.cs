namespace Maddad.DTOs.Assets
{
    public class AssetDto
    {
        public int AssetId { get; set; }
        public string? AssetTag { get; set; }
        public string SerialNumber { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public DateTime PurchaseDate { get; set; }
        public DateTime? WarrantyExpirationDate { get; set; }
        public string AssetTypeName { get; set; } = string.Empty;
        public int assetTypeId { get; set; }
        public int AssetStatusId { get; set; }
        public string LocationName { get; set; } = string.Empty;
        public int ?LocationID { get; set; } = 0;
        public string Model {  get; set; } = string.Empty;
        public string ?ImageUri { get; set;  }  = string.Empty;
        public string  AssignTo { get; set; }
    }
}