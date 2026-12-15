// // ══════════════════════════════════════════════════════════
// //  AssetDetailsView Component
// //  UI فقط - كل الألوان من الـ theme (تتغير تلقائياً بين دارك ولايت)
// // ══════════════════════════════════════════════════════════
// import { Box, Typography, Chip, Grid, Avatar, Breadcrumbs, Link, useTheme } from '@mui/material';

// import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
// import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
// import type { AssetDto } from '../Types/assetDtos';
// import { AssetHistorySummary, AssetHistoryTimeline } from './AssetHistoryTimeline';
// import type { AssetHistoryItem } from './AssetHistoryTimeline';

// // نعيد تصدير النوع عشان باقي الملفات اللي كانت تستورده من هنا ما تتكسر
// export type { AssetHistoryItem };

// interface AssetDetailsViewProps {
//   asset: AssetDto | null;
//   history?: AssetHistoryItem[];
//   imageUrl?: string; // رابط صورة الأصل (اختياري)
//   assignedSince?: string; // تاريخ بداية العهدة الحالية (اختياري)
//   isRetireDisabled?: boolean;
//   retireDisabledReason?: string;
//   onEdit?: () => void;
//   onTransfer?: () => void;
//   onReturn?: () => void;
//   onRetire?: () => void;
// }

// // مربع صغير يعرض عنوان وقيمة (مثل الرقم التسلسلي)
// function SpecTile({ label, value }: { label: string; value?: string }) {
//   const theme = useTheme();
//   const colors = theme.vars ? theme.vars.palette : theme.palette;

//   return (
//     <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: colors.tableHeader.bg }}>
//       <Typography variant="caption" color="text.secondary">
//         {label}
//       </Typography>
//       <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//         {value || '-'}
//       </Typography>
//     </Box>
//   );
// }

// export default function AssetDetailsView({
//   asset,
//   history = [],

//   isRetireDisabled = true,
//   retireDisabledReason = 'لا يمكن تقاعد الأصل قبل إنهاء العهدة.',
// }: AssetDetailsViewProps) {
//   const theme = useTheme();
//   const colors = theme.vars ? theme.vars.palette : theme.palette;
//   const currentAssignment = history.find((h) => h.returnedAt === null);

//   if (!asset) {
//     return (
//       <Box sx={{ p: 3, textAlign: 'center' }}>
//         <Typography>جاري تحميل بيانات الأصل...</Typography>
//       </Box>
//     );
//   }

//   // لون الحالة (من الـ theme): غيّر الأسماء حسب قيم الـ status عندك
//   let statusColors = colors.assetStatus.available;
//   if (String(asset.status) === 'InUse') {
//     statusColors = colors.assetStatus.inUse;
//   } else if (String(asset.status) === 'Maintenance') {
//     statusColors = colors.assetStatus.maintenance;
//   } else if (String(asset.status) === 'Retired') {
//     statusColors = colors.assetStatus.retired;
//   }

//   return (
//     <Box dir="rtl" sx={{ p: 3, pb: 8, maxWidth: '1200px', mx: 'auto' }}>
//       {/* 1. المسار + الأزرار */}
//       <Box
//         sx={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           flexWrap: 'wrap',
//           gap: 2,
//           mb: 3,
//         }}
//       >
//         <Breadcrumbs separator="›" sx={{ fontSize: '0.85rem' }}>
//           <Link underline="hover" color="text.secondary" href="#">
//             الرئيسية
//           </Link>
//           <Link underline="hover" color="text.secondary" href="#">
//             إدارة الأصول
//           </Link>
//           <Typography variant="body2" color="text.primary">
//             {asset.assetTag}
//           </Typography>
//         </Breadcrumbs>
//       </Box>

//       {/* 2. البطاقة الرئيسية: الصورة + بيانات الجهاز */}
//       <Box
//         sx={{
//           p: 3,
//           mb: 3,
//           borderRadius: 3,
//           backgroundColor: 'background.paper',
//           border: '1px solid',
//           borderColor: 'divider',
//           // خط ملوّن على الجانب بلون حالة الأصل
//           borderInlineStart: '5px solid',
//           borderInlineStartColor: statusColors.color,
//         }}
//       >
//         <Grid container spacing={3}>
//           {/* مكان الصورة: إذا فيه imageUrl بتظهر الصورة، وإلا يظهر المربع الفارغ */}
//           <Grid size={{ xs: 12, md: 4 }}>
//             <Box
//               sx={{
//                 height: '100%',
//                 minHeight: 240,
//                 borderRadius: 2,
//                 overflow: 'hidden',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 backgroundColor: colors.tableHeader.bg,
//                 border: '2px dashed',
//                 borderColor: 'divider',
//                 p: 2,
//               }}
//             >
//               {asset.imageUri ? (
//                 <Box
//                   component="img"
//                   src={`https://localhost:7274${asset.imageUri}`}
//                   alt={asset.assetTypeName}
//                   sx={{
//                     width: '100%',
//                     maxHeight: 200, // أقصى ارتفاع لكي لا تصبح عملاقة وتفسد الشكل
//                     objectFit: 'contain', // يحافظ على أبعاد الصورة الأصلية بدون قص أو تشويه
//                     filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.3))', // لمسة جمالية خفيفة على الأجهزة الشفافة
//                   }}
//                 />
//               ) : (
//                 <>
//                   <AddPhotoAlternateOutlinedIcon sx={{ fontSize: 44, mb: 1 }} />
//                   <Typography variant="body2">صورة الأصل</Typography>
//                   <Typography variant="caption" color="text.secondary">
//                     لا توجد صورة بعد
//                   </Typography>
//                 </>
//               )}
//             </Box>
//           </Grid>

//           {/* بيانات الجهاز */}
//           <Grid size={{ xs: 12, md: 8 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
//               <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
//                 {asset.assetTag || 'بدون وسم'}
//               </Typography>
//               <Chip
//                 label={String(asset.status)}
//                 size="small"
//                 sx={{
//                   backgroundColor: statusColors.bg,
//                   color: statusColors.color,
//                   fontWeight: 'bold',
//                 }}
//               />
//             </Box>
//             <Typography variant="body1" color="text.secondary" sx={{ mb: 0.5 }}>
//               {asset.model}
//             </Typography>
//             {isRetireDisabled && (
//               <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
//                 {retireDisabledReason}
//               </Typography>
//             )}

//             <Grid container spacing={1.5} sx={{ mt: 2 }}>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile label="الرقم التسلسلي" value={asset.serialNumber} />
//               </Grid>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile label="الفئة" value={asset.assetTypeName} />
//               </Grid>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile label="الطراز" value={asset.model} />
//               </Grid>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile label="تاريخ الشراء" value={asset.purchaseDate} />
//               </Grid>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile
//                   label="انتهاء الكفالة"
//                   value={asset.warrantyExpirationDate || 'لا يوجد'}
//                 />
//               </Grid>
//               <Grid size={{ xs: 6, sm: 4 }}>
//                 <SpecTile label="الحالة" value={String(asset.status)} />
//               </Grid>
//             </Grid>
//           </Grid>
//         </Grid>
//       </Box>

//       {/* 3. المسند إليه حالياً + ملخص السجل */}
//       <Grid container spacing={3} sx={{ mb: 3 }}>
//         {/* المسند إليه حالياً */}
//         <Grid size={{ xs: 12, md: 4 }}>
//           <Box
//             sx={{
//               height: '100%',
//               p: 3,
//               borderRadius: 3,
//               backgroundColor: 'background.paper',
//               border: '1px solid',
//               borderColor: 'divider',
//             }}
//           >
//             <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
//               المسند إليه حالياً
//             </Typography>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               <Avatar
//                 sx={{
//                   backgroundColor: currentAssignment
//                     ? colors.assetStatus.inUse.bg
//                     : colors.tableHeader.bg,
//                   color: currentAssignment ? colors.assetStatus.inUse.color : 'text.secondary',
//                 }}
//               >
//                 <PersonOutlineIcon />
//               </Avatar>
//               <Box>
//                 <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                   {/* إذا في عهدة نشطة، نعرض اسم الموظف، وإلا نعرض "غير مسند" */}
//                   {currentAssignment ? currentAssignment.userName : 'غير مسند'}
//                 </Typography>
//                 <Typography variant="caption" color="text.secondary">
//                   {/* إذا في عهدة نشطة، نعرض التاريخ من السجل، وإلا نعرض '-' */}
//                   {currentAssignment
//                     ? `منذ ${new Date(currentAssignment.assignedAt).toLocaleDateString('ar-EG')}`
//                     : '-'}
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Grid>

//         {/* ملخص سريع للسجل */}
//         <Grid size={{ xs: 12, md: 8 }}>
//           <AssetHistorySummary history={history} />
//         </Grid>
//       </Grid>

//       {/* 4. سجل الإسناد: خط زمني أفقي */}
//       <AssetHistoryTimeline history={history} />
//     </Box>
//   );
// }
// ══════════════════════════════════════════════════════════
//  AssetDetailsView Component
//  UI فقط - كل الألوان من الـ theme (تتغير تلقائياً بين دارك ولايت)
//  التقسيم: عمود الجهاز (يمين) | الملخص + سجل الإسناد (يسار)
// ══════════════════════════════════════════════════════════

// import { Box, Typography, Chip, Grid, Avatar, Breadcrumbs, Link, useTheme } from '@mui/material';

// import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
// import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
// import type { AssetDto } from '../Types/assetDtos';
// import { AssetHistorySummary, AssetHistoryTimeline } from './AssetHistoryTimeline';
// import type { AssetHistoryItem } from './AssetHistoryTimeline';

// // نعيد تصدير النوع عشان باقي الملفات اللي كانت تستورده من هنا ما تتكسر
// export type { AssetHistoryItem };

// interface AssetDetailsViewProps {
//   asset: AssetDto | null;
//   history?: AssetHistoryItem[];
//   imageUrl?: string; // رابط صورة الأصل (اختياري)
//   assignedSince?: string; // تاريخ بداية العهدة الحالية (اختياري)
//   isRetireDisabled?: boolean;
//   retireDisabledReason?: string;
//   onEdit?: () => void;
//   onTransfer?: () => void;
//   onReturn?: () => void;
//   onRetire?: () => void;
// }

// // سطر في قائمة المواصفات: العنوان على جنب والقيمة قدامه
// function SpecRow({ label, value, isLast }: { label: string; value?: string; isLast?: boolean }) {
//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         gap: 2,
//         py: 1,
//         borderBottom: isLast ? 'none' : '1px solid',
//         borderColor: 'divider',
//       }}
//     >
//       <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
//         {label}
//       </Typography>
//       <Typography variant="body2" noWrap sx={{ fontWeight: 'bold' }}>
//         {value || '-'}
//       </Typography>
//     </Box>
//   );
// }

// export default function AssetDetailsView({
//   asset,
//   history = [],

//   isRetireDisabled = true,
//   retireDisabledReason = 'لا يمكن تقاعد الأصل قبل إنهاء العهدة.',
// }: AssetDetailsViewProps) {
//   const theme = useTheme();
//   const colors = theme.vars ? theme.vars.palette : theme.palette;
//   const currentAssignment = history.find((h) => h.returnedAt === null);

//   if (!asset) {
//     return (
//       <Box sx={{ p: 3, textAlign: 'center' }}>
//         <Typography>جاري تحميل بيانات الأصل...</Typography>
//       </Box>
//     );
//   }

//   // لون الحالة (من الـ theme): غيّر الأسماء حسب قيم الـ status عندك
//   let statusColors = colors.assetStatus.available;
//   if (String(asset.status) === 'InUse') {
//     statusColors = colors.assetStatus.inUse;
//   } else if (String(asset.status) === 'Maintenance') {
//     statusColors = colors.assetStatus.maintenance;
//   } else if (String(asset.status) === 'Retired') {
//     statusColors = colors.assetStatus.retired;
//   }

//   // مواصفات الجهاز (قائمة طولية)
//   const specs = [
//     { label: 'الرقم التسلسلي', value: asset.serialNumber },
//     { label: 'الفئة', value: asset.assetTypeName },
//     { label: 'الطراز', value: asset.model },
//     { label: 'تاريخ الشراء', value: asset.purchaseDate },
//     { label: 'انتهاء الكفالة', value: asset.warrantyExpirationDate || 'لا يوجد' },
//     { label: 'الحالة', value: String(asset.status) },
//   ];

//   return (
//     <Box dir="rtl" sx={{ p: 3, pb: 4, maxWidth: '1200px', mx: 'auto' }}>
//       {/* 1. المسار */}
//       <Breadcrumbs separator="›" sx={{ fontSize: '0.85rem', mb: 2 }}>
//         <Link underline="hover" color="text.secondary" href="#">
//           الرئيسية
//         </Link>
//         <Link underline="hover" color="text.secondary" href="#">
//           إدارة الأصول
//         </Link>
//         <Typography variant="body2" color="text.primary">
//           {asset.assetTag}
//         </Typography>
//       </Breadcrumbs>

//       <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
//         {/* ───────── العمود الأول: بطاقة الجهاز + المسند إليه ───────── */}
//         <Grid size={{ xs: 12, md: 4 }}>
//           <Box
//             sx={{
//               p: 2.5,
//               borderRadius: 3,
//               backgroundColor: 'background.paper',
//               border: '1px solid',
//               borderColor: 'divider',
//               // خط ملوّن على الجانب بلون حالة الأصل
//               borderInlineStart: '5px solid',
//               borderInlineStartColor: statusColors.color,
//             }}
//           >
//             {/* الصورة: إذا فيه imageUri بتظهر، وإلا يظهر المربع الفارغ */}
//             <Box
//               sx={{
//                 height: 150,
//                 mb: 2,
//                 borderRadius: 2,
//                 overflow: 'hidden',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 backgroundColor: colors.tableHeader.bg,
//                 border: '2px dashed',
//                 borderColor: 'divider',
//                 p: 1.5,
//               }}
//             >
//               {asset.imageUri ? (
//                 <Box
//                   component="img"
//                   src={`https://localhost:7274${asset.imageUri}`}
//                   alt={asset.assetTypeName}
//                   sx={{
//                     width: '100%',
//                     maxHeight: 120,
//                     objectFit: 'contain', // يحافظ على أبعاد الصورة بدون قص
//                     filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.3))',
//                   }}
//                 />
//               ) : (
//                 <>
//                   <AddPhotoAlternateOutlinedIcon sx={{ fontSize: 36, mb: 0.5 }} />
//                   <Typography variant="body2">صورة الأصل</Typography>
//                   <Typography variant="caption" color="text.secondary">
//                     لا توجد صورة بعد
//                   </Typography>
//                 </>
//               )}
//             </Box>

//             {/* الوسم + الحالة + الطراز */}
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
//               <Typography variant="h5" noWrap sx={{ fontWeight: 'bold', minWidth: 0 }}>
//                 {asset.assetTag || 'بدون وسم'}
//               </Typography>
//               <Chip
//                 label={String(asset.status)}
//                 size="small"
//                 sx={{ backgroundColor: statusColors.bg, color: statusColors.color, fontWeight: 'bold' }}
//               />
//             </Box>
//             <Typography variant="body2" color="text.secondary">
//               {asset.model}
//             </Typography>
//             {isRetireDisabled && (
//               <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
//                 {retireDisabledReason}
//               </Typography>
//             )}

//             {/* المواصفات */}
//             <Box sx={{ mt: 1.5 }}>
//               {specs.map((s, i) => (
//                 <SpecRow key={s.label} label={s.label} value={s.value} isLast={i === specs.length - 1} />
//               ))}
//             </Box>

//             {/* المسند إليه حالياً */}
//             <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
//               <Typography variant="caption" color="text.secondary">
//                 المسند إليه حالياً
//               </Typography>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
//                 <Avatar
//                   sx={{
//                     backgroundColor: currentAssignment ? colors.assetStatus.inUse.bg : colors.tableHeader.bg,
//                     color: currentAssignment ? colors.assetStatus.inUse.color : 'text.secondary',
//                   }}
//                 >
//                   <PersonOutlineIcon />
//                 </Avatar>
//                 <Box sx={{ minWidth: 0 }}>
//                   <Typography variant="subtitle1" noWrap sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
//                     {/* إذا في عهدة نشطة، نعرض اسم الموظف، وإلا نعرض "غير مسند" */}
//                     {currentAssignment ? currentAssignment.userName : 'غير مسند'}
//                   </Typography>
//                   <Typography variant="caption" color="text.secondary">
//                     {currentAssignment
//                       ? `منذ ${new Date(currentAssignment.assignedAt).toLocaleDateString('ar-EG')}`
//                       : '-'}
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           </Box>
//         </Grid>

//         {/* ───────── العمود الثاني: الملخص + سجل الإسناد ───────── */}
//         <Grid size={{ xs: 12, md: 8 }}>
//           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//             <AssetHistorySummary history={history} />
//             <AssetHistoryTimeline history={history} />
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }
// ══════════════════════════════════════════════════════════
//  AssetDetailsView Component
//  UI فقط - كل الألوان من الـ theme (تتغير تلقائياً بين دارك ولايت)
//  التقسيم: شريط علوي (هوية الجهاز + المسند إليه)
//           ثم السجل (عمود عريض) | المواصفات (عمود جانبي)
// ══════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════
//  AssetDetailsView Component
//  UI فقط - كل الألوان من الـ theme (تتغير تلقائياً بين دارك ولايت)
//  التقسيم: بطاقة وحدة للجهاز (هوية + المسند إليه + المواصفات)
//           وتحتها سجل الإسناد بعرض الصفحة
// ══════════════════════════════════════════════════════════
import { Box, Typography, Chip, Avatar, Breadcrumbs, Link, useTheme } from '@mui/material';

import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import type { AssetDto } from '../Types/assetDtos';
import { AssetHistoryTimeline } from './AssetHistoryTimeline';
import type { AssetHistoryItem } from './AssetHistoryTimeline';

// نعيد تصدير النوع عشان باقي الملفات اللي كانت تستورده من هنا ما تتكسر
export type { AssetHistoryItem };

interface AssetDetailsViewProps {
  asset: AssetDto | null;
  history?: AssetHistoryItem[];
  imageUrl?: string; // رابط صورة الأصل (اختياري)
  assignedSince?: string; // تاريخ بداية العهدة الحالية (اختياري)
  isRetireDisabled?: boolean;
  retireDisabledReason?: string;
  onEdit?: () => void;
  onTransfer?: () => void;
  onReturn?: () => void;
  onRetire?: () => void;
}

// تنسيق التاريخ (بدل ما يظهر 2024-06-10T00:00:00)
const formatDate = (v?: string | null) =>
  v ? new Date(v).toLocaleDateString('ar-EG', { dateStyle: 'medium' }) : undefined;

// مربع صغير يعرض عنوان وقيمة (مثل الرقم التسلسلي)
function SpecTile({ label, value, color }: { label: string; value?: string; color?: string }) {
  const theme = useTheme();
  const colors = theme.vars ? theme.vars.palette : theme.palette;

  return (
    <Box
      sx={{ px: 1.5, py: 1, borderRadius: 2, backgroundColor: colors.tableHeader.bg, minWidth: 0 }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" noWrap sx={{ fontWeight: 'bold', color }}>
        {value || '-'}
      </Typography>
    </Box>
  );
}

export default function AssetDetailsView({
  asset,
  history = [],

  isRetireDisabled = true,
  retireDisabledReason = 'لا يمكن تقاعد الأصل قبل إنهاء العهدة.',
}: AssetDetailsViewProps) {
  const theme = useTheme();
  const colors = theme.vars ? theme.vars.palette : theme.palette;
  const currentAssignment = history.find((h) => h.returnedAt === null);

  if (!asset) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography>جاري تحميل بيانات الأصل...</Typography>
      </Box>
    );
  }

  // لون الحالة (من الـ theme): غيّر الأسماء حسب قيم الـ status عندك
  let statusColors = colors.assetStatus.available;
  if (String(asset.status) === 'InUse') {
    statusColors = colors.assetStatus.inUse;
  } else if (String(asset.status) === 'Maintenance') {
    statusColors = colors.assetStatus.maintenance;
  } else if (String(asset.status) === 'Retired') {
    statusColors = colors.assetStatus.retired;
  }

  // الكفالة: إذا انتهت نكتبها بالأحمر
  const warranty = asset.warrantyExpirationDate;
  const warrantyExpired = !!warranty && new Date(warranty) < new Date();

  // مواصفات الجهاز (الحالة موجودة بالأعلى فما نكررها)
  const specs = [
    { label: 'الرقم التسلسلي', value: asset.serialNumber },
    { label: 'الفئة', value: asset.assetTypeName },
    { label: 'الطراز', value: asset.model },
    { label: 'تاريخ الشراء', value: formatDate(asset.purchaseDate) },
    {
      label: 'انتهاء الكفالة',
      value: warranty ? `${formatDate(warranty)}${warrantyExpired ? ' (منتهية)' : ''}` : 'لا يوجد',
      color: warrantyExpired ? '#EF4444' : undefined,
    },
  ];

  return (
    <Box dir="rtl" sx={{ p: 3, pb: 4, maxWidth: '1200px', mx: 'auto' }}>
      {/* 1. المسار */}
      <Breadcrumbs separator="›" sx={{ fontSize: '0.85rem', mb: 2 }}>
        <Link underline="hover" color="text.secondary" href="#">
          الرئيسية
        </Link>
        <Link underline="hover" color="text.secondary" href="#">
          إدارة الأصول
        </Link>
        <Typography variant="body2" color="text.primary">
          {asset.assetTag}
        </Typography>
      </Breadcrumbs>

      {/* 2. بطاقة الجهاز: صف علوي (صورة + هوية + المسند إليه) وتحته شريط المواصفات */}
      <Box
        sx={{
          p: 2.5,
          mb: 2.5,
          borderRadius: 3,
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          // خط ملوّن على الجانب بلون حالة الأصل
          borderInlineStart: '5px solid',
          borderInlineStartColor: statusColors.color,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2.5 }}>
          {/* الصورة: إذا فيه imageUri بتظهر، وإلا أيقونة */}
          <Box
            sx={{
              width: 80,
              height: 80,
              flexShrink: 0,
              p: 0.75,
              borderRadius: 2,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.tableHeader.bg,
              border: '2px dashed',
              borderColor: 'divider',
            }}
          >
            {asset.imageUri ? (
              <Box
                component="img"
                src={`https://localhost:7274${asset.imageUri}`}
                alt={asset.assetTypeName}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain', // يحافظ على أبعاد الصورة بدون قص
                  filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.3))',
                }}
              />
            ) : (
              <AddPhotoAlternateOutlinedIcon sx={{ fontSize: 30, color: 'text.secondary' }} />
            )}
          </Box>

          {/* الوسم + الحالة + الطراز */}
          <Box sx={{ flexGrow: 1, minWidth: 200 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {asset.assetTag || 'بدون وسم'}
              </Typography>
              <Chip
                label={String(asset.status)}
                size="small"
                sx={{
                  backgroundColor: statusColors.bg,
                  color: statusColors.color,
                  fontWeight: 'bold',
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {asset.model}
            </Typography>
            {isRetireDisabled && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {retireDisabledReason}
              </Typography>
            )}
          </Box>

          {/* المسند إليه حالياً */}
          <Box
            sx={{
              minWidth: 230,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              p: 1.25,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: colors.tableHeader.bg,
            }}
          >
            <Avatar
              sx={{
                backgroundColor: currentAssignment
                  ? colors.assetStatus.inUse.bg
                  : 'background.paper',
                color: currentAssignment ? colors.assetStatus.inUse.color : 'text.secondary',
              }}
            >
              <PersonOutlineIcon />
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                المسند إليه حالياً
              </Typography>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
                {/* إذا في عهدة نشطة، نعرض اسم الموظف، وإلا نعرض "غير مسند" */}
                {currentAssignment ? currentAssignment.userName : 'غير مسند'}
              </Typography>
              {currentAssignment && (
                <Typography variant="caption" color="text.secondary">
                  منذ {formatDate(currentAssignment.assignedAt)}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>

        {/* شريط المواصفات */}
        <Box
          sx={{
            mt: 2,
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'grid',
            gap: 1.5,
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' },
          }}
        >
          {specs.map((s) => (
            <SpecTile key={s.label} label={s.label} value={s.value} color={s.color} />
          ))}
        </Box>
      </Box>

      {/* 3. سجل الإسناد بعرض الصفحة */}
      <AssetHistoryTimeline history={history} />
    </Box>
  );
}
