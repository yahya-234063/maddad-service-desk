// import { Box, Link, Paper, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
// import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
// import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import type { StatColor } from '../Types/Types';

// type ActivityKind = 'ticketClosed' | 'assetAdded' | 'assetAssigned' | 'ticketUpdated' | 'userAdded';

// interface ActivityItem {
//   id: number;
//   kind: ActivityKind;
//   text: string; // example: تم إغلاق التذكرة رقم #1042
//   time: string; // example: منذ 10 دقائق
// }

// interface RecentActivityCardProps {
//   items: ActivityItem[];
//   onViewAll: () => void;
// }

// // The icon and the color of each kind of activity
// const kindStyle: Record<ActivityKind, { Icon: SvgIconComponent; color: StatColor }> = {
//   ticketClosed: { Icon: CheckCircleOutlineRoundedIcon, color: 'green' },
//   assetAdded: { Icon: DevicesRoundedIcon, color: 'blue' },
//   assetAssigned: { Icon: PersonOutlineRoundedIcon, color: 'blue' },
//   ticketUpdated: { Icon: BuildOutlinedIcon, color: 'orange' },
//   userAdded: { Icon: PersonAddAlt1RoundedIcon, color: 'purple' },
// };

// export default function RecentActivityCard({ items, onViewAll }: RecentActivityCardProps) {
//   return (
//     <Paper variant="outlined" sx={{ borderRadius: 3, p: 2.5 }}>
//       {/* Title + view all */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary' }}>
//           <HistoryRoundedIcon />
//           <Typography sx={{ fontWeight: 'bold' }}>آخر النشاطات</Typography>
//         </Box>

//         <Link
//           component="button"
//           type="button"
//           underline="hover"
//           onClick={onViewAll}
//           sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 'bold' }}
//         >
//           عرض الكل
//           <ArrowBackRoundedIcon fontSize="small" />
//         </Link>
//       </Box>

//       {/* The list */}
//       {items.map((item, index) => {
//         const { Icon, color } = kindStyle[item.kind];
//         return (
//           <Box
//             key={item.id}
//             sx={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: 1.5,
//               py: 1.25,
//               borderTop: index === 0 ? 'none' : '1px solid',
//               borderColor: 'divider',
//             }}
//           >
//             <Box
//               sx={{
//                 width: 34,
//                 height: 34,
//                 borderRadius: '50%',
//                 flexShrink: 0,
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 bgcolor: `statCards.${color}.bg`,
//                 color: `statCards.${color}.icon`,
//               }}
//             >
//               <Icon fontSize="small" />
//             </Box>

//             <Typography variant="body2" sx={{ flex: 1, color: 'text.primary' }}>
//               {item.text}
//             </Typography>

//             <Typography variant="caption" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
//               {item.time}
//             </Typography>
//           </Box>
//         );
//       })}
//     </Paper>
//   );
// }
// import { Box, Paper, Typography, Button } from '@mui/material';
// import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';

// interface ActivityItem {
//   id: number;
//   kind: string;
//   text: string;
//   time: string;
// }

// interface RecentActivityCardProps {
//   items: ActivityItem[];
//   onViewAll: () => void;
// }

// export default function RecentActivityCard({ items, onViewAll }: RecentActivityCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.25, // 👈 ضغط الهوامش الخارجية
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* رأس البطاقة */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography
//           variant="body2"
//           sx={{ fontWeight: 'bold', color: 'text.primary', display: 'flex', alignItems: 'center', gap: 0.5 }}
//         >
//           <AccessTimeRoundedIcon sx={{ fontSize: '1rem' }} /> آخر النشاطات
//         </Typography>
//         <Button size="small" onClick={onViewAll} sx={{ fontSize: '0.75rem', p: 0, minWidth: 'auto' }}>
//           عرض الكل ←
//         </Button>
//       </Box>

//       {/* قائمة النشاطات المدمجة */}
//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
//         {items
//           .slice(0, 4)
//           .slice(0, 4)
//           .map(
//             (
//               item, // عرض أول 4 عناصر لضمان عدم الطول
//             ) => (
//               <Box
//                 key={item.id}
//                 sx={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   p: 0.75,
//                   borderRadius: 1.5,
//                   bgcolor: 'rgba(255, 255, 255, 0.02)',
//                 }}
//               >
//                 <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 500 }}>
//                   {item.text}
//                 </Typography>
//                 <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
//                   {item.time}
//                 </Typography>
//               </Box>
//             ),
//           )}
//       </Box>
//     </Paper>
//   );
// }
import { Box, Paper, Typography, Button } from '@mui/material';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';

interface ActivityItem {
  id: number;
  kind: string;
  text: string;
  time: string;
}

interface RecentActivityCardProps {
  items: ActivityItem[];
  onViewAll: () => void;
}

export default function RecentActivityCard({ items, onViewAll }: RecentActivityCardProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        p: 1.75, // 👈 زيادة الهوامش لتتناسق مع الكارت المجاور
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      {/* رأس البطاقة */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 'bold',
            color: 'text.primary',
            display: 'flex',
            alignItems: 'center',
            gap: 0.75,
            fontSize: '0.9rem',
          }}
        >
          <AccessTimeRoundedIcon sx={{ fontSize: '1.1rem' }} /> آخر النشاطات
        </Typography>
        <Button size="small" onClick={onViewAll} sx={{ fontSize: '0.8rem', p: 0, minWidth: 'auto' }}>
          عرض الكل ←
        </Button>
      </Box>

      {/* قائمة النشاطات المبرزة بزيادة حجم الخطوط لملء الفراغ */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {items.slice(0, 4).map((item) => (
          <Box
            key={item.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 1, // 👈 مساحة داخلية أوسع للعنصر
              borderRadius: 1.5,
              bgcolor: 'rgba(255, 255, 255, 0.02)',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.85rem' }}>
              {item.text}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
              {item.time}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
