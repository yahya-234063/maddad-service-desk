using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class Asset
{
    public int AssetId { get; set; }

    public int AssetTypeId { get; set; }

    public int AssetStatusId { get; set; }

    public string SerialNo { get; set; } = null!;

    public string? AssetTag { get; set; }

    public DateTime PurchaseDate { get; set; }

    public DateTime? WarrantyExpiration { get; set; }

    public byte[] RowVersion { get; set; } = null!;

    public string Model { get; set; } = null!;

    public int LocationId { get; set; }

    public virtual ICollection<AssetAssignment> AssetAssignments { get; set; } = new List<AssetAssignment>();

    public virtual AssetStatus AssetStatus { get; set; } = null!;

    public virtual AssetType AssetType { get; set; } = null!;

    public virtual Location Location { get; set; } = null!;

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}
