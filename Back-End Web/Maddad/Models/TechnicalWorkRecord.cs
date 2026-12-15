using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class TechnicalWorkRecord
{
    public int RecordId { get; set; }

    public int TicketId { get; set; }

    public int TechnicianId { get; set; }

    public string WorkDetails { get; set; } = null!;

    public int TimeSpentMinutes { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual User Technician { get; set; } = null!;

    public virtual Ticket Ticket { get; set; } = null!;
}
