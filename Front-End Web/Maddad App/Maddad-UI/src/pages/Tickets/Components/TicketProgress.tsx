// import { Box, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
// import { ticketStatuses } from '../constants/constants';

// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // The steps of the ticket (Open ... Closed) as a slim segmented track.
// // A canceled ticket shows a message instead.
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 0.75,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;

//   return (
//     <Box sx={{ display: 'flex', gap: 0.75 }}>
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;

//         return (
//           <Box key={step.id} sx={{ flex: 1, minWidth: 0 }}>
//             {/* The segment */}
//             <Box
//               sx={{
//                 height: 6,
//                 borderRadius: 3,
//                 bgcolor: done || current ? 'primary.main' : 'divider',
//                 opacity: done ? 0.55 : 1,
//                 boxShadow: current ? (t) => `0 0 0 3px ${alpha(t.palette.primary.main, 0.28)}` : 'none',
//               }}
//             />

//             {/* The label */}
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.75, minWidth: 0 }}>
//               {done ? (
//                 <CheckCircleRoundedIcon sx={{ fontSize: 16, color: 'primary.main', flexShrink: 0 }} />
//               ) : (
//                 <Box
//                   sx={{
//                     width: 16,
//                     height: 16,
//                     flexShrink: 0,
//                     display: 'grid',
//                     placeItems: 'center',
//                     borderRadius: '50%',
//                     fontSize: 10,
//                     fontWeight: 'bold',
//                     border: '1px solid',
//                     borderColor: current ? 'primary.main' : 'text.disabled',
//                     bgcolor: current ? 'primary.main' : 'transparent',
//                     color: current ? 'primary.contrastText' : 'text.disabled',
//                   }}
//                 >
//                   {index + 1}
//                 </Box>
//               )}
//               <Typography
//                 variant="caption"
//                 noWrap
//                 sx={{
//                   fontWeight: current ? 800 : 500,
//                   color: current ? 'text.primary' : 'text.secondary',
//                 }}
//               >
//                 {step.label}
//               </Typography>
//             </Box>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// // }
// import { Box, Typography } from '@mui/material';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
// import { ticketStatuses } from '../constants/constants';
// // import { pulse } from './ticketUi';
// import { pulse } from '../Types/ticketUi';
// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // The steps of the ticket (Open ... Closed): round nodes joined by a line.
// // Done = filled with a check, current = glowing, next = outlined with its number.
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 0.75,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;
//   const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? 'primary.main';

//   return (
//     <Box sx={{ display: 'flex' }}>
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;
//         const reached = done || current;
//         const isLast = index === steps.length - 1;

//         return (
//           <Box
//             key={step.id}
//             sx={{
//               flex: 1,
//               minWidth: 0,
//               position: 'relative',
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               gap: 0.5,
//             }}
//           >
//             {/* The line from this node to the next one */}
//             {!isLast && (
//               <Box
//                 sx={{
//                   position: 'absolute',
//                   top: 11,
//                   insetInlineStart: '50%',
//                   insetInlineEnd: '-50%',
//                   height: 3,
//                   borderRadius: 2,
//                   bgcolor: done ? accent : 'divider',
//                   transition: 'background-color 0.4s ease',
//                 }}
//               />
//             )}

//             {/* The node */}
//             <Box
//               sx={{
//                 zIndex: 1,
//                 width: 24,
//                 height: 24,
//                 display: 'grid',
//                 placeItems: 'center',
//                 borderRadius: '50%',
//                 fontSize: 11,
//                 fontWeight: 'bold',
//                 border: '2px solid',
//                 borderColor: reached ? accent : 'divider',
//                 bgcolor: reached ? accent : 'background.paper',
//                 color: reached ? 'background.paper' : 'text.disabled',
//                 ...(current ? pulse(accent) : {}),
//               }}
//             >
//               {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : index + 1}
//             </Box>

//             <Typography
//               variant="caption"
//               noWrap
//               sx={{
//                 maxWidth: '100%',
//                 px: 0.5,
//                 fontSize: 11.5,
//                 fontWeight: current ? 800 : 500,
//                 color: current ? 'text.primary' : 'text.secondary',
//               }}
//             >
//               {step.label}
//             </Typography>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// // }
// import { Box, Typography } from '@mui/material';
// import { alpha, keyframes } from '@mui/material/styles';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
// import { ticketStatuses } from '../constants/constants';
// // import { soft } from './ticketUi';
// import { soft } from '../Types/ticketUi';

// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // a slow light movement inside the current segment
// const flow = keyframes`
//   from { background-position: 200% 0; }
//   to { background-position: -200% 0; }
// `;

// // The steps of the ticket (Open ... Closed) as a clean bar split into segments.
// // Done = solid (softer), current = moving light, next = empty. The label sits under each segment.
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 0.75,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;
//   const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? '#90caf9';

//   return (
//     <Box sx={{ display: 'flex', gap: 0.75 }}>
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;

//         return (
//           <Box key={step.id} sx={{ flex: 1, minWidth: 0 }}>
//             {/* The segment */}
//             <Box
//               sx={{
//                 height: 8,
//                 borderRadius: 4,
//                 overflow: 'hidden',
//                 bgcolor: (t) => alpha(t.palette.text.primary, 0.1),
//               }}
//             >
//               {done && <Box sx={{ height: '100%', bgcolor: soft(accent, 0.55) }} />}
//               {current && (
//                 <Box
//                   sx={{
//                     height: '100%',
//                     backgroundImage: `linear-gradient(90deg, ${accent} 0%, ${soft(accent, 0.55)} 50%, ${accent} 100%)`,
//                     backgroundSize: '200% 100%',
//                     animation: `${flow} 3.2s linear infinite`,
//                     '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
//                   }}
//                 />
//               )}
//             </Box>

//             {/* The label */}
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.75, minWidth: 0 }}>
//               {done && <CheckRoundedIcon sx={{ fontSize: 14, color: accent, flexShrink: 0 }} />}
//               {current && (
//                 <Box sx={{ width: 7, height: 7, flexShrink: 0, borderRadius: '50%', bgcolor: accent }} />
//               )}
//               <Typography
//                 variant="caption"
//                 noWrap
//                 sx={{
//                   fontSize: 11.5,
//                   fontWeight: current ? 800 : 500,
//                   color: current ? 'text.primary' : done ? 'text.secondary' : 'text.disabled',
//                 }}
//               >
//                 {step.label}
//               </Typography>
//             </Box>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// // }
// import { Box, Typography } from '@mui/material';
// import { keyframes } from '@mui/material/styles';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
// import { ticketStatuses } from '../constants/constants';

// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // a light that slowly passes over the current step
// const sweep = keyframes`
//   from { transform: translateX(-100%); }
//   to { transform: translateX(320%); }
// `;

// // The steps of the ticket (Open ... Closed) as one segmented control.
// // Done = soft color + check, current = solid color with a moving light, next = muted.
// // (Only solid colors + opacity are used, so it works with any color in your constants.)
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 0.75,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;
//   const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? 'primary.main';

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         gap: 0.5,
//         p: 0.5,
//         borderRadius: 2.5,
//         border: '1px solid',
//         borderColor: 'divider',
//         bgcolor: 'action.hover',
//       }}
//     >
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;

//         return (
//           <Box
//             key={step.id}
//             sx={{
//               position: 'relative',
//               flex: 1,
//               minWidth: 0,
//               overflow: 'hidden',
//               borderRadius: 2,
//               px: 1,
//               py: 0.6,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: 12.5,
//               fontWeight: current ? 800 : 600,
//               color: current ? 'background.paper' : done ? 'text.primary' : 'text.disabled',
//             }}
//           >
//             {/* The colored background of the step */}
//             {done && <Box sx={{ position: 'absolute', inset: 0, bgcolor: accent, opacity: 0.18 }} />}
//             {current && <Box sx={{ position: 'absolute', inset: 0, bgcolor: accent }} />}

//             {/* The moving light on the current step */}
//             {current && (
//               <Box
//                 sx={{
//                   position: 'absolute',
//                   top: 0,
//                   bottom: 0,
//                   left: 0,
//                   width: '30%',
//                   backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
//                   animation: `${sweep} 3.4s ease-in-out infinite`,
//                   '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
//                 }}
//               />
//             )}

//             <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 0.5, minWidth: 0 }}>
//               {done && <CheckRoundedIcon sx={{ fontSize: 15, color: accent, flexShrink: 0 }} />}
//               <Typography
//                 component="span"
//                 noWrap
//                 sx={{ fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit' }}
//               >
//                 {step.label}
//               </Typography>
//             </Box>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// }
// import { Box, Typography } from '@mui/material';
// import { keyframes } from '@mui/material/styles';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
// import { ticketStatuses } from '../constants/constants';

// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // a ring that spreads out of the current step and fades
// const ping = keyframes`
//   0% { transform: scale(1); opacity: 0.55; }
//   100% { transform: scale(1.9); opacity: 0; }
// `;

// // The steps of the ticket (Open ... Closed) as a vertical track.
// // Done = filled with a check, current = filled with a ring that spreads, next = outlined with its number.
// // (Only solid colors + opacity are used, so it works with any color in your constants.)
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 1,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;
//   const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? 'primary.main';

//   return (
//     <Box>
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;
//         const reached = done || current;
//         const isLast = index === steps.length - 1;

//         return (
//           <Box key={step.id} sx={{ display: 'flex', gap: 1.5 }}>
//             {/* The node and the line under it */}
//             <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//               <Box sx={{ position: 'relative', width: 24, height: 24, flexShrink: 0 }}>
//                 {current && (
//                   <Box
//                     sx={{
//                       position: 'absolute',
//                       inset: 0,
//                       borderRadius: '50%',
//                       bgcolor: accent,
//                       animation: `${ping} 2.2s ease-out infinite`,
//                       '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
//                     }}
//                   />
//                 )}
//                 <Box
//                   sx={{
//                     position: 'relative',
//                     width: 24,
//                     height: 24,
//                     display: 'grid',
//                     placeItems: 'center',
//                     borderRadius: '50%',
//                     fontSize: 11,
//                     fontWeight: 'bold',
//                     border: '2px solid',
//                     borderColor: reached ? accent : 'divider',
//                     bgcolor: reached ? accent : 'background.paper',
//                     color: reached ? 'background.paper' : 'text.disabled',
//                   }}
//                 >
//                   {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : index + 1}
//                 </Box>
//               </Box>

//               {!isLast && (
//                 <Box
//                   sx={{
//                     width: 2,
//                     flex: 1,
//                     minHeight: 14,
//                     my: 0.5,
//                     borderRadius: 1,
//                     bgcolor: done ? accent : 'divider',
//                     opacity: done ? 0.6 : 1,
//                   }}
//                 />
//               )}
//             </Box>

//             {/* The name */}
//             <Box sx={{ pt: 0.15, pb: isLast ? 0 : 1, minWidth: 0 }}>
//               <Typography
//                 sx={{
//                   fontSize: 13.5,
//                   fontWeight: current ? 800 : 600,
//                   color: current ? 'text.primary' : done ? 'text.secondary' : 'text.disabled',
//                 }}
//               >
//                 {step.label}
//               </Typography>
//               {current && (
//                 <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//                   المرحلة الحالية
//                 </Typography>
//               )}
//             </Box>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// }
// import { Box, Typography } from '@mui/material';
// import { keyframes } from '@mui/material/styles';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
// import { ticketStatuses } from '../constants/constants';

// interface TicketProgressProps {
//   statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
// }

// // a ring that spreads out of the current step and fades
// const ping = keyframes`
//   0% { transform: scale(1); opacity: 0.55; }
//   100% { transform: scale(1.9); opacity: 0; }
// `;

// // The steps of the ticket (Open ... Closed) as a vertical track.
// // Done = filled with a check, current = filled with a ring that spreads, next = outlined with its number.
// // (Only solid colors + opacity are used, so it works with any color in your constants.)
// export default function TicketProgress({ statusId }: TicketProgressProps) {
//   if (statusId === 6) {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 1,
//           px: 2,
//           py: 1,
//           borderRadius: 2,
//           bgcolor: 'userStatus.inactive.bg',
//           color: 'userStatus.inactive.color',
//         }}
//       >
//         <BlockRoundedIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
//           تم إلغاء هذه التذكرة
//         </Typography>
//       </Box>
//     );
//   }

//   // The first 5 statuses are the normal path
//   const steps = ticketStatuses.filter((status) => status.id <= 5);
//   // When the ticket is closed, all the steps are finished
//   const activeStep = statusId === 5 ? steps.length : statusId - 1;
//   const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? 'primary.main';

//   return (
//     <Box>
//       {steps.map((step, index) => {
//         const done = index < activeStep;
//         const current = index === activeStep;
//         const reached = done || current;
//         const isLast = index === steps.length - 1;

//         return (
//           <Box key={step.id} sx={{ display: 'flex', gap: 1.5 }}>
//             {/* The node and the line under it */}
//             <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//               <Box sx={{ position: 'relative', width: 24, height: 24, flexShrink: 0 }}>
//                 {current && (
//                   <Box
//                     sx={{
//                       position: 'absolute',
//                       inset: 0,
//                       borderRadius: '50%',
//                       bgcolor: accent,
//                       animation: `${ping} 2.2s ease-out infinite`,
//                       '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
//                     }}
//                   />
//                 )}
//                 <Box
//                   sx={{
//                     position: 'relative',
//                     width: 24,
//                     height: 24,
//                     display: 'grid',
//                     placeItems: 'center',
//                     borderRadius: '50%',
//                     fontSize: 11,
//                     fontWeight: 'bold',
//                     border: '2px solid',
//                     borderColor: reached ? accent : 'text.disabled',
//                     bgcolor: reached ? accent : 'transparent',
//                     color: reached ? 'background.paper' : 'text.disabled',
//                   }}
//                 >
//                   {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : index + 1}
//                 </Box>
//               </Box>

//               {!isLast && (
//                 <Box
//                   sx={{
//                     width: 2,
//                     flex: 1,
//                     minHeight: 14,
//                     my: 0.5,
//                     borderRadius: 1,
//                     bgcolor: done ? accent : 'text.disabled',
//                     opacity: done ? 0.7 : 0.4,
//                   }}
//                 />
//               )}
//             </Box>

//             {/* The name */}
//             <Box sx={{ pt: 0.15, pb: isLast ? 0 : 1, minWidth: 0 }}>
//               <Typography
//                 sx={{
//                   fontSize: 13.5,
//                   fontWeight: current ? 800 : 600,
//                   color: current ? 'text.primary' : done ? 'text.secondary' : 'text.disabled',
//                 }}
//               >
//                 {step.label}
//               </Typography>
//               {current && (
//                 <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//                   المرحلة الحالية
//                 </Typography>
//               )}
//             </Box>
//           </Box>
//         );
//       })}
//     </Box>
//   );
// }
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { ticketStatuses } from '../constants/constants';

interface TicketProgressProps {
  statusId: number; // 1 Open, 2 Assigned, 3 InProgress, 4 Resolved, 5 Closed, 6 Canceled
}

// a ring that spreads out of the current step and fades
const ping = keyframes`
  0% { transform: scale(1); opacity: 0.55; }
  100% { transform: scale(1.9); opacity: 0; }
`;

// The steps of the ticket (Open ... Closed) as a vertical track.
// Done = filled with a check, current = filled with a ring that spreads, next = outlined with its number.
// (Only solid colors + opacity are used, so it works with any color in your constants.)
export default function TicketProgress({ statusId }: TicketProgressProps) {
  if (statusId === 6) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1,
          borderRadius: 2,
          bgcolor: 'userStatus.inactive.bg',
          color: 'userStatus.inactive.color',
        }}
      >
        <BlockRoundedIcon fontSize="small" />
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
          تم إلغاء هذه التذكرة
        </Typography>
      </Box>
    );
  }

  // The first 5 statuses are the normal path
  const steps = ticketStatuses.filter((status) => status.id <= 5);
  // When the ticket is closed, all the steps are finished
  const activeStep = statusId === 5 ? steps.length : statusId - 1;
  const accent = ticketStatuses.find((status) => status.id === statusId)?.color ?? 'primary.main';

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {steps.map((step, index) => {
        const done = index < activeStep;
        const current = index === activeStep;
        const reached = done || current;
        const isLast = index === steps.length - 1;

        return (
          <Box
            key={step.id}
            sx={{
              display: 'flex',
              gap: 1.5,
              flex: isLast ? '0 0 auto' : '1 1 0',
              minHeight: isLast ? 0 : 46,
            }}
          >
            {/* The node and the line under it */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box sx={{ position: 'relative', width: 24, height: 24, flexShrink: 0 }}>
                {current && (
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      bgcolor: accent,
                      animation: `${ping} 2.2s ease-out infinite`,
                      '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                    }}
                  />
                )}
                <Box
                  sx={{
                    position: 'relative',
                    width: 24,
                    height: 24,
                    display: 'grid',
                    placeItems: 'center',
                    borderRadius: '50%',
                    fontSize: 11,
                    fontWeight: 'bold',
                    border: '2px solid',
                    borderColor: reached ? accent : 'text.disabled',
                    bgcolor: reached ? accent : 'transparent',
                    color: reached ? 'background.paper' : 'text.disabled',
                  }}
                >
                  {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : index + 1}
                </Box>
              </Box>

              {!isLast && (
                <Box
                  sx={{
                    width: 2,
                    flex: 1,
                    minHeight: 14,
                    my: 0.5,
                    borderRadius: 1,
                    bgcolor: done ? accent : 'text.disabled',
                    opacity: done ? 0.7 : 0.4,
                  }}
                />
              )}
            </Box>

            {/* The name */}
            <Box sx={{ pt: 0.15, pb: isLast ? 0 : 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 13.5,
                  fontWeight: current ? 800 : 600,
                  color: current ? 'text.primary' : done ? 'text.secondary' : 'text.disabled',
                }}
              >
                {step.label}
              </Typography>
              {current && (
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  المرحلة الحالية
                </Typography>
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
