using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class AssetAssignment
{
    public int AssignmentId { get; set; }

    public int AssetId { get; set; }

    public int UserId { get; set; }

    public DateTime AssignedAt { get; set; }

    public DateTime? ReturnedAt { get; set; }

    public virtual Asset Asset { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}
