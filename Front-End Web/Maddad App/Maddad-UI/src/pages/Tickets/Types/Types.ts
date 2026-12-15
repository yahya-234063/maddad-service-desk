// UI types only for the tickets pages (no backend / DTO shapes here)

// The priority keys the UI knows how to show (chip text + color)
export type PriorityKey = 'high' | 'medium' | 'low';

// One option inside a select (employee, technician)
export interface FilterOption {
  value: number;
  label: string;
}

export const Priorites = {
  all: 0,
  low: 1,
  Meduim: 2,
  High: 3,
  Critical: 4,
} as const;

export type TicketPriorities = (typeof Priorites)[keyof typeof Priorites];

// The values of the filters row. The page owns them.

export const Status = {
  all: 0,
  Open: 1,
  Assigned: 2,
  InProgress: 3,
  Resolved: 4,
  Closed: 5,
  Canceled: 6,
} as const;
export type TicketStatus = (typeof Status)[keyof typeof Status];
