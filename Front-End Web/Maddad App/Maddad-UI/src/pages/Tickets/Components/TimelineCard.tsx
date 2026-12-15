// import type { ReactNode } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';

// export interface TimelineItem {
//   id: number;
//   title: string;
//   subtitle?: string;
//   time: string; // already formatted text
//   highlight?: boolean; // true = the current / latest item (green dot + a chip)
//   highlightLabel?: string; // example: حاليًا
// }

// interface TimelineCardProps {
//   title: string;
//   icon: ReactNode;
//   items: TimelineItem[];
//   emptyText: string; // shown when there are no items
// }

// // A card with a vertical timeline. Fills the height it is given and scrolls inside itself.
// // Used for the assignments and for the status history.
// export default function TimelineCard({ title, icon, items, emptyText }: TimelineCardProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 3,
//         p: 2,
//         display: 'flex',
//         flexDirection: 'column',
//         minHeight: 0,
//         height: '100%',
//       }}
//     >
//       {/* Title + icon badge + counter */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, color: 'text.primary', flexShrink: 0 }}
//       >
//         <Box
//           sx={{
//             width: 30,
//             height: 30,
//             display: 'grid',
//             placeItems: 'center',
//             borderRadius: 1.5,
//             color: 'userActions.edit.color',
//             bgcolor: (t) => alpha(t.palette.primary.main, 0.14),
//           }}
//         >
//           {icon}
//         </Box>
//         <Typography sx={{ fontWeight: 'bold' }}>{title}</Typography>
//         <Chip
//           label={items.length}
//           size="small"
//           sx={{ marginInlineStart: 'auto', fontWeight: 'bold', height: 22, minWidth: 28 }}
//         />
//       </Box>

//       {/* The scrolling area */}
//       <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pe: 0.5 }}>
//         {items.length === 0 && (
//           <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//             {emptyText}
//           </Typography>
//         )}

//         {items.map((item, index) => {
//           const isLast = index === items.length - 1;

//           return (
//             <Box key={item.id} sx={{ display: 'flex', gap: 1.5 }}>
//               {/* The dot and the line under it */}
//               <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Box
//                   sx={{
//                     width: 14,
//                     height: 14,
//                     mt: 1.75,
//                     flexShrink: 0,
//                     borderRadius: '50%',
//                     border: '3px solid',
//                     borderColor: item.highlight ? 'userStatus.active.bg' : 'divider',
//                     bgcolor: item.highlight ? 'userStatus.active.color' : 'text.disabled',
//                   }}
//                 />
//                 {!isLast && <Box sx={{ width: 2, flex: 1, minHeight: 12, bgcolor: 'divider' }} />}
//               </Box>

//               {/* The entry */}
//               <Box
//                 sx={{
//                   flex: 1,
//                   minWidth: 0,
//                   mb: isLast ? 0 : 1.25,
//                   px: 1.5,
//                   py: 1,
//                   borderRadius: 2,
//                   border: '1px solid',
//                   borderColor: 'divider',
//                   bgcolor: item.highlight ? 'userStatus.active.bg' : 'transparent',
//                 }}
//               >
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//                   <Typography sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: 14 }}>
//                     {item.title}
//                   </Typography>
//                   {item.highlight && (
//                     <Chip
//                       label={item.highlightLabel}
//                       size="small"
//                       sx={{
//                         fontWeight: 'bold',
//                         height: 20,
//                         bgcolor: 'userStatus.active.bg',
//                         color: 'userStatus.active.color',
//                       }}
//                     />
//                   )}
//                 </Box>

//                 {item.subtitle && (
//                   <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
//                     {item.subtitle}
//                   </Typography>
//                 )}

//                 <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
//                   {item.time}
//                 </Typography>
//               </Box>
//             </Box>
//           );
//         })}
//       </Box>
//     </Paper>
//   );
// // }
// import type { ReactNode } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha, useTheme } from '@mui/material/styles';
// // import { pulse } from './ticketUi';
// import { pulse } from '../Types/ticketUi';

// export interface TimelineItem {
//   id: number;
//   title: string;
//   subtitle?: string;
//   time: string; // already formatted text
//   highlight?: boolean; // true = the current / latest item (green glowing dot + a chip)
//   highlightLabel?: string; // example: حاليًا
// }

// interface TimelineCardProps {
//   title: string;
//   icon: ReactNode;
//   items: TimelineItem[];
//   emptyText: string; // shown when there are no items
// }

// // A card with a light vertical timeline. It fills the height it is given and scrolls inside itself.
// // Used for the assignments and for the status history.
// export default function TimelineCard({ title, icon, items, emptyText }: TimelineCardProps) {
//   const theme = useTheme();
//   const live = theme.palette.success.main;

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', minHeight: 0, height: '100%' }}
//     >
//       {/* Title + icon + counter */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.primary', flexShrink: 0 }}
//       >
//         <Box
//           sx={{
//             width: 30,
//             height: 30,
//             display: 'grid',
//             placeItems: 'center',
//             borderRadius: 1.5,
//             color: 'secondary.main',
//             bgcolor: (t) => alpha(t.palette.secondary.main, 0.16),
//           }}
//         >
//           {icon}
//         </Box>
//         <Typography sx={{ fontWeight: 'bold' }}>{title}</Typography>
//         <Chip
//           label={items.length}
//           size="small"
//           sx={{ marginInlineStart: 'auto', fontWeight: 'bold', height: 22, minWidth: 28 }}
//         />
//       </Box>

//       {/* The scrolling area */}
//       <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
//         {items.length === 0 && (
//           <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//             {emptyText}
//           </Typography>
//         )}

//         {items.map((item, index) => {
//           const isLast = index === items.length - 1;

//           return (
//             <Box
//               key={item.id}
//               sx={{
//                 display: 'flex',
//                 gap: 1.25,
//                 px: 1,
//                 borderRadius: 2,
//                 bgcolor: item.highlight ? alpha(live, 0.1) : 'transparent',
//                 transition: 'background-color 0.2s ease',
//                 '&:hover': { bgcolor: item.highlight ? alpha(live, 0.14) : 'action.hover' },
//               }}
//             >
//               {/* The dot and the line */}
//               <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Box
//                   sx={{
//                     width: 12,
//                     height: 12,
//                     mt: 1.4,
//                     flexShrink: 0,
//                     borderRadius: '50%',
//                     bgcolor: item.highlight ? live : 'text.disabled',
//                     ...(item.highlight ? pulse(live) : {}),
//                   }}
//                 />
//                 {!isLast && <Box sx={{ width: 2, flex: 1, mt: 0.5, borderRadius: 1, bgcolor: 'divider' }} />}
//               </Box>

//               {/* The text */}
//               <Box sx={{ flex: 1, minWidth: 0, py: 0.9 }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//                   <Typography sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: 13.5 }}>
//                     {item.title}
//                   </Typography>
//                   {item.highlight && (
//                     <Chip
//                       label={item.highlightLabel}
//                       size="small"
//                       sx={{
//                         height: 20,
//                         fontWeight: 'bold',
//                         color: 'success.main',
//                         bgcolor: alpha(live, 0.18),
//                       }}
//                     />
//                   )}
//                 </Box>

//                 {/* subtitle • time on one line, to save height */}
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1, color: 'text.secondary' }}>
//                   {item.subtitle && <Typography variant="caption">{item.subtitle}</Typography>}
//                   {item.subtitle && <Typography variant="caption">•</Typography>}
//                   <Typography variant="caption">{item.time}</Typography>
//                 </Box>
//               </Box>
//             </Box>
//           );
//         })}
//       </Box>
//     </Paper>
//   );
// // }
// import type { ReactNode } from 'react';
// import { Box, Chip, Paper, Typography } from '@mui/material';
// import { alpha, useTheme } from '@mui/material/styles';
// import { pulse } from '../Types/ticketUi';

// export interface TimelineItem {
//   id: number;
//   title: string;
//   subtitle?: string;
//   time: string; // already formatted text
//   highlight?: boolean; // true = the current / latest item (green glowing dot + a chip)
//   highlightLabel?: string; // example: حاليًا
// }

// interface TimelineCardProps {
//   title: string;
//   icon: ReactNode;
//   items: TimelineItem[];
//   emptyText: string; // shown when there are no items
// }

// // A card with a light vertical timeline. It fills the height it is given and scrolls inside itself.
// // Used for the assignments and for the status history.
// export default function TimelineCard({ title, icon, items, emptyText }: TimelineCardProps) {
//   const theme = useTheme();
//   const live = theme.palette.success.main;

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', minHeight: 0, height: '100%' }}
//     >
//       {/* Title + icon + counter */}
//       <Box
//         sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.primary', flexShrink: 0 }}
//       >
//         <Box
//           sx={{
//             width: 30,
//             height: 30,
//             display: 'grid',
//             placeItems: 'center',
//             borderRadius: 1.5,
//             color: 'secondary.main',
//             bgcolor: (t) => alpha(t.palette.secondary.main, 0.16),
//           }}
//         >
//           {icon}
//         </Box>
//         <Typography sx={{ fontWeight: 'bold' }}>{title}</Typography>
//         <Chip
//           label={items.length}
//           size="small"
//           sx={{ marginInlineStart: 'auto', fontWeight: 'bold', height: 22, minWidth: 28 }}
//         />
//       </Box>

//       {/* The scrolling area */}
//       <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
//         {items.length === 0 && (
//           <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//             {emptyText}
//           </Typography>
//         )}

//         {items.map((item, index) => {
//           const isLast = index === items.length - 1;

//           return (
//             <Box
//               key={item.id}
//               sx={{
//                 display: 'flex',
//                 gap: 1.25,
//                 px: 1,
//                 borderRadius: 2,
//                 bgcolor: item.highlight ? alpha(live, 0.1) : 'transparent',
//                 transition: 'background-color 0.2s ease',
//                 '&:hover': { bgcolor: item.highlight ? alpha(live, 0.14) : 'action.hover' },
//               }}
//             >
//               {/* The dot and the line */}
//               <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Box
//                   sx={{
//                     width: 12,
//                     height: 12,
//                     mt: 1.4,
//                     flexShrink: 0,
//                     borderRadius: '50%',
//                     bgcolor: item.highlight ? live : 'text.disabled',
//                     ...(item.highlight ? pulse(live) : {}),
//                   }}
//                 />
//                 {!isLast && <Box sx={{ width: 2, flex: 1, mt: 0.5, borderRadius: 1, bgcolor: 'divider' }} />}
//               </Box>

//               {/* The text */}
//               <Box sx={{ flex: 1, minWidth: 0, py: 0.9 }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//                   <Typography sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: 13.5 }}>
//                     {item.title}
//                   </Typography>
//                   {item.highlight && (
//                     <Chip
//                       label={item.highlightLabel}
//                       size="small"
//                       sx={{
//                         height: 20,
//                         fontWeight: 'bold',
//                         color: 'success.main',
//                         bgcolor: alpha(live, 0.18),
//                       }}
//                     />
//                   )}
//                 </Box>

//                 {/* subtitle • time on one line, to save height */}
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1, color: 'text.secondary' }}>
//                   {item.subtitle && <Typography variant="caption">{item.subtitle}</Typography>}
//                   {item.subtitle && <Typography variant="caption">•</Typography>}
//                   <Typography variant="caption">{item.time}</Typography>
//                 </Box>
//               </Box>
//             </Box>
//           );
//         })}
//       </Box>
//     </Paper>
//   );
// }
import type { ReactNode } from 'react';
import { Box, Chip, Paper, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
// import { cardTint, pulse } from './ticketUi';
// import type { CardTone } from './ticketUi';
import { pulse, cardTint } from '../Types/ticketUi';
import type { CardTone } from '../Types/ticketUi';

export interface TimelineItem {
  id: number;
  title: string;
  subtitle?: string;
  time: string; // already formatted text
  highlight?: boolean; // true = the current / latest item (green glowing dot + a chip)
  highlightLabel?: string; // example: حاليًا
}

interface TimelineCardProps {
  title: string;
  icon: ReactNode;
  items: TimelineItem[];
  emptyText: string; // shown when there are no items
  tone?: CardTone; // the color of the card (icon badge + soft tint)
}

// A card with a light vertical timeline. It fills the height it is given and scrolls inside itself.
// Used for the assignments and for the status history.
export default function TimelineCard({
  title,
  icon,
  items,
  emptyText,
  tone = 'secondary',
}: TimelineCardProps) {
  const theme = useTheme();
  const live = theme.palette.success.main;

  return (
    <Paper
      variant="outlined"
      sx={{
        ...cardTint(tone),
        borderRadius: 3,
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        height: '100%',
      }}
    >
      {/* Title + icon + counter */}
      <Box
        sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.primary', flexShrink: 0 }}
      >
        <Box
          sx={{
            width: 30,
            height: 30,
            display: 'grid',
            placeItems: 'center',
            borderRadius: 1.5,
            color: `${tone}.main`,
            bgcolor: (t) => alpha(t.palette[tone].main, 0.16),
          }}
        >
          {icon}
        </Box>
        <Typography sx={{ fontWeight: 'bold' }}>{title}</Typography>
        <Chip
          label={items.length}
          size="small"
          sx={{ marginInlineStart: 'auto', fontWeight: 'bold', height: 22, minWidth: 28 }}
        />
      </Box>

      {/* The scrolling area */}
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        {items.length === 0 && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {emptyText}
          </Typography>
        )}

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                gap: 1.25,
                px: 1,
                borderRadius: 2,
                bgcolor: item.highlight ? alpha(live, 0.1) : 'transparent',
                transition: 'background-color 0.2s ease',
                '&:hover': { bgcolor: item.highlight ? alpha(live, 0.14) : 'action.hover' },
              }}
            >
              {/* The dot and the line */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    mt: 1.4,
                    flexShrink: 0,
                    borderRadius: '50%',
                    bgcolor: item.highlight ? live : 'text.disabled',
                    ...(item.highlight ? pulse(live) : {}),
                  }}
                />
                {!isLast && <Box sx={{ width: 2, flex: 1, mt: 0.5, borderRadius: 1, bgcolor: 'divider' }} />}
              </Box>

              {/* The text */}
              <Box sx={{ flex: 1, minWidth: 0, py: 0.9 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Typography sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: 13.5 }}>
                    {item.title}
                  </Typography>
                  {item.highlight && (
                    <Chip
                      label={item.highlightLabel}
                      size="small"
                      sx={{
                        height: 20,
                        fontWeight: 'bold',
                        color: 'success.main',
                        bgcolor: alpha(live, 0.18),
                      }}
                    />
                  )}
                </Box>

                {/* subtitle • time on one line, to save height */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1, color: 'text.secondary' }}>
                  {item.subtitle && <Typography variant="caption">{item.subtitle}</Typography>}
                  {item.subtitle && <Typography variant="caption">•</Typography>}
                  <Typography variant="caption">{item.time}</Typography>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}
