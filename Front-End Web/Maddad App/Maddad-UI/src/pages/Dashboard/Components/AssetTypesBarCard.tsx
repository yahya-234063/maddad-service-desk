// import { Box, Paper, Typography } from '@mui/material';
// import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';

// const typesData = [
//   { label: 'لابتوب', value: 72, color: '#3b82f6' },
//   { label: 'سطح مكتبي', value: 54, color: '#60a5fa' },
//   { label: 'شاشة', value: 40, color: '#34d399' },
//   { label: 'طابعة', value: 36, color: '#fbbf24' },
//   { label: 'موبايل', value: 28, color: '#94a3b8' },
//   { label: 'سيرفر', value: 18, color: '#475569' },
// ];

// export default function AssetTypesBarCard() {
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
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//           الأجهزة حسب النوع
//         </Typography>
//         <BarChartRoundedIcon sx={{ fontSize: '1.1rem', color: 'primary.main' }} />
//       </Box>

//       {/* الأعمدة البيانية المصغرة */}
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'flex-end',
//           justifyContent: 'space-around',
//           height: 110,
//           pt: 2,
//           px: 1,
//         }}
//       >
//         {typesData.map((item) => (
//           <Box
//             key={item.label}
//             sx={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               gap: 0.5,
//               height: '100%',
//               justifyContent: 'flex-end',
//             }}
//           >
//             <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 'bold' }}>
//               {item.value}
//             </Typography>
//             <Box
//               sx={{
//                 width: 16,
//                 height: `${(item.value / 80) * 100}%`,
//                 bgcolor: item.color,
//                 borderRadius: '4px 4px 0 0',
//               }}
//             />
//             <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary', mt: 0.5 }}>
//               {item.label}
//             </Typography>
//           </Box>
//         ))}
//       </Box>
//     </Paper>
//   );
// }
import { Box, Paper, Typography } from '@mui/material';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import LaptopMacRoundedIcon from '@mui/icons-material/LaptopMacRounded';
import DesktopWindowsRoundedIcon from '@mui/icons-material/DesktopWindowsRounded';
import MonitorRoundedIcon from '@mui/icons-material/MonitorRounded';
import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import SmartphoneRoundedIcon from '@mui/icons-material/SmartphoneRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';

const typesData = [
  {
    label: 'لابتوب',
    value: 72,
    gradient: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%)',
    Icon: LaptopMacRoundedIcon,
  },
  {
    label: 'مكتبي',
    value: 54,
    gradient: 'linear-gradient(180deg, #60a5fa 0%, #2563eb 100%)',
    Icon: DesktopWindowsRoundedIcon,
  },
  {
    label: 'شاشة',
    value: 40,
    gradient: 'linear-gradient(180deg, #34d399 0%, #059669 100%)',
    Icon: MonitorRoundedIcon,
  },
  {
    label: 'طابعة',
    value: 36,
    gradient: 'linear-gradient(180deg, #fbbf24 0%, #d97706 100%)',
    Icon: PrintRoundedIcon,
  },
  {
    label: 'موبايل',
    value: 28,
    gradient: 'linear-gradient(180deg, #a78bfa 0%, #7c3aed 100%)',
    Icon: SmartphoneRoundedIcon,
  },
  {
    label: 'سيرفر',
    value: 18,
    gradient: 'linear-gradient(180deg, #94a3b8 0%, #475569 100%)',
    Icon: DnsRoundedIcon,
  },
];

export default function AssetTypesBarCard() {
  const maxVal = 80;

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
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
          الأجهزة حسب النوع
        </Typography>
        <BarChartRoundedIcon sx={{ fontSize: '1.2rem', color: 'primary.main' }} />
      </Box>

      {/* الأعمدة + الأيقونات */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 1,
          pt: 1.5,
          px: 0.5,
        }}
      >
        {typesData.map(({ label, value, gradient, Icon }) => (
          <Box
            key={label}
            sx={{
              flex: 1,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            {/* الرقم فوق العمود */}
            <Typography
              variant="caption"
              sx={{ fontWeight: 'bold', color: 'text.primary', mb: 0.5, fontSize: '0.75rem' }}
            >
              {value}
            </Typography>

            {/* العمود بتدرج لوني */}
            <Box
              sx={{
                width: 24,
                height: `${(value / maxVal) * 65}%`,
                minHeight: 16,
                background: gradient,
                borderRadius: '6px 6px 2px 2px',
                transition: 'height 0.4s ease',
              }}
            />

            {/* خط فاصل خفيف */}
            <Box sx={{ width: '100%', height: '1px', bgcolor: 'divider', my: 0.75 }} />

            {/* الأيقونة + الاسم */}
            <Icon sx={{ fontSize: '1.05rem', color: 'text.secondary', mb: 0.25 }} />
            <Typography
              variant="caption"
              sx={{ fontSize: '0.7rem', color: 'text.secondary', whiteSpace: 'nowrap' }}
            >
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
