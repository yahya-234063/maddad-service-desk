// import { Box, Paper, Typography } from '@mui/material';
// import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';

// export default function AssetStatusCard() {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.5,
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//           حالة الأجهزة
//         </Typography>
//         <ComputerRoundedIcon sx={{ fontSize: '1.1rem', color: 'primary.main' }} />
//       </Box>

//       {/* Content: Donut/Gauge + Legend */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', my: 'auto' }}>
//         {/* محاكاة دائرة النسبة المئوية */}
//         <Box
//           sx={{
//             position: 'relative',
//             display: 'inline-flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//           }}
//         >
//           <Box
//             sx={{
//               width: 90,
//               height: 90,
//               borderRadius: '50%',
//               border: '8px solid',
//               borderColor: 'success.main',
//               borderTopColor: 'transparent',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//             }}
//           >
//             <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
//               86%
//             </Typography>
//           </Box>
//         </Box>

//         {/* Legend */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
//             <Typography variant="caption" sx={{ color: 'text.secondary', flex: 1 }}>
//               نشطة
//             </Typography>
//             <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
//               213
//             </Typography>
//           </Box>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'warning.main' }} />
//             <Typography variant="caption" sx={{ color: 'text.secondary', flex: 1 }}>
//               صيانة
//             </Typography>
//             <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
//               12
//             </Typography>
//           </Box>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'text.disabled' }} />
//             <Typography variant="caption" sx={{ color: 'text.secondary', flex: 1 }}>
//               غير نشطة
//             </Typography>
//             <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
//               23
//             </Typography>
//           </Box>
//         </Box>
//       </Box>

//       {/* Bottom Bar Total */}
//       <Box sx={{ mt: 1, p: 0.75, borderRadius: 1.5, bgcolor: 'action.hover', textAlign: 'center' }}>
//         <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
//           إجمالي الأجهزة: 248
//         </Typography>
//       </Box>
//     </Paper>
//   );
// }
import { Box, CircularProgress, Paper, Typography } from '@mui/material';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';

const statusList = [
  { label: 'نشطة', value: 213, color: '#22c55e' },
  { label: 'صيانة', value: 12, color: '#f97316' },
  { label: 'غير نشطة', value: 23, color: '#94a3b8' },
];

export default function AssetStatusCard() {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        p: 1.75,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      {/* العنوان */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
          حالة الأجهزة
        </Typography>
        <ComputerRoundedIcon sx={{ fontSize: '1.2rem', color: 'primary.main' }} />
      </Box>

      {/* الدائرة الاحترافية + التفاصيل */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', my: 'auto', py: 1 }}>
        <Box
          sx={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* الحلقة الخلفية الباهتة */}
          <CircularProgress
            variant="determinate"
            value={100}
            size={112}
            thickness={5}
            sx={{ color: 'rgba(255, 255, 255, 0.08)' }}
          />
          {/* حلقة النسبة الفعلية */}
          <CircularProgress
            variant="determinate"
            value={86}
            size={112}
            thickness={5}
            sx={{
              color: '#22c55e',
              position: 'absolute',
              left: 0,
              '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
            }}
          />
          <Box sx={{ position: 'absolute', textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1 }}>
              86%
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
              نشطة
            </Typography>
          </Box>
        </Box>

        {/* القائمة */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, minWidth: 120 }}>
          {statusList.map((item) => (
            <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: item.color }} />
              <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1, fontSize: '0.82rem' }}>
                {item.label}
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
              >
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* الشريط السفلي */}
      <Box
        sx={{
          py: 0.9,
          px: 1.5,
          borderRadius: 1.5,
          bgcolor: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          textAlign: 'center',
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'primary.main', fontSize: '0.82rem' }}>
          إجمالي الأجهزة: 248
        </Typography>
      </Box>
    </Paper>
  );
}
