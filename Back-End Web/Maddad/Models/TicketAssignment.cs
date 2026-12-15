using System;
using System.Collections.Generic;

namespace Maddad.Models;

public partial class TicketAssignment
{
    public int AssignmentId { get; set; }

    public int TicketId { get; set; }

    public int TechnicianId { get; set; }

    public DateTime AssignedAt { get; set; }

    public DateTime? UnassignedAt { get; set; }

    public virtual User Technician { get; set; } = null!;

    public virtual Ticket Ticket { get; set; } = null!;
}
