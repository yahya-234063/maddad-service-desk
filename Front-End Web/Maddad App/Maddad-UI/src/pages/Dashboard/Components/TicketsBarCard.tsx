// import { Box, Paper, Typography } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import { BarChart } from '@mui/x-charts/BarChart';

// interface TicketsBarCardProps {
//   weeks: string[]; // example: ['الأسبوع 1', 'الأسبوع 2', ...]
//   incoming: number[]; // one number per week
//   closed: number[]; // one number per week
// }

// export default function TicketsBarCard({ weeks, incoming, closed }: TicketsBarCardProps) {
//   // The chart needs real color values, so we read them from the theme
//   const theme = useTheme();
//   const palette = (theme.vars || theme).palette;

//   return (
//     <Paper variant="outlined" sx={{ borderRadius: 3, p: 2.5 }}>
//       <Typography sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
//         حركة التذاكر خلال الأسابيع الأخيرة
//       </Typography>

//       {/* The chart is always left-to-right (the numbers axis is on the left) */}
//       <Box dir="ltr">
//         <BarChart
//           height={280}
//           xAxis={[{ scaleType: 'band', data: weeks }]}
//           series={[
//             { data: incoming, label: 'تذاكر واردة', color: palette.statCards.blue.icon },
//             { data: closed, label: 'تذاكر مغلقة', color: palette.statCards.green.icon },
//           ]}
//           borderRadius={6}
//           grid={{ horizontal: true }}
//         />
//       </Box>
//     </Paper>
//   );
// }
// import { Box, Paper, Typography } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import { BarChart } from '@mui/x-charts/BarChart';

// interface TicketsBarCardProps {
//   weeks: string[];
//   incoming: number[];
//   closed: number[];
// }

// export default function TicketsBarCard({ weeks, incoming, closed }: TicketsBarCardProps) {
//   const theme = useTheme();
//   const palette = (theme.vars || theme).palette;

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.25, // 👈 تقليل الهوامش الداخلية لتصبح متناسقة تماماً مع الكروت العلوية
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 0.5 }}>
//         حركة التذاكر خلال الأسابيع الأخيرة
//       </Typography>

//       {/* تقليص الارتفاع إلى 170 بكسل لتوفير مساحة عمودية مذهلة */}
//       <Box dir="ltr" sx={{ width: '100%', height: 170 }}>
//         <BarChart
//           height={170} // 👈 الارتفاع الجديد المضغوط
//           xAxis={[{ scaleType: 'band', data: weeks, categoryGapRatio: 0.35 }]}
//           series={[
//             { data: incoming, label: 'تذاكر واردة', color: palette.statCards.blue.icon },
//             { data: closed, label: 'تذاكر مغلقة', color: palette.statCards.green.icon },
//           ]}
//           borderRadius={4}
//           grid={{ horizontal: true }}
//           margin={{ top: 5, bottom: 20, left: 20, right: 10 }} // 👈 تقليل الهوامش الداخلية للرسم البياني
//         />
//       </Box>
//     </Paper>
//   );
// }
import { Box, Paper, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { BarChart } from '@mui/x-charts/BarChart';

interface TicketsBarCardProps {
  weeks: string[];
  incoming: number[];
  closed: number[];
}

export default function TicketsBarCard({ weeks, incoming, closed }: TicketsBarCardProps) {
  const theme = useTheme();
  const palette = (theme.vars || theme).palette;

  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        p: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 0.5 }}>
        حركة التذاكر خلال الأسابيع الأخيرة
      </Typography>

      {/* تقليص الارتفاع إلى 140 بكسل لضبط الصف بالكامل */}
      <Box dir="ltr" sx={{ width: '100%', height: 140 }}>
        <BarChart
          height={140}
          xAxis={[{ scaleType: 'band', data: weeks, categoryGapRatio: 0.35 }]}
          series={[
            { data: incoming, label: 'تذاكر واردة', color: palette.statCards.blue.icon },
            { data: closed, label: 'تذاكر مغلقة', color: palette.statCards.green.icon },
          ]}
          borderRadius={4}
          grid={{ horizontal: true }}
          margin={{ top: 5, bottom: 20, left: 20, right: 10 }}
        />
      </Box>
    </Paper>
  );
}
