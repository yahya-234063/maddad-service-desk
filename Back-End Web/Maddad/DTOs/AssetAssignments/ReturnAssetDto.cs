namespace Maddad.DTOs.AssetAssignments
{
    public class ReturnAssetDto
    {
        
       public int AssetId { get; set; }    
        public int NewAssetStatusId {  get; set; }
        public DateTime? ReturnedAt { get; set; }
    }
}
