using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class TicketStatus
{
    public int StatusId { get; set; }

    public string StatusName { get; set; } = null!;

    public virtual ICollection<TicketStatusHistory> TicketStatusHistoryFromStatuses { get; set; } = new List<TicketStatusHistory>();

    public virtual ICollection<TicketStatusHistory> TicketStatusHistoryToStatuses { get; set; } = new List<TicketStatusHistory>();

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}
