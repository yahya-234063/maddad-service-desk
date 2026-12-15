import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  direction: 'rtl',
  spacing: 6,
  colorSchemes: {
    light: {
      palette: {
        sidebar: {
          bg: '#0d1f33',
          border: '#1e293b',
          text: '#ffffff',
        },
        priority: {
          high: { bg: '#fdeaea', color: '#e53935' },
          medium: { bg: '#fff3e0', color: '#fb8c00' },
          low: { bg: '#e8f5e9', color: '#43a047' },
        },

        statCards: {
          blue: { bg: '#eef5ff', icon: '#2563eb', text: '#1e3a8a' },
          orange: { bg: '#fff7ed', icon: '#ea580c', text: '#7c2d12' },
          green: { bg: '#ecfdf5', icon: '#10b981', text: '#064e3b' },
          purple: { bg: '#f5f3ff', icon: '#7c3aed', text: '#4c1d95' },
        },
        genral: {
          text: '#000000',
        },
        // NEW
        tableHeader: {
          bg: '#f5f5fa',
          text: '#000000',
        },
        userRole: {
          admin: { bg: '#dcfce7', color: '#15803d' },
          employee: { bg: '#dbeafe', color: '#1d4ed8' },
          technician: { bg: '#ede9fe', color: '#6d28d9' },
        },
        userStatus: {
          active: { bg: '#dcfce7', color: '#15803d' },
          inactive: { bg: '#f3f4f6', color: '#4b5563' },
        },
        userActions: {
          view: { bg: 'rgba(80, 226, 13, 0.16)', color: '#6fdc26' },
          edit: { bg: '#dbeafe', color: '#2563eb' },
          deactivate: { bg: '#fee2e2', color: '#dc2626' },
          activate: { bg: '#dcfce7', color: '#15803d' },
        },
        assetStatus: {
          available: { bg: '#ecfdf5', color: '#10b981' }, // أخضر للمتاح
          inUse: { bg: '#eff6ff', color: '#3b82f6' }, // أزرق للمسند
          maintenance: { bg: '#fff7ed', color: '#f97316' }, // برتقالي للصيانة
          retired: { bg: '#fef2f2', color: '#ef4444' }, // أحمر للتالف
        },
      },
    },
    dark: {
      palette: {
        sidebar: {
          bg: '#0d1f33',
          border: '#1e293b',
          text: '#ffffff',
        },
        priority: {
          high: { bg: 'rgba(229,57,53,0.16)', color: '#ef9a9a' },
          medium: { bg: 'rgba(251,140,0,0.16)', color: '#ffcc80' },
          low: { bg: 'rgba(67,160,71,0.16)', color: '#a5d6a7' },
        },

        statCards: {
          blue: {
            bg: 'rgba(37, 99, 235, 0.15)',
            icon: '#60a5fa',
            text: '#bfdbfe',
          },
          orange: {
            bg: 'rgba(234, 88, 12, 0.15)',
            icon: '#fb923c',
            text: '#fed7aa',
          },
          green: {
            bg: 'rgba(16, 185, 129, 0.15)',
            icon: '#34d399',
            text: '#a7f3d0',
          },
          purple: {
            bg: 'rgba(124, 58, 237, 0.15)',
            icon: '#a78bfa',
            text: '#ddd6fe',
          },
        },
        genral: {
          text: '#ffffff',
        },
        // NEW
        tableHeader: {
          bg: 'rgb(9, 31, 54)',
          text: '#ffffff',
        },
        userRole: {
          admin: { bg: 'rgba(34,197,94,0.16)', color: '#86efac' },
          employee: { bg: 'rgba(59,130,246,0.16)', color: '#93c5fd' },
          technician: { bg: 'rgba(139,92,246,0.16)', color: '#c4b5fd' },
        },
        userStatus: {
          active: { bg: 'rgba(34,197,94,0.16)', color: '#86efac' },
          inactive: { bg: 'rgba(156,163,175,0.16)', color: '#d1d5db' },
        },
        userActions: {
          view: { bg: 'rgba(80, 226, 13, 0.16)', color: '#6fdc26' },
          edit: { bg: 'rgba(59,130,246,0.16)', color: '#93c5fd' },
          deactivate: { bg: 'rgba(239,68,68,0.16)', color: '#fca5a5' },
          activate: { bg: 'rgba(34,197,94,0.16)', color: '#86efac' },
        },

        assetStatus: {
          available: { bg: 'rgba(16, 185, 129, 0.15)', color: '#34d399' },
          inUse: { bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' },
          maintenance: { bg: 'rgba(249, 115, 22, 0.15)', color: '#fb923c' },
          retired: { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171' },
        },
      },
    },
  },
  typography: {
    fontFamily: '"IBM", "Segoe UI", Roboto, sans-serif',
  },
  components: {
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '12px',
          '&:last-child': { paddingBottom: '12px' },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '8px 12px',
        },
      },
    },
  },
});
