// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

// interface AssetTypeItem {
//   label: string; // example: حاسوب محمول
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface AssetStatusItem {
//   label: string; // example: نشطة
//   value: number;
//   kind: AssetStatusKind;
// }

// interface AssetsOverviewCardProps {
//   total: number;
//   byType: AssetTypeItem[];
//   byStatus: AssetStatusItem[];
// }

// // The icon and the colors of each status. The colors are paths to theme.ts.
// const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
//   active: {
//     Icon: CheckCircleOutlineRoundedIcon,
//     bg: 'userStatus.active.bg',
//     color: 'userStatus.active.color',
//   },
//   maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
//   inactive: {
//     Icon: PauseCircleOutlineRoundedIcon,
//     bg: 'userStatus.inactive.bg',
//     color: 'userStatus.inactive.color',
//   },
// };

// export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
//   return (
//     <Paper variant="outlined" sx={{ borderRadius: 3, p: 2.5 }}>
//       {/* Title + type select (UI only) */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
//         <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>إدارة الأصول التقنية</Typography>

//         <TextField select size="small" value="all" sx={{ minWidth: 130 }}>
//           {/* TODO: your state + the other types */}
//           <MenuItem value="all">جميع الأنواع</MenuItem>
//         </TextField>
//       </Box>

//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 3 }}>
//         {/* The status list */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, minWidth: 130 }}>
//           {byStatus.map((item) => {
//             const { Icon, bg, color } = statusStyle[item.kind];
//             return (
//               <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Box
//                   sx={{
//                     width: 30,
//                     height: 30,
//                     borderRadius: 1.5,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     bgcolor: bg,
//                     color: color,
//                   }}
//                 >
//                   <Icon fontSize="small" />
//                 </Box>
//                 <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary' }}>
//                   {item.label}
//                 </Typography>
//                 <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{item.value}</Typography>
//               </Box>
//             );
//           })}
//         </Box>

//         {/* The legend (by type) */}
//         <Box sx={{ minWidth: 190, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
//           {byType.map((item) => (
//             <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <Box
//                 sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
//               />
//               <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary' }}>
//                 {item.label}
//               </Typography>
//               <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{item.value}</Typography>
//               <Typography variant="body2" sx={{ minWidth: 40, textAlign: 'end', color: 'text.secondary' }}>
//                 ({item.percent}%)
//               </Typography>
//             </Box>
//           ))}
//         </Box>

//         {/* The donut */}
//         <DonutChart
//           slices={byType.map((item) => ({ value: item.value, color: item.color }))}
//           centerValue={total}
//           centerLabel="جهاز"
//         />
//       </Box>
//     </Paper>
//   );
// }

// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

// interface AssetTypeItem {
//   label: string;
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface AssetStatusItem {
//   label: string;
//   value: number;
//   kind: AssetStatusKind;
// }

// interface AssetsOverviewCardProps {
//   total: number;
//   byType: AssetTypeItem[];
//   byStatus: AssetStatusItem[];
// }

// const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
//   active: {
//     Icon: CheckCircleOutlineRoundedIcon,
//     bg: 'userStatus.active.bg',
//     color: 'userStatus.active.color',
//   },
//   maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
//   inactive: {
//     Icon: PauseCircleOutlineRoundedIcon,
//     bg: 'userStatus.inactive.bg',
//     color: 'userStatus.inactive.color',
//   },
// };

// export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1, // 👈 ضغط حاد وممتاز للهوامش الخارجية
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title + type select */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}>
//           إدارة الأصول التقنية
//         </Typography>

//         <TextField
//           select
//           size="small"
//           value="all"
//           sx={{ minWidth: 100, '& .MuiInputBase-root': { height: 26, fontSize: '0.75rem' } }}
//         >
//           <MenuItem value="all" sx={{ fontSize: '0.75rem' }}>
//             جميع الأنواع
//           </MenuItem>
//         </TextField>
//       </Box>

//       {/* Main Content Layout - مضغوط تماماً */}
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-around',
//           flexWrap: 'wrap',
//           gap: 1,
//           my: 'auto',
//         }}
//       >
//         {/* The status list */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, minWidth: 110 }}>
//           {byStatus.map((item) => {
//             const { Icon, bg, color } = statusStyle[item.kind];
//             return (
//               <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
//                 <Box
//                   sx={{
//                     width: 22,
//                     height: 22,
//                     borderRadius: 1,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     bgcolor: bg,
//                     color: color,
//                   }}
//                 >
//                   <Icon sx={{ fontSize: '0.85rem' }} />
//                 </Box>
//                 <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.7rem' }}>
//                   {item.label}
//                 </Typography>
//                 <Typography
//                   variant="caption"
//                   sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.7rem' }}
//                 >
//                   {item.value}
//                 </Typography>
//               </Box>
//             );
//           })}
//         </Box>

//         {/* The legend (by type) */}
//         <Box sx={{ minWidth: 130, display: 'flex', flexDirection: 'column', gap: 0.4 }}>
//           {byType.map((item) => (
//             <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
//               <Box
//                 sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
//               />
//               <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.7rem' }}>
//                 {item.label}
//               </Typography>
//               <Typography
//                 variant="caption"
//                 sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.7rem' }}
//               >
//                 {item.value}
//               </Typography>
//               <Typography
//                 variant="caption"
//                 sx={{ minWidth: 25, textAlign: 'end', color: 'text.secondary', fontSize: '0.65rem' }}
//               >
//                 ({item.percent}%)
//               </Typography>
//             </Box>
//           ))}
//         </Box>

//         {/* The donut (تصغير حجم الدائرة لتناسب الارتفاع المنخفض) */}
//         <Box sx={{ transform: 'scale(0.7)' }}>
//           <DonutChart
//             slices={byType.map((item) => ({ value: item.value, color: item.color }))}
//             centerValue={total}
//             centerLabel="جهاز"
//             size={140}
//           />
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

// interface AssetTypeItem {
//   label: string;
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface AssetStatusItem {
//   label: string;
//   value: number;
//   kind: AssetStatusKind;
// }

// interface AssetsOverviewCardProps {
//   total: number;
//   byType: AssetTypeItem[];
//   byStatus: AssetStatusItem[];
// }

// const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
//   active: {
//     Icon: CheckCircleOutlineRoundedIcon,
//     bg: 'userStatus.active.bg',
//     color: 'userStatus.active.color',
//   },
//   maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
//   inactive: {
//     Icon: PauseCircleOutlineRoundedIcon,
//     bg: 'userStatus.inactive.bg',
//     color: 'userStatus.inactive.color',
//   },
// };

// export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.25,
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title + type select */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//           إدارة الأصول التقنية
//         </Typography>

//         <TextField
//           select
//           size="small"
//           value="all"
//           sx={{ minWidth: 100, '& .MuiInputBase-root': { height: 28, fontSize: '0.75rem' } }}
//         >
//           <MenuItem value="all" sx={{ fontSize: '0.75rem' }}>
//             جميع الأنواع
//           </MenuItem>
//         </TextField>
//       </Box>

//       {/* Main Content Layout (أعمدة متناسقة ودائرة بحجم طبيعي 135) */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, my: 'auto' }}
//       >
//         {/* عمود الحالات */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//           {byStatus.map((item) => {
//             const { Icon, bg, color } = statusStyle[item.kind];
//             return (
//               <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Box
//                   sx={{
//                     width: 26,
//                     height: 26,
//                     borderRadius: 1.25,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     bgcolor: bg,
//                     color: color,
//                   }}
//                 >
//                   <Icon sx={{ fontSize: '1rem' }} />
//                 </Box>
//                 <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary' }}>
//                   {item.label}
//                 </Typography>
//                 <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//                   {item.value}
//                 </Typography>
//               </Box>
//             );
//           })}
//         </Box>

//         {/* عمود الأنواع */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
//           {byType.map((item) => (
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
//                 ({item.percent}%)
//               </Typography>
//             </Box>
//           ))}
//         </Box>

//         {/* الدائرة بنفس مقاس الدائرة العلوية تماماً وبدون scale مشوه */}
//         <DonutChart
//           slices={byType.map((item) => ({ value: item.value, color: item.color }))}
//           centerValue={total}
//           centerLabel="جهاز"
//           size={135}
//         />
//       </Box>
//     </Paper>
//   );
// }
// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

// interface AssetTypeItem {
//   label: string;
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface AssetStatusItem {
//   label: string;
//   value: number;
//   kind: AssetStatusKind;
// }

// interface AssetsOverviewCardProps {
//   total: number;
//   byType: AssetTypeItem[];
//   byStatus: AssetStatusItem[];
// }

// const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
//   active: {
//     Icon: CheckCircleOutlineRoundedIcon,
//     bg: 'userStatus.active.bg',
//     color: 'userStatus.active.color',
//   },
//   maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
//   inactive: {
//     Icon: PauseCircleOutlineRoundedIcon,
//     bg: 'userStatus.inactive.bg',
//     color: 'userStatus.inactive.color',
//   },
// };

// export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.75, // 👈 زيادة طفيفة ومتناسقة
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title + type select */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
//           إدارة الأصول التقنية
//         </Typography>

//         <TextField
//           select
//           size="small"
//           value="all"
//           sx={{ minWidth: 110, '& .MuiInputBase-root': { height: 32, fontSize: '0.8rem' } }}
//         >
//           <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>
//             جميع الأنواع
//           </MenuItem>
//         </TextField>
//       </Box>

//       {/* Main Content Layout (تكبير طفيف للعناصر والدائرة لتملأ الفراغ بجمالية) */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, my: 'auto' }}
//       >
//         {/* عمود الحالات */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
//           {byStatus.map((item) => {
//             const { Icon, bg, color } = statusStyle[item.kind];
//             return (
//               <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
//                 <Box
//                   sx={{
//                     width: 28,
//                     height: 28,
//                     borderRadius: 1.25,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     bgcolor: bg,
//                     color: color,
//                   }}
//                 >
//                   <Icon sx={{ fontSize: '1.1rem' }} />
//                 </Box>
//                 <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
//                   {item.label}
//                 </Typography>
//                 <Typography
//                   variant="body2"
//                   sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
//                 >
//                   {item.value}
//                 </Typography>
//               </Box>
//             );
//           })}
//         </Box>

//         {/* عمود الأنواع */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//           {byType.map((item) => (
//             <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
//               <Box
//                 sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
//               />
//               <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
//                 {item.label}
//               </Typography>
//               <Typography
//                 variant="body2"
//                 sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
//               >
//                 {item.value}
//               </Typography>
//               <Typography
//                 variant="caption"
//                 sx={{ minWidth: 35, textAlign: 'end', color: 'text.secondary', fontSize: '0.75rem' }}
//               >
//                 ({item.percent}%)
//               </Typography>
//             </Box>
//           ))}
//         </Box>

//         {/* تكبير الدائرة قليلاً لتصبح بحجم 145 لملء الفراغ السفلي بامتياز */}
//         <DonutChart
//           slices={byType.map((item) => ({ value: item.value, color: item.color }))}
//           centerValue={total}
//           centerLabel="جهاز"
//           size={145}
//         />
//       </Box>
//     </Paper>
//   );
// }
// import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
// import type { SvgIconComponent } from '@mui/icons-material';
// import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
// import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
// import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
// import DonutChart from './DonutChart';
// import type { StatColor } from '../Types/Types';

// type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

// interface AssetTypeItem {
//   label: string;
//   value: number;
//   percent: number;
//   color: StatColor;
// }

// interface AssetStatusItem {
//   label: string;
//   value: number;
//   kind: AssetStatusKind;
// }

// interface AssetsOverviewCardProps {
//   total: number;
//   byType: AssetTypeItem[];
//   byStatus: AssetStatusItem[];
// }

// const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
//   active: {
//     Icon: CheckCircleOutlineRoundedIcon,
//     bg: 'userStatus.active.bg',
//     color: 'userStatus.active.color',
//   },
//   maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
//   inactive: {
//     Icon: PauseCircleOutlineRoundedIcon,
//     bg: 'userStatus.inactive.bg',
//     color: 'userStatus.inactive.color',
//   },
// };

// export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.75, // 👈 زيادة طفيفة ومتناسقة
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       {/* Title + type select */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
//           إدارة الأصول التقنية
//         </Typography>

//         <TextField
//           select
//           size="small"
//           value="all"
//           sx={{ minWidth: 110, '& .MuiInputBase-root': { height: 32, fontSize: '0.8rem' } }}
//         >
//           <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>
//             جميع الأنواع
//           </MenuItem>
//         </TextField>
//       </Box>

//       {/* Main Content Layout (تكبير طفيف للعناصر والدائرة لتملأ الفراغ بجمالية) */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, my: 'auto' }}
//       >
//         {/* عمود الحالات */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
//           {byStatus.map((item) => {
//             const { Icon, bg, color } = statusStyle[item.kind];
//             return (
//               <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
//                 <Box
//                   sx={{
//                     width: 28,
//                     height: 28,
//                     borderRadius: 1.25,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     bgcolor: bg,
//                     color: color,
//                   }}
//                 >
//                   <Icon sx={{ fontSize: '1.1rem' }} />
//                 </Box>
//                 <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
//                   {item.label}
//                 </Typography>
//                 <Typography
//                   variant="body2"
//                   sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
//                 >
//                   {item.value}
//                 </Typography>
//               </Box>
//             );
//           })}
//         </Box>

//         {/* عمود الأنواع */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//           {byType.map((item) => (
//             <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
//               <Box
//                 sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
//               />
//               <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
//                 {item.label}
//               </Typography>
//               <Typography
//                 variant="body2"
//                 sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
//               >
//                 {item.value}
//               </Typography>
//               <Typography
//                 variant="caption"
//                 sx={{ minWidth: 35, textAlign: 'end', color: 'text.secondary', fontSize: '0.75rem' }}
//               >
//                 ({item.percent}%)
//               </Typography>
//             </Box>
//           ))}
//         </Box>

//         {/* تكبير الدائرة قليلاً لتصبح بحجم 145 لملء الفراغ السفلي بامتياز */}
//         <DonutChart
//           slices={byType.map((item) => ({ value: item.value, color: item.color }))}
//           centerValue={total}
//           centerLabel="جهاز"
//           size={145}
//         />
//       </Box>
//     </Paper>
//   );
// }
import { Box, MenuItem, Paper, TextField, Typography } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
import DonutChart from './DonutChart';
import type { StatColor } from '../Types/Types';

type AssetStatusKind = 'active' | 'maintenance' | 'inactive';

interface AssetTypeItem {
  label: string;
  value: number;
  percent: number;
  color: StatColor;
}

interface AssetStatusItem {
  label: string;
  value: number;
  kind: AssetStatusKind;
}

interface AssetsOverviewCardProps {
  total: number;
  byType: AssetTypeItem[];
  byStatus: AssetStatusItem[];
}

const statusStyle: Record<AssetStatusKind, { Icon: SvgIconComponent; bg: string; color: string }> = {
  active: {
    Icon: CheckCircleOutlineRoundedIcon,
    bg: 'userStatus.active.bg',
    color: 'userStatus.active.color',
  },
  maintenance: { Icon: BuildOutlinedIcon, bg: 'statCards.orange.bg', color: 'statCards.orange.icon' },
  inactive: {
    Icon: PauseCircleOutlineRoundedIcon,
    bg: 'userStatus.inactive.bg',
    color: 'userStatus.inactive.color',
  },
};

export default function AssetsOverviewCard({ total, byType, byStatus }: AssetsOverviewCardProps) {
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
      {/* Title + type select */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
          إدارة الأصول التقنية
        </Typography>

        <TextField
          select
          size="small"
          value="all"
          sx={{ minWidth: 110, '& .MuiInputBase-root': { height: 32, fontSize: '0.8rem' } }}
        >
          <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>
            جميع الأنواع
          </MenuItem>
        </TextField>
      </Box>

      {/* Main Content Layout (تكبير طفيف للعناصر والدائرة لتملأ الفراغ بجمالية) */}
      <Box
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, my: 'auto' }}
      >
        {/* عمود الحالات */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
          {byStatus.map((item) => {
            const { Icon, bg, color } = statusStyle[item.kind];
            return (
              <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1.25,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: bg,
                    color: color,
                  }}
                >
                  <Icon sx={{ fontSize: '1.1rem' }} />
                </Box>
                <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
                  {item.label}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
                >
                  {item.value}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* عمود الأنواع */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {byType.map((item) => (
            <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `statCards.${item.color}.icon` }}
              />
              <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
                {item.label}
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.85rem' }}
              >
                {item.value}
              </Typography>
              <Typography
                variant="caption"
                sx={{ minWidth: 35, textAlign: 'end', color: 'text.secondary', fontSize: '0.75rem' }}
              >
                ({item.percent}%)
              </Typography>
            </Box>
          ))}
        </Box>

        {/* تكبير الدائرة قليلاً لتصبح بحجم 145 لملء الفراغ السفلي بامتياز */}
        <DonutChart
          slices={byType.map((item) => ({ value: item.value, color: item.color }))}
          centerValue={total}
          centerLabel="جهاز"
          size={145}
        />
      </Box>
    </Paper>
  );
}
