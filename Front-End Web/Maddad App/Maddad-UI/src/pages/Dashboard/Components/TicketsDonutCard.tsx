import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
import DonutChart from './DonutChart';
import type { StatColor } from '../Types/Types';

interface TicketStatusItem {
  label: string; // example: مفتوحة
  value: number;
  percent: number;
  color: StatColor;
}

interface TicketsDonutCardProps {
  items: TicketStatusItem[];
  total: number;
}

export default function TicketsDonutCard({ items, total }: TicketsDonutCardProps) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, p: 2.5 }}>
      {/* Title + period select (UI only) */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>توزيع التذاكر حسب الحالة</Typography>

        <TextField select size="small" value="month" sx={{ minWidth: 120 }}>
          {/* TODO: your state + the other periods */}
          <MenuItem value="month">هذا الشهر</MenuItem>
        </TextField>
      </Box>

      <Box
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, my: 'auto' }}
      >
        <DonutChart
          slices={items.map((item) => ({ value: item.value, color: item.color }))}
          centerValue={total}
          centerLabel="الإجمالي"
          size={135} // حجم طبيعي ومتناسق بدون scale مشوه
        />

        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {items.map((item) => (
            <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
              />
              <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary' }}>
                {item.label}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                {item.value}
              </Typography>
              <Typography variant="caption" sx={{ minWidth: 32, textAlign: 'end', color: 'text.secondary' }}>
                {item.percent}%
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}
// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// interface TicketStatusItem {
//   label: string;
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface TicketsDonutCardProps {
//   items: TicketStatusItem[];
//   total: number;
// }

// export default function TicketsDonutCard({ items, total }: TicketsDonutCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.5, // 👈 تقليل الـ padding الخارجي ليتوافق مع بقية الكروت المدمجة
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title + period select */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//           توزيع التذاكر حسب الحالة
//         </Typography>

//         <TextField
//           select
//           size="small"
//           value="month"
//           sx={{ minWidth: 100, '& .MuiInputBase-root': { height: 30, fontSize: '0.8rem' } }}
//         >
//           <MenuItem value="month" sx={{ fontSize: '0.8rem' }}>
//             هذا الشهر
//           </MenuItem>
//         </TextField>
//       </Box>

//       {/* Donut Chart + Legend */}
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexWrap: 'wrap',
//           gap: 2,
//           my: 'auto',
//         }}
//       >
//         <Box sx={{ transform: 'scale(0.85)' }}>
//           {' '}
//           {/* تصغير طفيف للرسم البياني الدائري ليحتويه الكارت براحة */}
//           <DonutChart
//             slices={items.map((item) => ({ value: item.value, color: item.color }))}
//             centerValue={total}
//             centerLabel="الإجمالي"
//           />
//         </Box>

//         {/* The legend */}
//         <Box sx={{ flex: 1, minWidth: 150, display: 'flex', flexDirection: 'column', gap: 1 }}>
//           {items.map((item) => (
//             <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <Box
//                 sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
//               />
//               <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary' }}>
//                 {item.label}
//               </Typography>
//               <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//                 {item.value}
//               </Typography>
//               <Typography variant="caption" sx={{ minWidth: 30, textAlign: 'end', color: 'text.secondary' }}>
//                 {item.percent}%
//               </Typography>
//             </Box>
//           ))}
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
