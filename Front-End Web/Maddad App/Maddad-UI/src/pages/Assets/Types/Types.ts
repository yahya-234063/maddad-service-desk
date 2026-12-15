// UI types only (no backend / DTO shapes here)

// The status keys the UI knows how to show (chip text + color)
export type AssetStatus = 'Available' | 'InMaintenance' | 'InUse' | 'Retired';

// The value of the status filter: one status, or 'all'
export type StatusFilter = AssetStatus | 'all';

export const Status = {
  Available: 1,
  InUse: 2,
  InMaintenance: 3,
  Retired: 4,
} as const;

export type AssetStatusFiltring = (typeof Status)[keyof typeof Status];
export type Status = AssetStatusFiltring | 'all';
// One option inside a select (location, employee, category)
export interface FilterOption {
  value: number;
  label: string;
}
