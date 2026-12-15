using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class TicketStatusHistory
{
    public int HistoryId { get; set; }

    public int TicketId { get; set; }

    public int? FromStatusId { get; set; }

    public int ToStatusId { get; set; }

    public int ChangedBy { get; set; }

    public DateTime ChangedAt { get; set; }

    public virtual User ChangedByNavigation { get; set; } = null!;

    public virtual TicketStatus? FromStatus { get; set; }

    public virtual Ticket Ticket { get; set; } = null!;

    public virtual TicketStatus ToStatus { get; set; } = null!;
}
