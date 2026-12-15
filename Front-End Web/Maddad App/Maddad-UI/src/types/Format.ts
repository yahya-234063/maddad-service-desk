// Small helpers to show the dates that come from the backend (ISO text like 2026-12-08T09:30:00)

// 2026-12-08
export const formatDate = (iso: string | null): string => (iso ? iso.slice(0, 10) : '-');

// 2026-12-08 09:30
export const formatDateTime = (iso: string | null): string =>
  iso ? `${iso.slice(0, 10)} ${iso.slice(11, 16)}` : '-';
