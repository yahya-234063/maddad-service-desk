using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class Priority
{
    public int PriorityId { get; set; }

    public string Name { get; set; } = null!;

    public int SlaDuration { get; set; }

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}
