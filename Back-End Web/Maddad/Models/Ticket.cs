using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class Ticket
{
    public int TicketId { get; set; }

    public string TicketNumber { get; set; } = null!;

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public int UserId { get; set; }

    public int? AssetId { get; set; }

    public int StatusId { get; set; }

    public int PriorityId { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? DueAt { get; set; }

    public DateTime? ResolveAt { get; set; }

    public DateTime? ClosedAt { get; set; }

    public virtual Asset? Asset { get; set; }

    public virtual Priority Priority { get; set; } = null!;

    public virtual TicketStatus Status { get; set; } = null!;

    public virtual ICollection<TechnicalWorkRecord> TechnicalWorkRecords { get; set; } = new List<TechnicalWorkRecord>();

    public virtual TicketAssignment? TicketAssignment { get; set; }

    public virtual ICollection<TicketComment> TicketComments { get; set; } = new List<TicketComment>();

    public virtual ICollection<TicketStatusHistory> TicketStatusHistories { get; set; } = new List<TicketStatusHistory>();

    public virtual User User { get; set; } = null!;
}
