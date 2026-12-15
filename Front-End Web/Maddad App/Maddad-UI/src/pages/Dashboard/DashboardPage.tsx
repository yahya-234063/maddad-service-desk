import { Box, Stack } from '@mui/material';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import DesktopWindowsOutlinedIcon from '@mui/icons-material/DesktopWindowsOutlined';
// import WelcomeBanner from './Components/WelcomeBanner';
import DashboardStatCard from './Components/DashboardStatCard';
import TicketsBarCard from './Components/TicketsBarCard';
import TicketsDonutCard from './Components/TicketsDonutCard';
// import AssetsOverviewCard from './Components/AssetsOverviewCard';
// import RecentActivityCard from './Components/RecentActivityCard';
import AssetStatusCard from './Components/AssetStatusCard';
import AssetTypesBarCard from './Components/AssetTypesBarCard';
import TeamPerformanceCard from './Components/TeamPerformanceCard';
// ---------------------------------------------------------------
// STATIC DUMMY DATA - for demonstrating the UI only.
// Delete this and use your real data (it should come grouped from the backend).
// ---------------------------------------------------------------
const weeks = ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'];
const incoming = [18, 23, 24, 31];
const closed = [14, 19, 20, 27];

const ticketStatus = [
  { label: 'مفتوحة', value: 18, percent: 45, color: 'blue' as const },
  { label: 'قيد المعالجة', value: 12, percent: 30, color: 'orange' as const },
  { label: 'مغلقة', value: 10, percent: 25, color: 'green' as const },
];

// const assetsByType = [
//   { label: 'حاسوب محمول', value: 100, percent: 40, color: 'blue' as const },
//   { label: 'حاسوب مكتبي', value: 72, percent: 29, color: 'green' as const },
//   { label: 'شاشات', value: 50, percent: 20, color: 'orange' as const },
//   { label: 'أخرى', value: 26, percent: 11, color: 'purple' as const },
// ];

// const assetsByStatus = [
//   { label: 'نشطة', value: 205, kind: 'active' as const },
//   { label: 'تحت الصيانة', value: 12, kind: 'maintenance' as const },
//   { label: 'غير نشطة', value: 31, kind: 'inactive' as const },
// ];

// const activities = [
//   { id: 1, kind: 'ticketClosed' as const, text: 'تم إغلاق التذكرة رقم #1042', time: 'منذ 10 دقائق' },
//   { id: 2, kind: 'assetAdded' as const, text: 'تم إضافة جهاز جديد: HP LaserJet', time: 'منذ 25 دقيقة' },
//   { id: 3, kind: 'assetAssigned' as const, text: 'تم إسناد جهاز إلى الموظف: محمد خالد', time: 'منذ ساعة' },
//   { id: 4, kind: 'ticketUpdated' as const, text: 'تم تحديث حالة التذكرة رقم #1039', time: 'منذ ساعتين' },
//   { id: 5, kind: 'userAdded' as const, text: 'تم إضافة مستخدم جديد: عمر السعدي', time: 'منذ 3 ساعات' },
// ];

// ---------------------------------------------------------------
// Page: the cards + the charts. Now everything is fixed so you can see the UI.
// ---------------------------------------------------------------
export default function DashboardPage() {
  return (
    <Stack spacing={2.5} dir="rtl" sx={{ width: '100%' }}>
      {/* Row 1: 4 number cards */}
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        <DashboardStatCard
          title="إجمالي الأجهزة"
          value={248}
          icon={<DesktopWindowsOutlinedIcon fontSize="inherit" />}
          color="blue"
          change={{ text: '+2%', direction: 'up', isGood: true }}
          trend={[3, 4, 4, 6, 5, 7, 8]}
        />
        <DashboardStatCard
          title="التذاكر المفتوحة"
          value={18}
          icon={<ConfirmationNumberOutlinedIcon fontSize="inherit" />}
          color="purple"
          change={{ text: '+1', direction: 'up', isGood: false }}
          trend={[2, 3, 2, 4, 3, 5, 6]}
        />
        <DashboardStatCard
          title="الأجهزة قيد الصيانة"
          value={12}
          icon={<BuildOutlinedIcon fontSize="inherit" />}
          color="orange"
          change={{ text: '-1', direction: 'down', isGood: true }}
          trend={[5, 4, 5, 3, 4, 3, 4]}
        />
        <DashboardStatCard
          title="المستخدمون النشطون"
          value={86}
          icon={<PeopleAltRoundedIcon fontSize="inherit" />}
          color="green"
          change={{ text: '+3%', direction: 'up', isGood: true }}
          trend={[3, 3, 4, 5, 5, 7, 8]}
        />
      </Box>

      {/* Row 2: tickets by week + tickets by status */}
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' },
        }}
      >
        <TicketsBarCard weeks={weeks} incoming={incoming} closed={closed} />
        <TicketsDonutCard items={ticketStatus} total={40} />
      </Box>

      {/* Row 3: assets + recent activity */}
      <Box
        sx={{
          flex: 1, // 👈 يملأ المساحة المتبقية تحت تلقائياً بدون زيادة أو نقصان
          minHeight: 0,
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, 1fr)' },
        }}
      >
        <AssetStatusCard />
        <AssetTypesBarCard />
        <TeamPerformanceCard />
      </Box>
    </Stack>
  );
}
