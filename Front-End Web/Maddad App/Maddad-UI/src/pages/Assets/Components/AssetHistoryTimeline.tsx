// // ══════════════════════════════════════════════════════════
// //  AssetHistoryTimeline
// //  سجل الإسناد: ملخص سريع + خط زمني أفقي
// // ══════════════════════════════════════════════════════════
// import { useRef } from 'react';
// import { Box, Typography, Chip, Avatar, IconButton, useTheme } from '@mui/material';
// import { keyframes } from '@mui/material/styles';

// import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
// import HistoryIcon from '@mui/icons-material/History';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// export interface AssetHistoryItem {
//   userName: string;
//   assignedAt: string;
//   returnedAt: string | null; // null = العهدة نشطة
// }

// // ───────────────────────── الألوان ─────────────────────────
// // الأخضر = عهدة قائمة (نشطة) ، الأحمر = عهدة منتهية. غيّر الأكواد متل ما بدك.
// // الخلفية بتتولد تلقائياً من نفس اللون بشفافية، فتشتغل مع الدارك واللايت.
// const makeTone = (color: string) => ({ color, bg: `${color}22` });
// const ACTIVE_TONE = makeTone('#22C55E'); // أخضر
// const ENDED_TONE = makeTone('#EF4444'); // أحمر

// function useColors() {
//   const theme = useTheme();
//   return theme.vars ? theme.vars.palette : theme.palette;
// }

// // ───────────────────────── الحركة ─────────────────────────
// const fadeUp = keyframes`from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; }`;
// const growBar = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;
// const pulse = keyframes`
//   0%   { box-shadow: 0 0 0 0 var(--pulse-color); }
//   70%  { box-shadow: 0 0 0 9px transparent; }
//   100% { box-shadow: 0 0 0 0 transparent; }
// `;
// const noMotion = {
//   '@media (prefers-reduced-motion: reduce)': { animation: 'none', transition: 'none' },
// };

// // ───────────────────────── دوال مساعدة ─────────────────────────

// // عدد الأيام بين تاريخين (إذا ما في تاريخ نهاية نحسب لليوم)
// const daysBetween = (from: string, to: string | null) =>
//   Math.max(
//     0,
//     Math.floor(
//       ((to ? new Date(to).getTime() : Date.now()) - new Date(from).getTime()) / 86_400_000,
//     ),
//   );

// // 1 مفرد، 2 مثنى، 3-10 جمع، أكثر من هيك مفرد منصوب
// const plural = (n: number, [one, two, few, many]: string[]) =>
//   n === 1 ? one : n === 2 ? two : `${n.toLocaleString('ar-EG')} ${n <= 10 ? few : many}`;

// function formatDays(days: number) {
//   if (days < 1) return 'أقل من يوم';
//   if (days < 30) return plural(days, ['يوم', 'يومان', 'أيام', 'يوماً']);
//   const months = Math.floor(days / 30);
//   if (months < 12) return plural(months, ['شهر', 'شهران', 'أشهر', 'شهراً']);
//   return plural(Math.floor(months / 12), ['سنة', 'سنتان', 'سنوات', 'سنة']);
// }

// const formatDate = (v: string) => new Date(v).toLocaleDateString('ar-EG', { dateStyle: 'medium' });
// const formatFull = (v: string) =>
//   new Date(v).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });

// // ───────────────────────── الملخص ─────────────────────────

// function SummaryTile({ label, value, tint }: { label: string; value: string; tint: string }) {
//   return (
//     <Box
//       sx={{
//         flex: 1,
//         minWidth: 120,
//         p: 2,
//         borderRadius: 2.5,
//         border: '1px solid',
//         borderColor: 'divider',
//         borderInlineStart: `4px solid ${tint}`,
//         backgroundColor: 'background.paper',
//       }}
//     >
//       <Typography variant="caption" color="text.secondary">
//         {label}
//       </Typography>
//       <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
//         {value}
//       </Typography>
//     </Box>
//   );
// }

// // عدد العهد + إجمالي المدة + أطول عهدة
// export function AssetHistorySummary({ history }: { history: AssetHistoryItem[] }) {
//   const colors = useColors();
//   const allDays = history.map((h) => daysBetween(h.assignedAt, h.returnedAt));
//   const hasData = history.length > 0;

//   return (
//     <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', height: '100%' }}>
//       <SummaryTile
//         label="عدد العهد"
//         value={history.length.toLocaleString('ar-EG')}
//         tint={colors.primary.main}
//       />
//       <SummaryTile
//         label="إجمالي مدة الاستخدام"
//         value={hasData ? formatDays(allDays.reduce((a, b) => a + b, 0)) : '-'}
//         tint={colors.primary.main}
//       />
//       <SummaryTile
//         label="أطول عهدة"
//         value={hasData ? formatDays(Math.max(...allDays)) : '-'}
//         tint={colors.primary.main}
//       />
//     </Box>
//   );
// }

// // ───────────────────────── بطاقة العهدة ─────────────────────────

// // عنوان صغير + قيمة (مثل: من / ٥ ديسمبر)
// function Field({
//   label,
//   value,
//   color,
//   title,
// }: {
//   label: string;
//   value: string;
//   color?: string;
//   title?: string;
// }) {
//   return (
//     <Box title={title}>
//       <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
//         {label}
//       </Typography>
//       <Typography variant="body2" sx={{ fontWeight: 600, color }}>
//         {value}
//       </Typography>
//     </Box>
//   );
// }

// function HistoryCard({
//   row,
//   index,
//   isLast,
//   maxDays,
// }: {
//   row: AssetHistoryItem;
//   index: number;
//   isLast: boolean;
//   maxDays: number;
// }) {
//   const colors = useColors();
//   const isActive = row.returnedAt == null;
//   const tone = isActive ? ACTIVE_TONE : ENDED_TONE;

//   const days = daysBetween(row.assignedAt, row.returnedAt);
//   const barPercent = maxDays > 0 ? Math.max(6, Math.round((days / maxDays) * 100)) : 6;
//   const delay = Math.min(index, 8) * 70; // تأخير بسيط لكل بطاقة

//   return (
//     <Box
//       sx={{
//         flex: '0 0 auto',
//         width: 264,
//         scrollSnapAlign: 'start',
//         animation: `${fadeUp} 420ms ease-out both`,
//         animationDelay: `${delay}ms`,
//         ...noMotion,
//       }}
//     >
//       {/* النقطة + الخط الواصل للعهدة اللي بعدها */}
//       <Box sx={{ position: 'relative', height: 20, mb: 1 }}>
//         {!isLast && (
//           <Box
//             sx={{
//               position: 'absolute',
//               top: 9,
//               insetInlineStart: 10,
//               insetInlineEnd: -16,
//               height: 2,
//               backgroundColor: tone.color,
//               opacity: 0.35,
//             }}
//           />
//         )}
//         <Box
//           sx={{
//             '--pulse-color': tone.color,
//             position: 'absolute',
//             top: 3,
//             insetInlineStart: 3,
//             width: 14,
//             height: 14,
//             borderRadius: '50%',
//             backgroundColor: isActive ? tone.color : 'background.paper',
//             border: `3px solid ${tone.color}`,
//             animation: isActive ? `${pulse} 2s ease-out infinite` : 'none',
//             ...noMotion,
//           }}
//         />
//       </Box>

//       {/* البطاقة */}
//       <Box
//         sx={{
//           p: 1.75,
//           borderRadius: 2.5,
//           border: '1px solid',
//           borderColor: isActive ? tone.color : 'divider',
//           borderTop: `4px solid ${tone.color}`,
//           backgroundColor: isActive ? tone.bg : 'background.paper',
//           transition: 'transform 180ms ease, box-shadow 180ms ease',
//           '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 6px 18px rgba(0,0,0,0.18)' },
//           ...noMotion,
//         }}
//       >
//         {/* الاسم + الحالة */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
//           <Avatar
//             sx={{
//               width: 32,
//               height: 32,
//               backgroundColor: tone.bg,
//               color: tone.color,
//               border: `1px solid ${tone.color}`,
//             }}
//           >
//             <PersonOutlineIcon fontSize="small" />
//           </Avatar>
//           <Typography noWrap sx={{ fontWeight: 'bold', flexGrow: 1, minWidth: 0 }}>
//             {row.userName}
//           </Typography>
//           <Chip
//             label={isActive ? 'نشطة' : 'منتهية'}
//             size="small"
//             sx={{
//               height: 22,
//               fontWeight: 'bold',
//               backgroundColor: isActive ? tone.color : 'transparent',
//               color: isActive ? 'background.paper' : 'text.secondary',
//               border: isActive ? 'none' : '1px solid',
//               borderColor: 'divider',
//             }}
//           />
//         </Box>

//         {/* من / إلى */}
//         <Box sx={{ display: 'flex', gap: 2, mb: 1.5 }}>
//           <Field label="من" value={formatDate(row.assignedAt)} title={formatFull(row.assignedAt)} />
//           <Field
//             label="إلى"
//             value={row.returnedAt ? formatDate(row.returnedAt) : 'حتى الآن'}
//             title={row.returnedAt ? formatFull(row.returnedAt) : undefined}
//             color={row.returnedAt ? undefined : tone.color}
//           />
//         </Box>

//         {/* المدة + شريط نسبي (أطول عهدة = شريط كامل) */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
//           <Typography variant="caption" color="text.secondary">
//             المدة
//           </Typography>
//           <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
//             {formatDays(days)}
//           </Typography>
//         </Box>
//         <Box
//           sx={{
//             height: 6,
//             borderRadius: 3,
//             backgroundColor: colors.tableHeader.bg,
//             overflow: 'hidden',
//           }}
//         >
//           <Box
//             sx={{
//               width: `${barPercent}%`,
//               height: '100%',
//               backgroundColor: tone.color,
//               transformOrigin: 'right',
//               animation: `${growBar} 700ms ease-out both`,
//               animationDelay: `${delay + 250}ms`,
//               ...noMotion,
//             }}
//           />
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// // ───────────────────────── الخط الزمني ─────────────────────────

// export function AssetHistoryTimeline({ history }: { history: AssetHistoryItem[] }) {
//   const colors = useColors();
//   const scrollerRef = useRef<HTMLDivElement>(null);

//   // الأحدث أولاً
//   const sorted = [...history].sort((a, b) => +new Date(b.assignedAt) - +new Date(a.assignedAt));
//   const maxDays = Math.max(0, ...sorted.map((h) => daysBetween(h.assignedAt, h.returnedAt)));

//   // سالب = يسار (للأقدم) ، موجب = يمين (للأحدث)
//   const scroll = (left: number) => scrollerRef.current?.scrollBy({ left, behavior: 'smooth' });

//   return (
//     <Box
//       sx={{
//         p: 3,
//         borderRadius: 3,
//         backgroundColor: 'background.paper',
//         border: '1px solid',
//         borderColor: 'divider',
//       }}
//     >
//       {/* العنوان + أزرار التمرير */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//           <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//             سجل الإسناد
//           </Typography>
//           {sorted.length > 0 && (
//             <Typography variant="caption" color="text.secondary">
//               الأحدث أولاً
//             </Typography>
//           )}
//         </Box>

//         {sorted.length > 3 && (
//           <Box sx={{ display: 'flex', gap: 0.5 }}>
//             <IconButton
//               size="small"
//               aria-label="الأحدث"
//               onClick={() => scroll(300)}
//               sx={{ border: '1px solid', borderColor: 'divider' }}
//             >
//               <ChevronRightIcon fontSize="small" />
//             </IconButton>
//             <IconButton
//               size="small"
//               aria-label="الأقدم"
//               onClick={() => scroll(-300)}
//               sx={{ border: '1px solid', borderColor: 'divider' }}
//             >
//               <ChevronLeftIcon fontSize="small" />
//             </IconButton>
//           </Box>
//         )}
//       </Box>

//       {sorted.length === 0 ? (
//         // حالة فارغة
//         <Box
//           sx={{
//             py: 4,
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             gap: 0.5,
//             borderRadius: 2,
//             border: '2px dashed',
//             borderColor: 'divider',
//             color: 'text.secondary',
//           }}
//         >
//           <HistoryIcon sx={{ fontSize: 36, opacity: 0.6 }} />
//           <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//             لا يوجد سجل إسناد بعد
//           </Typography>
//           <Typography variant="caption">ستظهر هنا العهد عند إسناد الأصل لأول موظف.</Typography>
//         </Box>
//       ) : (
//         <Box
//           ref={scrollerRef}
//           sx={{
//             display: 'flex',
//             gap: 2,
//             overflowX: 'auto',
//             pt: 0.5,
//             pb: 1.5,
//             px: 0.5,
//             scrollSnapType: 'x proximity',
//             scrollbarWidth: 'thin',
//             '&::-webkit-scrollbar': { height: 6 },
//             '&::-webkit-scrollbar-thumb': { borderRadius: 3, backgroundColor: 'divider' },
//           }}
//         >
//           {sorted.map((row, i) => (
//             <HistoryCard
//               key={`${row.userName}-${row.assignedAt}-${i}`}
//               row={row}
//               index={i}
//               isLast={i === sorted.length - 1}
//               maxDays={maxDays}
//             />
//           ))}
//         </Box>
//       )}

//       <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: colors.tableHeader.bg }}>
//         <Typography variant="caption" color="text.secondary">
//           السجل لا يُحذف: عند نقل الجهاز تُغلق العهدة القديمة وتُفتح الجديدة.
//         </Typography>
//       </Box>
//     </Box>
//   );
// }
// ══════════════════════════════════════════════════════════
//  AssetHistoryTimeline
//  سجل الإسناد: ملخص سريع + خط زمني عمودي (بيتمرر من جوّا)
// ══════════════════════════════════════════════════════════

// import { Box, Typography, Chip, Avatar, useTheme } from '@mui/material';
// import { keyframes } from '@mui/material/styles';

// import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
// import HistoryIcon from '@mui/icons-material/History';

// export interface AssetHistoryItem {
//   userName: string;
//   assignedAt: string;
//   returnedAt: string | null; // null = العهدة نشطة
// }

// // ───────────────────────── الألوان ─────────────────────────
// // الأخضر = عهدة قائمة (نشطة) ، الأحمر = عهدة منتهية. غيّر الأكواد متل ما بدك.
// // الخلفية بتتولد تلقائياً من نفس اللون بشفافية، فتشتغل مع الدارك واللايت.
// const makeTone = (color: string) => ({ color, bg: `${color}22` });
// const ACTIVE_TONE = makeTone('#22C55E'); // أخضر
// const ENDED_TONE = makeTone('#EF4444'); // أحمر

// function useColors() {
//   const theme = useTheme();
//   return theme.vars ? theme.vars.palette : theme.palette;
// }

// // ───────────────────────── الحركة ─────────────────────────
// const fadeUp = keyframes`from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; }`;
// const growBar = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;
// const pulse = keyframes`
//   0%   { box-shadow: 0 0 0 0 var(--pulse-color); }
//   70%  { box-shadow: 0 0 0 9px transparent; }
//   100% { box-shadow: 0 0 0 0 transparent; }
// `;
// const noMotion = {
//   '@media (prefers-reduced-motion: reduce)': { animation: 'none', transition: 'none' },
// };

// // ───────────────────────── دوال مساعدة ─────────────────────────

// // عدد الأيام بين تاريخين (إذا ما في تاريخ نهاية نحسب لليوم)
// const daysBetween = (from: string, to: string | null) =>
//   Math.max(
//     0,
//     Math.floor(
//       ((to ? new Date(to).getTime() : Date.now()) - new Date(from).getTime()) / 86_400_000,
//     ),
//   );

// // 1 مفرد، 2 مثنى، 3-10 جمع، أكثر من هيك مفرد منصوب
// const plural = (n: number, [one, two, few, many]: string[]) =>
//   n === 1 ? one : n === 2 ? two : `${n.toLocaleString('ar-EG')} ${n <= 10 ? few : many}`;

// function formatDays(days: number) {
//   if (days < 1) return 'أقل من يوم';
//   if (days < 30) return plural(days, ['يوم', 'يومان', 'أيام', 'يوماً']);
//   const months = Math.floor(days / 30);
//   if (months < 12) return plural(months, ['شهر', 'شهران', 'أشهر', 'شهراً']);
//   return plural(Math.floor(months / 12), ['سنة', 'سنتان', 'سنوات', 'سنة']);
// }

// const formatDate = (v: string) => new Date(v).toLocaleDateString('ar-EG', { dateStyle: 'medium' });
// const formatFull = (v: string) =>
//   new Date(v).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });

// // ───────────────────────── الملخص ─────────────────────────

// function SummaryTile({ label, value, tint }: { label: string; value: string; tint: string }) {
//   return (
//     <Box
//       sx={{
//         flex: 1,
//         minWidth: 120,
//         p: 1.5,
//         borderRadius: 2.5,
//         border: '1px solid',
//         borderColor: 'divider',
//         borderInlineStart: `4px solid ${tint}`,
//         backgroundColor: 'background.paper',
//       }}
//     >
//       <Typography variant="caption" color="text.secondary">
//         {label}
//       </Typography>
//       <Typography variant="subtitle1" sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
//         {value}
//       </Typography>
//     </Box>
//   );
// }

// // عدد العهد + إجمالي المدة + أطول عهدة
// export function AssetHistorySummary({ history }: { history: AssetHistoryItem[] }) {
//   const colors = useColors();
//   const allDays = history.map((h) => daysBetween(h.assignedAt, h.returnedAt));
//   const hasData = history.length > 0;

//   return (
//     <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//       <SummaryTile
//         label="عدد العهد"
//         value={history.length.toLocaleString('ar-EG')}
//         tint={colors.primary.main}
//       />
//       <SummaryTile
//         label="إجمالي مدة الاستخدام"
//         value={hasData ? formatDays(allDays.reduce((a, b) => a + b, 0)) : '-'}
//         tint={colors.primary.main}
//       />
//       <SummaryTile
//         label="أطول عهدة"
//         value={hasData ? formatDays(Math.max(...allDays)) : '-'}
//         tint={colors.primary.main}
//       />
//     </Box>
//   );
// }

// // ───────────────────────── عنصر السجل ─────────────────────────

// // عنوان صغير + قيمة (مثل: من / ٥ ديسمبر)
// function Field({
//   label,
//   value,
//   color,
//   title,
// }: {
//   label: string;
//   value: string;
//   color?: string;
//   title?: string;
// }) {
//   return (
//     <Box title={title}>
//       <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
//         {label}
//       </Typography>
//       <Typography variant="body2" sx={{ fontWeight: 600, color }}>
//         {value}
//       </Typography>
//     </Box>
//   );
// }

// function HistoryItem({
//   row,
//   index,
//   isLast,
//   maxDays,
// }: {
//   row: AssetHistoryItem;
//   index: number;
//   isLast: boolean;
//   maxDays: number;
// }) {
//   const colors = useColors();
//   const isActive = row.returnedAt == null;
//   const tone = isActive ? ACTIVE_TONE : ENDED_TONE;

//   const days = daysBetween(row.assignedAt, row.returnedAt);
//   const barPercent = maxDays > 0 ? Math.max(6, Math.round((days / maxDays) * 100)) : 6;
//   const delay = Math.min(index, 8) * 70; // تأخير بسيط لكل عنصر

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         gap: 2,
//         animation: `${fadeUp} 420ms ease-out both`,
//         animationDelay: `${delay}ms`,
//         ...noMotion,
//       }}
//     >
//       {/* العمود الجانبي: النقطة + الخط العمودي الواصل للعهدة اللي بعدها */}
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           width: 20,
//           flexShrink: 0,
//           pt: 2,
//         }}
//       >
//         <Box
//           sx={{
//             '--pulse-color': tone.color,
//             width: 14,
//             height: 14,
//             flexShrink: 0,
//             borderRadius: '50%',
//             backgroundColor: isActive ? tone.color : 'background.paper',
//             border: `3px solid ${tone.color}`,
//             animation: isActive ? `${pulse} 2s ease-out infinite` : 'none',
//             ...noMotion,
//           }}
//         />
//         {!isLast && (
//           <Box
//             sx={{ width: 2, flexGrow: 1, mt: 0.5, backgroundColor: tone.color, opacity: 0.35 }}
//           />
//         )}
//       </Box>

//       {/* البطاقة */}
//       <Box
//         sx={{
//           flexGrow: 1,
//           minWidth: 0,
//           mb: isLast ? 0 : 1.5,
//           p: 1.5,
//           borderRadius: 2.5,
//           border: '1px solid',
//           borderColor: isActive ? tone.color : 'divider',
//           borderInlineStart: `4px solid ${tone.color}`,
//           backgroundColor: isActive ? tone.bg : 'background.paper',
//           transition: 'transform 180ms ease, box-shadow 180ms ease',
//           '&:hover': { transform: 'translateX(-3px)', boxShadow: '0 4px 14px rgba(0,0,0,0.18)' },
//           ...noMotion,
//         }}
//       >
//         {/* الاسم + الحالة */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}>
//           <Avatar
//             sx={{
//               width: 30,
//               height: 30,
//               backgroundColor: tone.bg,
//               color: tone.color,
//               border: `1px solid ${tone.color}`,
//             }}
//           >
//             <PersonOutlineIcon fontSize="small" />
//           </Avatar>
//           <Typography noWrap sx={{ fontWeight: 'bold', flexGrow: 1, minWidth: 0 }}>
//             {row.userName}
//           </Typography>
//           <Chip
//             label={isActive ? 'نشطة' : 'منتهية'}
//             size="small"
//             sx={{
//               height: 22,
//               fontWeight: 'bold',
//               backgroundColor: isActive ? tone.color : 'transparent',
//               color: isActive ? 'background.paper' : 'text.secondary',
//               border: isActive ? 'none' : '1px solid',
//               borderColor: 'divider',
//             }}
//           />
//         </Box>

//         {/* من / إلى / المدة في سطر واحد */}
//         <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 0.5, mb: 1 }}>
//           <Field label="من" value={formatDate(row.assignedAt)} title={formatFull(row.assignedAt)} />
//           <Field
//             label="إلى"
//             value={row.returnedAt ? formatDate(row.returnedAt) : 'حتى الآن'}
//             title={row.returnedAt ? formatFull(row.returnedAt) : undefined}
//             color={row.returnedAt ? undefined : tone.color}
//           />
//           <Field label="المدة" value={formatDays(days)} />
//         </Box>

//         {/* شريط نسبي (أطول عهدة = شريط كامل) */}
//         <Box
//           sx={{
//             height: 5,
//             borderRadius: 3,
//             backgroundColor: colors.tableHeader.bg,
//             overflow: 'hidden',
//           }}
//         >
//           <Box
//             sx={{
//               width: `${barPercent}%`,
//               height: '100%',
//               backgroundColor: tone.color,
//               transformOrigin: 'right',
//               animation: `${growBar} 700ms ease-out both`,
//               animationDelay: `${delay + 250}ms`,
//               ...noMotion,
//             }}
//           />
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// // ───────────────────────── الخط الزمني ─────────────────────────

// export function AssetHistoryTimeline({ history }: { history: AssetHistoryItem[] }) {
//   const colors = useColors();

//   // الأحدث أولاً
//   const sorted = [...history].sort((a, b) => +new Date(b.assignedAt) - +new Date(a.assignedAt));
//   const maxDays = Math.max(0, ...sorted.map((h) => daysBetween(h.assignedAt, h.returnedAt)));

//   return (
//     <Box
//       sx={{
//         p: 2.5,
//         borderRadius: 3,
//         backgroundColor: 'background.paper',
//         border: '1px solid',
//         borderColor: 'divider',
//       }}
//     >
//       {/* العنوان */}
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
//         <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//           سجل الإسناد
//         </Typography>
//         {sorted.length > 0 && (
//           <Typography variant="caption" color="text.secondary">
//             الأحدث أولاً
//           </Typography>
//         )}
//       </Box>

//       {sorted.length === 0 ? (
//         // حالة فارغة
//         <Box
//           sx={{
//             py: 4,
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             gap: 0.5,
//             borderRadius: 2,
//             border: '2px dashed',
//             borderColor: 'divider',
//             color: 'text.secondary',
//           }}
//         >
//           <HistoryIcon sx={{ fontSize: 36, opacity: 0.6 }} />
//           <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//             لا يوجد سجل إسناد بعد
//           </Typography>
//           <Typography variant="caption">ستظهر هنا العهد عند إسناد الأصل لأول موظف.</Typography>
//         </Box>
//       ) : (
//         // السجل بيتمرر من جوّا عشان الصفحة ما تطوّل
//         <Box
//           sx={{
//             maxHeight: { xs: 420, md: 'calc(100vh - 380px)' },
//             minHeight: 240,
//             overflowY: 'auto',
//             pe: 0.5,
//             scrollbarWidth: 'thin',
//             '&::-webkit-scrollbar': { width: 6 },
//             '&::-webkit-scrollbar-thumb': { borderRadius: 3, backgroundColor: 'divider' },
//           }}
//         >
//           {sorted.map((row, i) => (
//             <HistoryItem
//               key={`${row.userName}-${row.assignedAt}-${i}`}
//               row={row}
//               index={i}
//               isLast={i === sorted.length - 1}
//               maxDays={maxDays}
//             />
//           ))}
//         </Box>
//       )}

//       <Box sx={{ mt: 2, p: 1.25, borderRadius: 2, backgroundColor: colors.tableHeader.bg }}>
//         <Typography variant="caption" color="text.secondary">
//           السجل لا يُحذف: عند نقل الجهاز تُغلق العهدة القديمة وتُفتح الجديدة.
//         </Typography>
//       </Box>
//     </Box>
//   );
// }
// ══════════════════════════════════════════════════════════
//  AssetHistoryTimeline
//  سجل الإسناد: ملخص سريع + خط زمني عمودي (بيتمرر من جوّا)
// ══════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════
//  AssetHistoryTimeline
//  سجل الإسناد: إحصائيات سريعة + خط زمني بصفوف مضغوطة (بيتمرر من جوّا)
// ══════════════════════════════════════════════════════════
import { Box, Typography, Chip, Avatar, useTheme } from '@mui/material';
import { keyframes } from '@mui/material/styles';

import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import HistoryIcon from '@mui/icons-material/History';

export interface AssetHistoryItem {
  userName: string;
  assignedAt: string;
  returnedAt: string | null; // null = العهدة نشطة
}

// ───────────────────────── الألوان ─────────────────────────
// الأخضر = عهدة قائمة (نشطة) ، الأحمر = عهدة منتهية. غيّر الأكواد متل ما بدك.
// الخلفية بتتولد تلقائياً من نفس اللون بشفافية، فتشتغل مع الدارك واللايت.
const makeTone = (color: string) => ({ color, bg: `${color}22` });
const ACTIVE_TONE = makeTone('#22C55E'); // أخضر
const ENDED_TONE = makeTone('#EF4444'); // أحمر

function useColors() {
  const theme = useTheme();
  return theme.vars ? theme.vars.palette : theme.palette;
}

// ───────────────────────── الحركة ─────────────────────────
const fadeUp = keyframes`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; }`;
const growBar = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;
const pulse = keyframes`
  0%   { box-shadow: 0 0 0 0 var(--pulse-color); }
  70%  { box-shadow: 0 0 0 8px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
`;
const noMotion = {
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', transition: 'none' },
};

// ───────────────────────── دوال مساعدة ─────────────────────────

// عدد الأيام بين تاريخين (إذا ما في تاريخ نهاية نحسب لليوم)
const daysBetween = (from: string, to: string | null) =>
  Math.max(
    0,
    Math.floor(
      ((to ? new Date(to).getTime() : Date.now()) - new Date(from).getTime()) / 86_400_000,
    ),
  );

// 1 مفرد، 2 مثنى، 3-10 جمع، أكثر من هيك مفرد منصوب
const plural = (n: number, [one, two, few, many]: string[]) =>
  n === 1 ? one : n === 2 ? two : `${n.toLocaleString('ar-EG')} ${n <= 10 ? few : many}`;

function formatDays(days: number) {
  if (days < 1) return 'أقل من يوم';
  if (days < 30) return plural(days, ['يوم', 'يومان', 'أيام', 'يوماً']);
  const months = Math.floor(days / 30);
  if (months < 12) return plural(months, ['شهر', 'شهران', 'أشهر', 'شهراً']);
  return plural(Math.floor(months / 12), ['سنة', 'سنتان', 'سنوات', 'سنة']);
}

const formatDate = (v: string) => new Date(v).toLocaleDateString('ar-EG', { dateStyle: 'medium' });
const formatFull = (v: string) =>
  new Date(v).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });

// ───────────────────────── الإحصائيات ─────────────────────────

function Stat({ label, value }: { label: string; value: string }) {
  const colors = useColors();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 0.75,
        px: 1.25,
        py: 0.5,
        borderRadius: 2,
        backgroundColor: colors.tableHeader.bg,
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
        {value}
      </Typography>
    </Box>
  );
}

// عدد العهد + إجمالي المدة + أطول عهدة (بسطر صغير)
export function AssetHistorySummary({ history }: { history: AssetHistoryItem[] }) {
  const allDays = history.map((h) => daysBetween(h.assignedAt, h.returnedAt));
  const hasData = history.length > 0;

  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Stat label="عدد العهد" value={history.length.toLocaleString('ar-EG')} />
      <Stat
        label="إجمالي المدة"
        value={hasData ? formatDays(allDays.reduce((a, b) => a + b, 0)) : '-'}
      />
      <Stat label="أطول عهدة" value={hasData ? formatDays(Math.max(...allDays)) : '-'} />
    </Box>
  );
}

// ───────────────────────── صف السجل ─────────────────────────

function HistoryItem({
  row,
  index,
  isLast,
  maxDays,
}: {
  row: AssetHistoryItem;
  index: number;
  isLast: boolean;
  maxDays: number;
}) {
  const colors = useColors();
  const isActive = row.returnedAt == null;
  const tone = isActive ? ACTIVE_TONE : ENDED_TONE;

  const days = daysBetween(row.assignedAt, row.returnedAt);
  const barPercent = maxDays > 0 ? Math.max(5, Math.round((days / maxDays) * 100)) : 5;
  const delay = Math.min(index, 8) * 60; // تأخير بسيط لكل صف

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        animation: `${fadeUp} 380ms ease-out both`,
        animationDelay: `${delay}ms`,
        ...noMotion,
      }}
    >
      {/* العمود الجانبي: النقطة + الخط العمودي الواصل للعهدة اللي بعدها */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: 18,
          flexShrink: 0,
          pt: 2.25,
        }}
      >
        <Box
          sx={{
            '--pulse-color': tone.color,
            width: 12,
            height: 12,
            flexShrink: 0,
            borderRadius: '50%',
            backgroundColor: isActive ? tone.color : 'background.paper',
            border: `3px solid ${tone.color}`,
            animation: isActive ? `${pulse} 2s ease-out infinite` : 'none',
            ...noMotion,
          }}
        />
        {!isLast && (
          <Box
            sx={{ width: 2, flexGrow: 1, mt: 0.5, backgroundColor: tone.color, opacity: 0.35 }}
          />
        )}
      </Box>

      {/* الصف */}
      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          mb: isLast ? 0 : 1,
          px: 1.5,
          py: 1,
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: isActive ? tone.color : 'divider',
          borderInlineStart: `4px solid ${tone.color}`,
          backgroundColor: isActive ? tone.bg : 'background.paper',
          transition: 'transform 180ms ease, box-shadow 180ms ease',
          '&:hover': { transform: 'translateX(-3px)', boxShadow: '0 4px 14px rgba(0,0,0,0.18)' },
          ...noMotion,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            columnGap: 2,
            rowGap: 0.5,
          }}
        >
          <Avatar
            sx={{
              width: 28,
              height: 28,
              backgroundColor: tone.bg,
              color: tone.color,
              border: `1px solid ${tone.color}`,
            }}
          >
            <PersonOutlineIcon fontSize="small" />
          </Avatar>

          <Typography noWrap sx={{ fontWeight: 'bold', flex: '1 1 140px', minWidth: 0 }}>
            {row.userName}
          </Typography>

          {/* من ... إلى ... (الوقت الكامل يظهر عند تمرير الماوس) */}
          <Typography
            variant="body2"
            sx={{ fontWeight: 600 }}
            title={`${formatFull(row.assignedAt)}${row.returnedAt ? `  -  ${formatFull(row.returnedAt)}` : ''}`}
          >
            {formatDate(row.assignedAt)}{' '}
            <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
              إلى
            </Box>{' '}
            <Box component="span" sx={{ color: row.returnedAt ? 'text.primary' : tone.color }}>
              {row.returnedAt ? formatDate(row.returnedAt) : 'حتى الآن'}
            </Box>
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ minWidth: 84 }}>
            {formatDays(days)}
          </Typography>

          <Chip
            label={isActive ? 'نشطة' : 'منتهية'}
            size="small"
            sx={{
              height: 22,
              fontWeight: 'bold',
              backgroundColor: isActive ? tone.color : 'transparent',
              color: isActive ? 'background.paper' : 'text.secondary',
              border: isActive ? 'none' : '1px solid',
              borderColor: 'divider',
            }}
          />
        </Box>

        {/* شريط نسبي (أطول عهدة = شريط كامل) */}
        <Box
          sx={{
            mt: 0.75,
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.tableHeader.bg,
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              width: `${barPercent}%`,
              height: '100%',
              backgroundColor: tone.color,
              transformOrigin: 'right',
              animation: `${growBar} 700ms ease-out both`,
              animationDelay: `${delay + 200}ms`,
              ...noMotion,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

// ───────────────────────── الخط الزمني ─────────────────────────

export function AssetHistoryTimeline({ history }: { history: AssetHistoryItem[] }) {
  // الأحدث أولاً
  const sorted = [...history].sort((a, b) => +new Date(b.assignedAt) - +new Date(a.assignedAt));
  const maxDays = Math.max(0, ...sorted.map((h) => daysBetween(h.assignedAt, h.returnedAt)));

  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 3,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* العنوان + الإحصائيات */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1.5,
          mb: 2,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              سجل الإسناد
            </Typography>
            {sorted.length > 0 && (
              <Typography variant="caption" color="text.secondary">
                الأحدث أولاً
              </Typography>
            )}
          </Box>
          <Typography variant="caption" color="text.secondary">
            السجل لا يُحذف: عند نقل الجهاز تُغلق العهدة القديمة وتُفتح الجديدة.
          </Typography>
        </Box>

        <AssetHistorySummary history={sorted} />
      </Box>

      {sorted.length === 0 ? (
        // حالة فارغة
        <Box
          sx={{
            py: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0.5,
            borderRadius: 2,
            border: '2px dashed',
            borderColor: 'divider',
            color: 'text.secondary',
          }}
        >
          <HistoryIcon sx={{ fontSize: 36, opacity: 0.6 }} />
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            لا يوجد سجل إسناد بعد
          </Typography>
          <Typography variant="caption">ستظهر هنا العهد عند إسناد الأصل لأول موظف.</Typography>
        </Box>
      ) : (
        // السجل بيتمرر من جوّا عشان الصفحة ما تطوّل
        <Box
          sx={{
            maxHeight: { xs: 420, md: 'calc(100vh - 470px)' },
            minHeight: 220,
            overflowY: 'auto',
            pe: 0.5,
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': { width: 6 },
            '&::-webkit-scrollbar-thumb': { borderRadius: 3, backgroundColor: 'divider' },
          }}
        >
          {sorted.map((row, i) => (
            <HistoryItem
              key={`${row.userName}-${row.assignedAt}-${i}`}
              row={row}
              index={i}
              isLast={i === sorted.length - 1}
              maxDays={maxDays}
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
