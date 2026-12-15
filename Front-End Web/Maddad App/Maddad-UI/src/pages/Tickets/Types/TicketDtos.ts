import type { TicketStatus } from './Types';
import type { TicketPriorities } from './Types';

export interface GetTicketsParams {
  page: number;
  pageSize: number;

  search?: string;
  statusId?: TicketStatus; // 0 = all statuses
  priorityId?: TicketPriorities;
  employeeId?: number; // 0 = all employees
  technicianId?: number; // 0 = all technicians
  isSlaBreached?: boolean | undefined;
}
export interface TicketFilterValues {
  search: string;
  statusId: TicketStatus; // 0 = all statuses
  PriorityId: TicketPriorities;
  employeeId: number; // 0 = all employees
  technicianId: number; // 0 = all technicians
  isSlaBreached: boolean | undefined;
}
// export interface TicketDto {
//   TicketId: number;
//   TicketNumber: number;
//   Title: string;
//   EmployeeName: string;
//   TechnicianName: string;
//   Priority: string;
//   PriorityId: number;
//   Status: string;
//   StatusId: number;
//   CreatedAt: Date;
//   DueAt: Date;
//   IsSlaBreached: boolean;
// }
export interface TicketDto {
  ticketId: number;
  ticketNumber: string; // لاحظ هنا نوعها string مش number
  title: string;
  employeeName: string;
  technicianName: string;
  priority: string;
  priorityId: number;
  status: string;
  statusId: number;
  createdAt: string; // الأفضل string في الفرونت إند لأنها بتيجي ISO
  dueAt: string;
  isSlaBreached: boolean;

  assetId?: number;
  assetTypeName?: string;
  assetModel?: string;
  assetSerialNo?: string;
  assetLocation?: string;
  assetImageUri?: string;
}
export interface AssignTicketDto {
  technicianId: number;
  ticketId: number;
}
export interface TicketPageDto {
  items: TicketDto[];
  totalCount: number;
}

//////////////////
// The backend DTOs of the tickets: a copy of the JSON we receive.
// Defined ONCE here. The table, the modals and the slice import from this file.

// ---------------------------------------------------------------
// TicketDto: one row of the tickets list
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// TicketDetailsDto: one ticket with all its details (the details page)
// Suggested from the Tickets table + the joins. Check it against your backend.
// ---------------------------------------------------------------
export interface TicketDetailsDto {
  ticketId: number;
  ticketNumber: string;
  title: string;
  description: string | null;
  employeeName: string; // Users.FullName of Tickets.UserID
  statusId: number;
  status: string;
  priorityId: number;
  priority: string;
  createdAt: string;
  dueAt: string | null;
  resolveAt: string | null;
  closedAt: string | null;
  isSlaBreached: boolean;
  // The linked asset. null = the ticket has no asset (AssetID is nullable)
  asset: {
    assetId: number;
    assetTag: string | null;
    typeName: string; // AssetType.Name
    model: string;
    serialNumber: string;
    location: string; // Location.LocationName
  } | null;
}

// ---------------------------------------------------------------
// TicketAssignmentDto: one row of TicketAssignments (who had the ticket and when)
// ---------------------------------------------------------------
export interface TicketAssignmentDto {
  assignmentId: number;
  technicianName: string; // Users.FullName of TechnicianID
  assignedAt: string;
  unassignedAt: string | null; // null = this is the current technician
}

// ---------------------------------------------------------------
// TicketStatusHistoryDto: one row of TicketStatusHistory
// ---------------------------------------------------------------
export interface TicketStatusHistoryDto {
  historyId: number;
  fromStatusId: number | null; // null = the creation of the ticket
  toStatusId: number;
  changedByName: string; // Users.FullName of ChangedBy
  changedAt: string;
}
