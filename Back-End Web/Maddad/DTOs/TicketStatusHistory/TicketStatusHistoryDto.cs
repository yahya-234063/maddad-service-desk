namespace Maddad.DTOs.TicketStatusHistory
{
    public record TicketStatusHistoryDto(
        int HistoryId,
        string? FromStatusName, // اسم الحالة القديمة (ممكن تكون null لو دي أول حالة)
        string ToStatusName,    // اسم الحالة الجديدة
        string ChangedByName,   // اسم الشخص
        DateTime ChangedAt

    );
} 
