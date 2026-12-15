// import type { ReactNode } from 'react';
// import { Box, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';

// interface InfoRowProps {
//   icon: ReactNode;
//   label: string;
//   children: ReactNode; // the value
//   danger?: boolean; // paints the tile red (example: an overdue date)
// }

// // A small tile: round icon badge on one side, the label (small) above the value (bold) on the other
// export default function InfoRow({ icon, label, children, danger = false }: InfoRowProps) {
//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: 1.25,
//         minWidth: 0,
//         px: 1.25,
//         py: 1,
//         borderRadius: 2,
//         border: '1px solid',
//         borderColor: danger ? 'error.main' : 'divider',
//         bgcolor: (t) => alpha(danger ? t.palette.error.main : t.palette.text.primary, danger ? 0.08 : 0.03),
//       }}
//     >
//       <Box
//         sx={{
//           width: 32,
//           height: 32,
//           flexShrink: 0,
//           display: 'grid',
//           placeItems: 'center',
//           borderRadius: 1.5,
//           color: danger ? 'error.main' : 'primary.main',
//           bgcolor: (t) => alpha(danger ? t.palette.error.main : t.palette.primary.main, 0.14),
//         }}
//       >
//         {icon}
//       </Box>

//       <Box sx={{ minWidth: 0 }}>
//         <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.3 }}>
//           {label}
//         </Typography>
//         <Box
//           sx={{
//             color: 'text.primary',
//             fontWeight: 'bold',
//             fontSize: 13.5,
//             lineHeight: 1.4,
//             overflow: 'hidden',
//             textOverflow: 'ellipsis',
//             whiteSpace: 'nowrap',
//           }}
//         >
//           {children}
//         </Box>
//       </Box>
//     </Box>
//   );
// }
// import type { ReactNode } from 'react';
// import { Box, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';

// type Tone = 'primary' | 'info' | 'success' | 'warning' | 'secondary' | 'error';

// interface InfoRowProps {
//   icon: ReactNode;
//   label: string;
//   children: ReactNode; // the value
//   tone?: Tone; // the color of the tile
// }

// // A small colored tile: icon + label on top, the value (bold) under it
// export default function InfoRow({ icon, label, children, tone = 'primary' }: InfoRowProps) {
//   return (
//     <Box
//       sx={{
//         minWidth: 0,
//         px: 1.25,
//         py: 0.9,
//         borderRadius: 2,
//         border: '1px solid',
//         borderColor: (t) => alpha(t.palette[tone].main, 0.28),
//         bgcolor: (t) => alpha(t.palette[tone].main, 0.1),
//         transition: 'transform 0.2s ease, background-color 0.2s ease',
//         '&:hover': { transform: 'translateY(-2px)', bgcolor: (t) => alpha(t.palette[tone].main, 0.16) },
//       }}
//     >
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 0.5,
//           color: `${tone}.main`,
//           '& svg': { fontSize: 16 },
//         }}
//       >
//         {icon}
//         <Typography variant="caption" sx={{ fontWeight: 700 }}>
//           {label}
//         </Typography>
//       </Box>

//       <Box
//         sx={{
//           mt: 0.25,
//           color: 'text.primary',
//           fontWeight: 'bold',
//           fontSize: 13.5,
//           overflow: 'hidden',
//           textOverflow: 'ellipsis',
//           whiteSpace: 'nowrap',
//         }}
//       >
//         {children}
//       </Box>
//     </Box>
//   );
// }
import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

type Tone = 'primary' | 'info' | 'success' | 'warning' | 'secondary' | 'error';

interface InfoRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode; // the value
  tone?: Tone; // the color of the tile
}

// A small colored tile: icon + label on top, the value (bold) under it
export default function InfoRow({ icon, label, children, tone = 'primary' }: InfoRowProps) {
  return (
    <Box
      sx={{
        minWidth: 0,
        px: 1.25,
        py: 0.9,
        borderRadius: 2,
        border: '1px solid',
        borderColor: (t) => alpha(t.palette[tone].main, 0.28),
        bgcolor: (t) => alpha(t.palette[tone].main, 0.1),
        transition: 'transform 0.2s ease, background-color 0.2s ease',
        '&:hover': { transform: 'translateY(-2px)', bgcolor: (t) => alpha(t.palette[tone].main, 0.16) },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          color: `${tone}.main`,
          '& svg': { fontSize: 16 },
        }}
      >
        {icon}
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          {label}
        </Typography>
      </Box>

      <Box
        sx={{
          mt: 0.25,
          color: 'text.primary',
          fontWeight: 'bold',
          fontSize: 13.5,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
