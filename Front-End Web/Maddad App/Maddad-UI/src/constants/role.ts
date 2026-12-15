export const ROLES = {
  Admin: 1,
  Employee: 2,
  Technician: 4,
} as const;

export function toRole(value: unknown): number | null {
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}
export const ROLE_HOME: Record<number, string> = {
  [ROLES.Admin]: '/dashboard',
  [ROLES.Technician]: '/tickets',
  [ROLES.Employee]: '/tickets',
};

export const RoleName: Record<number, string> = {
  [ROLES.Admin]: 'مدير ',
  [ROLES.Technician]: 'تقني',
  [ROLES.Employee]: 'موظف',
};
