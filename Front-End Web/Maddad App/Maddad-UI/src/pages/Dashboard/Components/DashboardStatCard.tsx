// import type { ReactNode } from 'react';
// import { Box, Paper, Typography } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
// import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
// import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
// import type { StatColor } from '../Types/Types';

// interface StatChange {
//   text: string; // example: +3%
//   direction: 'up' | 'down';
//   isGood: boolean; // true = green, false = red (example: more open tickets is bad)
// }

// interface DashboardStatCardProps {
//   title: string;
//   value: number;
//   icon: ReactNode;
//   color: StatColor;
//   change: StatChange;
//   trend: number[]; // the points of the small line
// }

// export default function DashboardStatCard({
//   title,
//   value,
//   icon,
//   color,
//   change,
//   trend,
// }: DashboardStatCardProps) {
//   // The charts need real color values, so we read them from the theme
//   const theme = useTheme();
//   const palette = (theme.vars || theme).palette;

//   const ChangeIcon = change.direction === 'up' ? ArrowUpwardRoundedIcon : ArrowDownwardRoundedIcon;

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}
//     >
//       {/* Top: icon + title */}
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//         <Box
//           sx={{
//             width: 44,
//             height: 44,
//             borderRadius: 2,
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             fontSize: 24,
//             bgcolor: `statCards.${color}.bg`,
//             color: `statCards.${color}.icon`,
//           }}
//         >
//           {icon}
//         </Box>
//         <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{title}</Typography>
//       </Box>

//       {/* The number */}
//       <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>
//         {value}
//       </Typography>

//       {/* Bottom: the small line + the change */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
//         <Box dir="ltr" sx={{ flex: 1, minWidth: 0 }}>
//           <SparkLineChart
//             data={trend}
//             height={40}
//             curve="natural"
//             area
//             color={palette.statCards[color].icon}
//           />
//         </Box>

//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 0.5,
//             color: change.isGood ? 'userStatus.active.color' : 'userActions.deactivate.color',
//           }}
//         >
//           <ChangeIcon fontSize="small" />
//           <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'inherit' }}>
//             {change.text}
//           </Typography>
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
// // // }
// import type { ReactNode } from 'react';
// import { Box, Paper, Typography } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
// import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
// import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
// import type { StatColor } from '../Types/Types';

// interface StatChange {
//   text: string;
//   direction: 'up' | 'down';
//   isGood: boolean;
// }

// interface DashboardStatCardProps {
//   title: string;
//   value: number;
//   icon: ReactNode;
//   color: StatColor;
//   change: StatChange;
//   trend: number[];
// }

// export default function DashboardStatCard({
//   title,
//   value,
//   icon,
//   color,
//   change,
//   trend,
// }: DashboardStatCardProps) {
//   const theme = useTheme();
//   const palette = (theme.vars || theme).palette;

//   const ChangeIcon = change.direction === 'up' ? ArrowUpwardRoundedIcon : ArrowDownwardRoundedIcon;

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.25, // 👈 ضغط الهوامش الداخلية لتوفر مساحة مذهلة
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//         gap: 1,
//       }}
//     >
//       {/* الصف العلوي: الأيقونة + العنوان + الرقم الكبير بجانبهم */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
//           <Box
//             sx={{
//               width: 34,
//               height: 34,
//               borderRadius: 1.25,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: 18,
//               bgcolor: `statCards.${color}.bg`,
//               color: `statCards.${color}.icon`,
//             }}
//           >
//             {icon}
//           </Box>
//           <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>
//             {title}
//           </Typography>
//         </Box>

//         {/* الرقم أصبح يشارك نفس السطر العلوي بشكل أنيق */}
//         <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
//           {value}
//         </Typography>
//       </Box>

//       {/* الصف السفلي: الرسم البياني المصغر + نسبة التغيير */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
//         <Box dir="ltr" sx={{ flex: 1, minWidth: 0, height: 26 }}>
//           <SparkLineChart
//             data={trend}
//             height={26}
//             curve="natural"
//             area
//             color={palette.statCards[color].icon}
//           />
//         </Box>

//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 0.25,
//             color: change.isGood ? 'userStatus.active.color' : 'userActions.deactivate.color',
//           }}
//         >
//           <ChangeIcon sx={{ fontSize: '0.9rem' }} />
//           <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'inherit' }}>
//             {change.text}
//           </Typography>
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
import type { ReactNode } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import type { StatColor } from '../Types/Types';

interface StatChange {
  text: string;
  direction: 'up' | 'down';
  isGood: boolean;
}

interface DashboardStatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: StatColor;
  change: StatChange;
  trend: number[];
}

export default function DashboardStatCard({
  title,
  value,
  icon,
  color,
  change,
  trend,
}: DashboardStatCardProps) {
  const theme = useTheme();
  const palette = (theme.vars || theme).palette;

  const ChangeIcon = change.direction === 'up' ? ArrowUpwardRoundedIcon : ArrowDownwardRoundedIcon;

  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        p: 1.75, // 👈 زيادة مساحة التنفس والارتفاع الداخلي للكارت
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        gap: 1.5, // 👈 زيادة المسافة بين الصفوف داخل البطاقة لتبدو أطول وأوضح
      }}
    >
      {/* الصف العلوي: الأيقونة + العنوان + الرقم الكبير بجانبهم */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 1.25,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              bgcolor: `statCards.${color}.bg`,
              color: `statCards.${color}.icon`,
            }}
          >
            {icon}
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>
            {title}
          </Typography>
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
          {value}
        </Typography>
      </Box>

      {/* الصف السفلي: الرسم البياني المصغر + نسبة التغيير */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box dir="ltr" sx={{ flex: 1, minWidth: 0, height: 35 }}>
          <SparkLineChart
            data={trend}
            height={35} // 👈 تكبير ارتفاع الخط البياني ليعطي عمقاً وحجماً أفضل للبطاقة
            curve="natural"
            area
            color={palette.statCards[color].icon}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.25,
            color: change.isGood ? 'userStatus.active.color' : 'userActions.deactivate.color',
          }}
        >
          <ChangeIcon sx={{ fontSize: '0.9rem' }} />
          <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'inherit' }}>
            {change.text}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}
