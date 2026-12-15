// import { Box } from '@mui/material';
// import StateCard from './StateCard';

// import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import ErrorIcon from '@mui/icons-material/Error';
// import PeopleIcon from '@mui/icons-material/People';

// export default function Home() {
//   return (
//     <>
//       <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', p: 4 }}>
//         <Box sx={{ flex: '1 1 200px' }}>
//           <StateCard
//             title="إجمالي التذاكر"
//             value={32}
//             icon={<ConfirmationNumberIcon fontSize="inherit" />}
//             colorVariant="blue"
//           />
//         </Box>

//         <Box sx={{ flex: '1 1 200px' }}>
//           <StateCard
//             title="تذكرة مكتملة"
//             value={18}
//             icon={<CheckCircleIcon fontSize="inherit" />}
//             colorVariant="green"
//           />
//         </Box>

//         <Box sx={{ flex: '1 1 200px' }}>
//           <StateCard
//             title="تذاكر قيد المعالجة"
//             value={6}
//             icon={<ErrorIcon fontSize="inherit" />}
//             colorVariant="orange"
//           />
//         </Box>

//         <Box sx={{ flex: '1 1 200px' }}>
//           <StateCard
//             title="مستخدم نشط"
//             value={24}
//             icon={<PeopleIcon fontSize="inherit" />}
//             colorVariant="purple"
//           />
//         </Box>
//       </Box>
//     </>
//   );
// }
import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { BarChart } from '@mui/x-charts/BarChart';
import StateCard from './StateCard';

import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import PeopleIcon from '@mui/icons-material/People';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TimerIcon from '@mui/icons-material/Timer';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

// ============================================================
// بيانات وهمية (Mock Data) - مؤقتة لعرض الواجهة فقط
// استبدلها ببيانات الباك إند (Redux / API) عند الربط
// ============================================================

interface AttentionTicket {
  id: number;
  title: string;
  ticketNumber: string;
  dueAt: string;
  priority: string;
  priorityColor: 'error' | 'warning';
}

interface ExpiringWarranty {
  id: number;
  assetName: string;
  assetTag: string;
  warrantyExpirationDate: string;
}

interface StatusItem {
  id: number;
  label: string;
  value: number;
  color: string;
}

interface SlaItem {
  id: number;
  label: string;
  value: number;
  color: 'error' | 'warning' | 'info' | 'success';
}

const attentionTickets: AttentionTicket[] = [
  {
    id: 1,
    title: 'الطابعة لا تعمل',
    ticketNumber: 'TCK-1001',
    dueAt: '2026-12-07',
    priority: 'High',
    priorityColor: 'warning',
  },
  {
    id: 2,
    title: 'اللابتوب بطيء جدًا',
    ticketNumber: 'TCK-1002',
    dueAt: '2026-12-06',
    priority: 'Critical',
    priorityColor: 'error',
  },
  {
    id: 3,
    title: 'لا يوجد اتصال بالشبكة',
    ticketNumber: 'TCK-1003',
    dueAt: '2026-12-08',
    priority: 'High',
    priorityColor: 'warning',
  },
];

const expiringWarranties: ExpiringWarranty[] = [
  { id: 1, assetName: 'Dell Latitude 5440', assetTag: 'AST-0001', warrantyExpirationDate: '2026-12-20' },
  { id: 2, assetName: 'HP LaserJet Pro', assetTag: 'AST-0014', warrantyExpirationDate: '2027-01-05' },
  { id: 3, assetName: 'Dell Monitor 24 inch', assetTag: 'AST-0032', warrantyExpirationDate: '2027-01-15' },
];

const ticketsByStatus: StatusItem[] = [
  { id: 0, label: 'مفتوحة', value: 8, color: '#42a5f5' },
  { id: 1, label: 'مسندة', value: 5, color: '#ab7df0' },
  { id: 2, label: 'قيد المعالجة', value: 6, color: '#ffa726' },
  { id: 3, label: 'تم الحل', value: 4, color: '#26c6da' },
  { id: 4, label: 'مغلقة', value: 14, color: '#66bb6a' },
  { id: 5, label: 'ملغاة', value: 2, color: '#9e9e9e' },
];

const technicianNames: string[] = ['أحمد', 'خالد', 'سامر', 'ليث'];
const technicianTickets: number[] = [9, 6, 4, 2];

const slaItems: SlaItem[] = [
  { id: 1, label: 'Critical', value: 60, color: 'error' },
  { id: 2, label: 'High', value: 75, color: 'warning' },
  { id: 3, label: 'Medium', value: 90, color: 'info' },
  { id: 4, label: 'Low', value: 96, color: 'success' },
];

export default function Home() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 4 }}>
      {/* البطاقات: 4 في كل صف */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="إجمالي التذاكر"
            value={32}
            icon={<ConfirmationNumberIcon fontSize="inherit" />}
            colorVariant="blue"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="تذكرة مكتملة"
            value={18}
            icon={<CheckCircleIcon fontSize="inherit" />}
            colorVariant="green"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="تذاكر قيد المعالجة"
            value={6}
            icon={<ErrorIcon fontSize="inherit" />}
            colorVariant="orange"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="مستخدم نشط"
            value={24}
            icon={<PeopleIcon fontSize="inherit" />}
            colorVariant="purple"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="تذاكر حرجة"
            value={3}
            icon={<PriorityHighIcon fontSize="inherit" />}
            colorVariant="orange"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="تذاكر متجاوزة للوقت"
            value={2}
            icon={<AccessTimeIcon fontSize="inherit" />}
            colorVariant="purple"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="متوسط وقت الحل (ساعة)"
            value={5}
            icon={<TimerIcon fontSize="inherit" />}
            colorVariant="blue"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px', maxWidth: { md: 'calc(25% - 12px)' } }}>
          <StateCard
            title="كفالات تنتهي قريبًا"
            value={3}
            icon={<VerifiedUserIcon fontSize="inherit" />}
            colorVariant="green"
          />
        </Box>
      </Box>

      {/* الرسوم: دائري + أفقي */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 350px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                التذاكر حسب الحالة
              </Typography>

              <PieChart
                series={[
                  {
                    data: ticketsByStatus,
                    innerRadius: 60,
                    outerRadius: 100,
                    paddingAngle: 2,
                    cornerRadius: 4,
                  },
                ]}
                height={300}
                sx={{ '& .MuiPieArc-root': { stroke: 'none' } }}
              />
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '2 1 450px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                التذاكر حسب الفني
              </Typography>

              <BarChart
                layout="horizontal"
                yAxis={[{ scaleType: 'band', data: technicianNames }]}
                series={[{ data: technicianTickets, color: '#42a5f5' }]}
                height={300}
              />
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* القوائم: تذاكر + كفالات + SLA */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {/* تذاكر تحتاج انتباهًا */}
        <Box sx={{ flex: '1 1 300px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">تذاكر تحتاج انتباهًا</Typography>

              <List>
                {attentionTickets.map((ticket) => (
                  <ListItem key={ticket.id} divider>
                    <ListItemText
                      primary={ticket.title}
                      secondary={`${ticket.ticketNumber} - ${ticket.dueAt}`}
                    />
                    <Chip label={ticket.priority} color={ticket.priorityColor} size="small" />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* كفالات تنتهي قريبًا */}
        <Box sx={{ flex: '1 1 300px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">كفالات تنتهي قريبًا</Typography>

              <List>
                {expiringWarranties.map((asset) => (
                  <ListItem key={asset.id} divider>
                    <ListItemText primary={asset.assetName} secondary={asset.assetTag} />
                    <Chip label={asset.warrantyExpirationDate} variant="outlined" size="small" />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* التزام SLA */}
        <Box sx={{ flex: '1 1 300px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                الالتزام بالـ SLA
              </Typography>

              {slaItems.map((item) => (
                <Box key={item.id} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">{item.label}</Typography>
                    <Typography variant="body2">{item.value}%</Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.value}
                    color={item.color}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
