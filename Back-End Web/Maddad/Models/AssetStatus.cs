using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class AssetStatus
{
    public int AssetStatusId { get; set; }

    public string StatusName { get; set; } = null!;

    public virtual ICollection<Asset> Assets { get; set; } = new List<Asset>();
}
