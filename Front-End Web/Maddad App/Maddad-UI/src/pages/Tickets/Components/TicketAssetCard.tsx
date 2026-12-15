// import { useState } from 'react';
// import type { ReactNode } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
// import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
// import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketAssetCardProps {
//   ticket: TicketDetailsDto;
// }

// // One line: icon + label (start) and the value (end)
// function Line({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
//   return (
//     <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 0.9 }}>
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 0.75,
//           color: 'text.secondary',
//           '& svg': { fontSize: 18 },
//         }}
//       >
//         {icon}
//         <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//           {label}
//         </Typography>
//       </Box>
//       <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', minWidth: 0 }} noWrap>
//         {children}
//       </Typography>
//     </Box>
//   );
// }

// // The linked device: a big picture (asset.imageUrl) on a soft colored stage, then its details.
// // If there is no image, or it fails to load, an icon is shown instead.
// export default function TicketAssetCard({ ticket }: TicketAssetCardProps) {
//   const asset = ticket.asset;
//   const imageUrl = null;

//   // remember the url that failed, so a new url gets a new chance
//   const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
//   const showImage = !!imageUrl && brokenUrl !== imageUrl;

//   if (!asset) {
//     return (
//       <Paper
//         variant="outlined"
//         sx={{
//           borderRadius: 3,
//           p: 2,
//           height: '100%',
//           display: 'grid',
//           placeItems: 'center',
//           textAlign: 'center',
//           color: 'text.secondary',
//         }}
//       >
//         <Box>
//           <DevicesOutlinedIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
//           <Typography variant="body2">لا يوجد جهاز مرتبط بهذه التذكرة</Typography>
//         </Box>
//       </Paper>
//     );
//   }

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }}
//     >
//       {/* The picture */}
//       <Box
//         sx={{
//           position: 'relative',
//           flex: '1 1 0',
//           minHeight: { xs: 200, lg: 110 },
//           borderRadius: 2.5,
//           overflow: 'hidden',
//           display: 'grid',
//           placeItems: 'center',
//           background: (t) =>
//             `radial-gradient(circle at 50% 35%, ${alpha(t.palette.primary.main, 0.26)}, ${alpha(
//               t.palette.secondary.main,
//               0.08,
//             )} 72%)`,
//           '&:hover img': { transform: 'scale(1.06) translateY(-2px)' },
//         }}
//       >
//         {showImage ? (
//           <Box
//             component="img"
//             src={imageUrl}
//             alt={asset.model ?? 'device'}
//             onError={() => setBrokenUrl(imageUrl)}
//             sx={{
//               position: 'absolute',
//               inset: 14,
//               width: 'calc(100% - 28px)',
//               height: 'calc(100% - 28px)',
//               objectFit: 'contain',
//               transition: 'transform 0.35s ease',
//               filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.35))',
//             }}
//           />
//         ) : (
//           <DevicesOutlinedIcon sx={{ fontSize: 64, color: 'text.disabled' }} />
//         )}

//         {asset.assetTag && (
//           <Chip
//             label={asset.assetTag}
//             size="small"
//             sx={{
//               position: 'absolute',
//               top: 10,
//               insetInlineStart: 10,
//               fontWeight: 'bold',
//               fontFamily: 'monospace',
//               bgcolor: (t) => alpha(t.palette.background.paper, 0.75),
//               backdropFilter: 'blur(6px)',
//             }}
//           />
//         )}
//       </Box>

//       {/* The name */}
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
//         <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
//           {asset.model}
//         </Typography>
//         <Chip
//           icon={<DevicesOutlinedIcon />}
//           label={asset.typeName}
//           size="small"
//           color="primary"
//           variant="outlined"
//           sx={{ fontWeight: 'bold' }}
//         />
//       </Box>

//       {/* The details */}
//       <Box sx={{ mt: 0.5, '& > *:not(:first-of-type)': { borderTop: '1px dashed', borderColor: 'divider' } }}>
//         <Line icon={<QrCode2RoundedIcon />} label="الرقم التسلسلي">
//           {asset.serialNumber}
//         </Line>
//         <Line icon={<PlaceOutlinedIcon />} label="الموقع">
//           {asset.location}
//         </Line>
//       </Box>
//     </Paper>
//   );
// // }
// import { useState } from 'react';
// import type { ReactNode } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
// import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
// import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketAssetCardProps {
//   ticket: TicketDetailsDto;
// }

// // One line: icon + label (start) and the value (end)
// function Line({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
//   return (
//     <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, py: 0.75 }}>
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 0.5,
//           color: 'text.secondary',
//           '& svg': { fontSize: 16 },
//         }}
//       >
//         {icon}
//         <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//           {label}
//         </Typography>
//       </Box>
//       <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', minWidth: 0 }} noWrap>
//         {children}
//       </Typography>
//     </Box>
//   );
// }

// // The linked device, compact: a small picture (asset.imageUrl) on a soft stage, then its details.
// // If there is no image, or it fails to load, an icon is shown instead.
// export default function TicketAssetCard({ ticket }: TicketAssetCardProps) {
//   const asset = ticket.asset;
//   // const imageUrl = asset?.imageUrl ?? null;
//   const imageUrl = null;

//   // remember the url that failed, so a new url gets a new chance
//   const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
//   const showImage = !!imageUrl && brokenUrl !== imageUrl;

//   if (!asset) {
//     return (
//       <Paper
//         variant="outlined"
//         sx={{
//           borderRadius: 3,
//           p: 2,
//           height: '100%',
//           display: 'grid',
//           placeItems: 'center',
//           textAlign: 'center',
//           color: 'text.secondary',
//         }}
//       >
//         <Box>
//           <DevicesOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
//           <Typography variant="body2">لا يوجد جهاز مرتبط بهذه التذكرة</Typography>
//         </Box>
//       </Paper>
//     );
//   }

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 3,
//         p: 1.75,
//         height: '100%',
//         minHeight: 0,
//         display: 'flex',
//         flexDirection: 'column',
//         overflowY: 'auto',
//       }}
//     >
//       {/* The picture (small) */}
//       <Box
//         sx={{
//           position: 'relative',
//           flex: '0 1 96px',
//           minHeight: 64,
//           borderRadius: 2.5,
//           overflow: 'hidden',
//           display: 'grid',
//           placeItems: 'center',
//           background: (t) =>
//             `radial-gradient(circle at 50% 40%, ${alpha(t.palette.primary.main, 0.26)}, ${alpha(
//               t.palette.secondary.main,
//               0.08,
//             )} 75%)`,
//           '&:hover img': { transform: 'scale(1.08)' },
//         }}
//       >
//         {showImage ? (
//           <Box
//             component="img"
//             src={imageUrl}
//             alt={asset.model ?? 'device'}
//             onError={() => setBrokenUrl(imageUrl)}
//             sx={{
//               position: 'absolute',
//               inset: 8,
//               width: 'calc(100% - 16px)',
//               height: 'calc(100% - 16px)',
//               objectFit: 'contain',
//               transition: 'transform 0.35s ease',
//               filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.35))',
//             }}
//           />
//         ) : (
//           <DevicesOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
//         )}

//         {asset.assetTag && (
//           <Chip
//             label={asset.assetTag}
//             size="small"
//             sx={{
//               position: 'absolute',
//               top: 6,
//               insetInlineStart: 6,
//               height: 20,
//               fontSize: 11,
//               fontWeight: 'bold',
//               fontFamily: 'monospace',
//               bgcolor: (t) => alpha(t.palette.background.paper, 0.75),
//             }}
//           />
//         )}
//       </Box>

//       {/* The name */}
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.25, flexWrap: 'wrap' }}>
//         <Typography sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
//           {asset.model}
//         </Typography>
//         <Chip
//           label={asset.typeName}
//           size="small"
//           color="primary"
//           variant="outlined"
//           sx={{ height: 20, fontSize: 11, fontWeight: 'bold' }}
//         />
//       </Box>

//       {/* The details */}
//       <Box sx={{ mt: 0.5, '& > *:not(:first-of-type)': { borderTop: '1px dashed', borderColor: 'divider' } }}>
//         <Line icon={<QrCode2RoundedIcon />} label="الرقم التسلسلي">
//           {asset.serialNumber}
//         </Line>
//         <Line icon={<PlaceOutlinedIcon />} label="الموقع">
//           {asset.location}
//         </Line>
//       </Box>
//     </Paper>
//   );
// }

// import { useState } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
// import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
// import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
// import type { TicketDetailsDto } from '../Types/TicketDtos';
// import InfoRow from './InfoRow';

// interface TicketAssetCardProps {
//   ticket: TicketDetailsDto;
// }

// The linked device, compact and horizontal:
//   [small picture]  model
//                    type + tag
//   [serial number]  [location]
// // If there is no image (asset.imageUrl), or it fails to load, an icon is shown instead.
// export default function TicketAssetCard({ ticket }: TicketAssetCardProps) {
//   const asset = ticket.asset;
//   const imageUrl = null;
//   // const imageUrl = asset?.imageUrl ?? null;

//   // remember the url that failed, so a new url gets a new chance
//   const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
//   const showImage = !!imageUrl && brokenUrl !== imageUrl;

//   if (!asset) {
//     return (
//       <Paper
//         variant="outlined"
//         sx={{
//           borderRadius: 3,
//           p: 2,
//           height: '100%',
//           display: 'grid',
//           placeItems: 'center',
//           textAlign: 'center',
//           color: 'text.secondary',
//         }}
//       >
//         <Box>
//           <DevicesOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
//           <Typography variant="body2">لا يوجد جهاز مرتبط بهذه التذكرة</Typography>
//         </Box>
//       </Paper>
//     );
//   }

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 3,
//         p: 2,
//         height: '100%',
//         minHeight: 0,
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         gap: 1.5,
//         overflowY: 'auto',
//       }}
//     >
//       {/* Picture + name */}
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//         <Box
//           sx={{
//             position: 'relative',
//             width: 88,
//             height: 88,
//             flexShrink: 0,
//             borderRadius: 2.5,
//             overflow: 'hidden',
//             display: 'grid',
//             placeItems: 'center',
//             background: (t) =>
//               `radial-gradient(circle at 50% 40%, ${alpha(t.palette.primary.main, 0.28)}, ${alpha(
//                 t.palette.secondary.main,
//                 0.1,
//               )} 75%)`,
//             '&:hover img': { transform: 'scale(1.1)' },
//           }}
//         >
//           {showImage ? (
//             <Box
//               component="img"
//               src={imageUrl}
//               alt={asset.model ?? 'device'}
//               onError={() => setBrokenUrl(imageUrl)}
//               sx={{
//                 position: 'absolute',
//                 inset: 8,
//                 width: 'calc(100% - 16px)',
//                 height: 'calc(100% - 16px)',
//                 objectFit: 'contain',
//                 transition: 'transform 0.35s ease',
//                 filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.35))',
//               }}
//             />
//           ) : (
//             <DevicesOutlinedIcon sx={{ fontSize: 36, color: 'text.disabled' }} />
//           )}
//         </Box>

//         <Box sx={{ minWidth: 0 }}>
//           <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: 17, lineHeight: 1.25 }} noWrap>
//             {asset.model}
//           </Typography>
//           <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mt: 0.75 }}>
//             <Chip
//               label={asset.typeName}
//               size="small"
//               color="primary"
//               variant="outlined"
//               sx={{ height: 22, fontSize: 11.5, fontWeight: 'bold' }}
//             />
//             {asset.assetTag && (
//               <Chip
//                 label={asset.assetTag}
//                 size="small"
//                 sx={{ height: 22, fontSize: 11.5, fontWeight: 'bold', fontFamily: 'monospace' }}
//               />
//             )}
//           </Box>
//         </Box>
//       </Box>

//       {/* Serial + location */}
//       <Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
//         <InfoRow tone="primary" icon={<QrCode2RoundedIcon />} label="الرقم التسلسلي">
//           {asset.serialNumber}
//         </InfoRow>
//         <InfoRow tone="primary" icon={<PlaceOutlinedIcon />} label="الموقع">
//           {asset.location}
//         </InfoRow>
//       </Box>
//     </Paper>
//   );
// }
import { useState } from 'react';
import { Box, Chip, Paper, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import type { TicketDetailsDto } from '../Types/TicketDtos';
import InfoRow from './InfoRow';
// import { cardTint } from './ticketUi';
import { cardTint } from '../Types/ticketUi';

interface TicketAssetCardProps {
  ticket: TicketDetailsDto;
}

// The linked device, compact and horizontal:
//   [small picture]  model
//                    type + tag
//   [serial number]  [location]
// If there is no image (asset.imageUrl), or it fails to load, an icon is shown instead.
export default function TicketAssetCard({ ticket }: TicketAssetCardProps) {
  const asset = ticket.asset;
  const imageUrl = null;

  // remember the url that failed, so a new url gets a new chance
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
  const showImage = !!imageUrl && brokenUrl !== imageUrl;

  if (!asset) {
    return (
      <Paper
        variant="outlined"
        sx={{
          borderRadius: 3,
          p: 2,
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          color: 'text.secondary',
        }}
      >
        <Box>
          <DevicesOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
          <Typography variant="body2">لا يوجد جهاز مرتبط بهذه التذكرة</Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        ...cardTint('primary'),
        borderRadius: 3,
        p: 2,
        height: '100%',
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 1.5,
        overflowY: 'auto',
      }}
    >
      {/* Picture + name */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            position: 'relative',
            width: 88,
            height: 88,
            flexShrink: 0,
            borderRadius: 2.5,
            overflow: 'hidden',
            display: 'grid',
            placeItems: 'center',
            background: (t) =>
              `radial-gradient(circle at 50% 40%, ${alpha(t.palette.primary.main, 0.28)}, ${alpha(
                t.palette.secondary.main,
                0.1,
              )} 75%)`,
            '&:hover img': { transform: 'scale(1.1)' },
          }}
        >
          {showImage ? (
            <Box
              component="img"
              src={imageUrl}
              alt={asset.model ?? 'device'}
              onError={() => setBrokenUrl(imageUrl)}
              sx={{
                position: 'absolute',
                inset: 8,
                width: 'calc(100% - 16px)',
                height: 'calc(100% - 16px)',
                objectFit: 'contain',
                transition: 'transform 0.35s ease',
                filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.35))',
              }}
            />
          ) : (
            <DevicesOutlinedIcon sx={{ fontSize: 36, color: 'text.disabled' }} />
          )}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: 17, lineHeight: 1.25 }} noWrap>
            {asset.model}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mt: 0.75 }}>
            <Chip
              label={asset.typeName}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ height: 22, fontSize: 11.5, fontWeight: 'bold' }}
            />
            {asset.assetTag && (
              <Chip
                label={asset.assetTag}
                size="small"
                sx={{ height: 22, fontSize: 11.5, fontWeight: 'bold', fontFamily: 'monospace' }}
              />
            )}
          </Box>
        </Box>
      </Box>

      {/* Serial + location */}
      <Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <InfoRow tone="primary" icon={<QrCode2RoundedIcon />} label="الرقم التسلسلي">
          {asset.serialNumber}
        </InfoRow>
        <InfoRow tone="primary" icon={<PlaceOutlinedIcon />} label="الموقع">
          {asset.location}
        </InfoRow>
      </Box>
    </Paper>
  );
}
