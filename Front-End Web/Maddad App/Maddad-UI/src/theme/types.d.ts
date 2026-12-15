import '@mui/material/styles';

type ChipColors = { bg: string; color: string };
type StatCardColor = {
  bg: string;
  icon: string;
  text: string;
};

declare module '@mui/material/styles' {
  // الألوان اللي بتقرأها من theme.palette
  interface Palette {
    sidebar: {
      bg: string;
      border: string;
      text: string;
    };
    priority: {
      high: ChipColors;
      medium: ChipColors;
      low: ChipColors;
    };
    statCards: {
      blue: StatCardColor;
      orange: StatCardColor;
      green: StatCardColor;
      purple: StatCardColor;
    };
    genral: {
      text: string;
    };
    tableHeader: {
      bg: string;
      text: string;
    };
    userRole: {
      admin: ChipColors;
      employee: ChipColors;
      technician: ChipColors;
    };
    userStatus: {
      active: ChipColors;
      inactive: ChipColors;
    };
    userActions: {
      view: ChipColors;
      edit: ChipColors;
      deactivate: ChipColors;
      activate: ChipColors;
    };
    assetStatus: {
      available: ChipColors;
      inUse: ChipColors;
      maintenance: ChipColors;
      retired: ChipColors;
    };
  }

  // الألوان اللي بتكتبها داخل createTheme
  interface PaletteOptions {
    sidebar?: {
      bg: string;
      border: string;
      text: string;
    };
    priority?: {
      high: ChipColors;
      medium: ChipColors;
      low: ChipColors;
    };
    statCards?: {
      blue: StatCardColor;
      orange: StatCardColor;
      green: StatCardColor;
      purple: StatCardColor;
    };
    genral?: {
      text: string;
    };
    tableHeader?: {
      bg: string;
      text: string;
    };
    userRole?: {
      admin: ChipColors;
      employee: ChipColors;
      technician: ChipColors;
    };
    userStatus?: {
      active: ChipColors;
      inactive: ChipColors;
    };
    userActions?: {
      view: ChipColors;
      edit: ChipColors;
      deactivate: ChipColors;
      activate: ChipColors;
    };
    assetStatus?: {
      available: ChipColors;
      inUse: ChipColors;
      maintenance: ChipColors;
      retired: ChipColors;
    };
  }
}
