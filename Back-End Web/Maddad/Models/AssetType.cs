using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class AssetType
{
    public int AssetTypeId { get; set; }

    public string Name { get; set; } = null!;

    public string Code { get; set; } = null!;

    public int LastNumber { get; set; }

    public string? ImageUri { get; set; }

    public virtual ICollection<Asset> Assets { get; set; } = new List<Asset>();
}
