// import type { PriorityKey } from '../Types/Types';

// ---------------------------------------------------------------
// Ticket statuses. The ids are the StatusID values of the database,
// so the chip does not depend on the name of the status.
// The colors are paths to theme.ts, so they follow light / dark mode.
// ---------------------------------------------------------------
export interface TicketStatusStyle {
  id: number;
  label: string;
  bg: string;
  color: string;
}

export const ticketStatuses: TicketStatusStyle[] = [
  { id: 1, label: 'مفتوحة', bg: 'userActions.deactivate.bg', color: 'userActions.deactivate.color' }, // Open
  { id: 2, label: 'مسندة', bg: 'statCards.purple.bg', color: 'statCards.purple.text' }, // Assigned
  { id: 3, label: 'قيد المعالجة', bg: 'statCards.blue.bg', color: 'statCards.blue.text' }, // InProgress
  { id: 4, label: 'بانتظار التأكيد', bg: 'statCards.orange.bg', color: 'statCards.orange.text' }, // Resolved
  { id: 5, label: 'مغلقة', bg: 'statCards.green.bg', color: 'statCards.green.text' }, // Closed
  { id: 6, label: 'ملغاة', bg: 'userStatus.inactive.bg', color: 'userStatus.inactive.color' }, // Canceled
];

// ---------------------------------------------------------------
// Priorities (colors from the priority tokens in theme.ts)
// ---------------------------------------------------------------
// export const priorityStyles: Record<PriorityKey, { label: string; bg: string; color: string }> = {
//   high: { label: 'عالية', bg: 'priority.high.bg', color: 'priority.high.color' },
//   medium: { label: 'متوسطة', bg: 'priority.medium.bg', color: 'priority.medium.color' },
//   low: { label: 'منخفضة', bg: 'priority.low.bg', color: 'priority.low.color' },
// };
export const ticketPriorities = [
  { id: 1, label: 'منخفضة', bg: 'priority.low.bg', color: 'priority.low.color' },
  { id: 2, label: 'متوسطة', bg: 'priority.medium.bg', color: 'priority.medium.color' },
  { id: 3, label: 'عالية', bg: 'priority.high.bg', color: 'priority.high.color' },
  // { id: 4, label: 'حرجة', bg: 'priority.critical.bg', color: 'priority.critical.color' }, // لو عندك Critical
];
