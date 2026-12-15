import PeopleIcon from '@mui/icons-material/People';
import { Home } from '@mui/icons-material';
import type { ReactNode } from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { ROLES } from '../../constants/role';
import HubIcon from '@mui/icons-material/Hub';
import PersonalVideoIcon from '@mui/icons-material/PersonalVideo';
import BallotOutlinedIcon from '@mui/icons-material/BallotOutlined';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
export interface SideBarBesideRole {
  path: string;
  icon: ReactNode;
  label: string;
  roles: number[];
}

export const SideBarItems: SideBarBesideRole[] = [
  {
    path: '/dashboard/Home',
    icon: <Home />,
    label: 'لوحة التحكم ',
    roles: [ROLES.Admin],
  },
  {
    path: '/dashboard/UserAdminstarter',
    icon: <PeopleIcon />,
    label: ' ادارة السمتخدمين',
    roles: [ROLES.Admin],
  },
  // {
  //   path: '/dashboard/analyzes',
  //   icon: <DashboardIcon />,
  //   label: 'التحليلات',
  //   roles: [ROLES.Admin],
  // },
  {
    path: '/dashboard/statistic',
    icon: <DashboardIcon />,
    label: 'الإحصائيات',
    roles: [ROLES.Admin],
  },
  {
    path: '/tickets/assignedTicket',
    icon: <PersonalVideoIcon />,
    label: 'التذاكر المسندة الي',
    roles: [ROLES.Technician, ROLES.Employee],
  },
  {
    path: '/tickets/TicketWating',
    icon: <BallotOutlinedIcon />,
    label: 'التذاكر بانتظاري',
    roles: [ROLES.Technician, ROLES.Employee],
  },
  {
    path: '/tickets/all',
    icon: <TimerOutlinedIcon />,
    label: 'جميع التذاكر',
    roles: [ROLES.Technician, ROLES.Employee, ROLES.Admin],
  },
  {
    path: '/tickets/internalnotes',
    icon: <EventNoteOutlinedIcon />,
    label: 'ملاحظاتي الداخلية',
    roles: [ROLES.Technician, ROLES.Employee],
  },
  {
    path: '/dashboard/manageAssest',
    icon: <HubIcon />,
    label: 'إدارة الاصول',
    roles: [ROLES.Admin],
  },
];
