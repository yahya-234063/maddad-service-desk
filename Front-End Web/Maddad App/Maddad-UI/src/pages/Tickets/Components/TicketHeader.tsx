// import { Box, Button, Chip, Divider, Link, Paper, Typography } from '@mui/material';
// import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
// import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import { ticketPriorities, ticketStatuses } from '../constants/constants';
// import TicketProgress from './TicketProgress';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketHeaderProps {
//   ticket: TicketDetailsDto;
//   onBack: () => void; // go back to the tickets list
//   onAssign: () => void;
//   onCancelTicket: () => void;
// }

// export default function TicketHeader({ ticket, onBack, onAssign, onCancelTicket }: TicketHeaderProps) {
//   const status = ticketStatuses.find((item) => item.id === ticket.statusId);
//   const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, overflow: 'hidden', flexShrink: 0, position: 'relative' }}
//     >
//       {/* The colored edge: shows the status at a glance */}
//       <Box
//         sx={{
//           position: 'absolute',
//           insetInlineStart: 0,
//           top: 0,
//           bottom: 0,
//           width: 6,
//           bgcolor: status?.color,
//         }}
//       />

//       {/* ---------- Top part: tinted with the color of the status ---------- */}
//       <Box sx={{ py: 1.5, pe: { xs: 2, md: 2.5 }, ps: { xs: 2.5, md: 3 }, bgcolor: status?.bg }}>
//         {/* Row 1: breadcrumb (start) + actions (end) */}
//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             gap: 2,
//             flexWrap: 'wrap',
//           }}
//         >
//           <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//             الرئيسية ›{' '}
//             <Link
//               component="button"
//               type="button"
//               underline="hover"
//               onClick={onBack}
//               sx={{ verticalAlign: 'baseline' }}
//             >
//               التذاكر
//             </Link>{' '}
//             › {ticket.ticketNumber}
//           </Typography>

//           {/* Which button shows for which status (change it with your own logic if needed) */}
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {ticket.statusId === 1 && (
//               <Button
//                 variant="contained"
//                 size="small"
//                 disableElevation
//                 startIcon={<PersonAddAlt1RoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إسناد
//               </Button>
//             )}

//             {(ticket.statusId === 2 || ticket.statusId === 3) && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 startIcon={<SwapHorizRoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold', bgcolor: 'background.paper' }}
//               >
//                 إعادة إسناد
//               </Button>
//             )}

//             {ticket.statusId <= 4 && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 color="error"
//                 startIcon={<BlockRoundedIcon />}
//                 onClick={onCancelTicket}
//                 sx={{ borderRadius: 2, fontWeight: 'bold', bgcolor: 'background.paper' }}
//               >
//                 إلغاء التذكرة
//               </Button>
//             )}
//           </Box>
//         </Box>

//         {/* Row 2: number + status + priority + (late) | title ........ employee */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mt: 0.75 }}>
//           <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: 0.5 }}>
//             {ticket.ticketNumber}
//           </Typography>

//           <Chip
//             label={status?.label ?? ticket.status}
//             size="small"
//             sx={{ fontWeight: 'bold', bgcolor: status?.color, color: 'background.paper' }}
//           />

//           <Chip
//             label={priority?.label ?? ticket.priority}
//             size="small"
//             sx={{ fontWeight: 'bold', bgcolor: priority?.bg, color: priority?.color }}
//           />

//           {ticket.isSlaBreached && (
//             <Chip
//               icon={<WarningAmberRoundedIcon />}
//               label="متأخرة"
//               size="small"
//               sx={{
//                 fontWeight: 'bold',
//                 bgcolor: 'userActions.deactivate.bg',
//                 color: 'userActions.deactivate.color',
//                 '& .MuiChip-icon': { color: 'inherit' },
//               }}
//             />
//           )}

//           <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

//           <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//             {ticket.title}
//           </Typography>

//           <Box
//             sx={{
//               marginInlineStart: 'auto',
//               display: 'flex',
//               alignItems: 'center',
//               gap: 0.5,
//               color: 'text.secondary',
//             }}
//           >
//             <PersonOutlineRoundedIcon fontSize="small" />
//             <Typography variant="body2">{ticket.employeeName}</Typography>
//           </Box>
//         </Box>
//       </Box>

//       {/* ---------- Bottom part: the steps of the ticket ---------- */}
//       <Box sx={{ py: 1.25, pe: { xs: 2, md: 2.5 }, ps: { xs: 2.5, md: 3 } }}>
//         <TicketProgress statusId={ticket.statusId} />
//       </Box>
//     </Paper>
//   );
// // }
// import { Avatar, Box, Button, Chip, Link, Paper, Typography } from '@mui/material';
// import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import { ticketPriorities, ticketStatuses } from '../constants/constants';
// import TicketProgress from './TicketProgress';
// import { enter, soft } from '../Types/ticketUi';

// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketHeaderProps {
//   ticket: TicketDetailsDto;
//   onBack: () => void; // go back to the tickets list
//   onAssign: () => void;
//   onCancelTicket: () => void;
// }

// // The top card: tinted with the color of the status, with a soft glow, the main facts, the actions and the steps.
// export default function TicketHeader({ ticket, onBack, onAssign, onCancelTicket }: TicketHeaderProps) {
//   const status = ticketStatuses.find((item) => item.id === ticket.statusId);
//   const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         position: 'relative',
//         overflow: 'hidden',
//         borderRadius: 3,
//         flexShrink: 0,
//         bgcolor: status?.bg,
//         // two soft glows: the status color (top right) and the priority color (bottom left)
//         '&::before': {
//           content: '""',
//           position: 'absolute',
//           inset: 0,
//           pointerEvents: 'none',
//           background: `radial-gradient(560px 200px at 100% 0%, ${soft(status?.color, 0.3)}, transparent 70%), radial-gradient(420px 170px at 0% 100%, ${soft(priority?.color, 0.16)}, transparent 70%)`,
//         },
//         ...enter(0),
//       }}
//     >
//       <Box sx={{ position: 'relative', px: { xs: 2, md: 3 }, pt: 1.5, pb: 1.25 }}>
//         {/* Breadcrumb */}
//         <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//           الرئيسية ›{' '}
//           <Link
//             component="button"
//             type="button"
//             underline="hover"
//             onClick={onBack}
//             sx={{ verticalAlign: 'baseline' }}
//           >
//             التذاكر
//           </Link>{' '}
//           › {ticket.ticketNumber}
//         </Typography>

//         {/* Avatar + number / chips / title (start)  and  the actions (end) */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mt: 0.75 }}>
//           <Avatar
//             sx={{
//               width: 46,
//               height: 46,
//               fontWeight: 800,
//               bgcolor: status?.color,
//               color: 'background.paper',
//               boxShadow: `0 0 0 4px ${soft(status?.color, 0.22)}`,
//             }}
//           >
//             {ticket.employeeName.trim().charAt(0)}
//           </Avatar>

//           <Box sx={{ flex: 1, minWidth: 0 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//               <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: 0.5 }}>
//                 {ticket.ticketNumber}
//               </Typography>

//               <Chip
//                 label={status?.label ?? ticket.status}
//                 size="small"
//                 sx={{ fontWeight: 'bold', bgcolor: status?.color, color: 'background.paper' }}
//               />

//               <Chip
//                 label={priority?.label ?? ticket.priority}
//                 size="small"
//                 sx={{ fontWeight: 'bold', bgcolor: priority?.bg, color: priority?.color }}
//               />

//               {ticket.isSlaBreached && (
//                 <Chip
//                   icon={<WarningAmberRoundedIcon />}
//                   label="متأخرة"
//                   size="small"
//                   sx={{
//                     fontWeight: 'bold',
//                     bgcolor: 'userActions.deactivate.bg',
//                     color: 'userActions.deactivate.color',
//                     '& .MuiChip-icon': { color: 'inherit' },
//                   }}
//                 />
//               )}
//             </Box>

//             <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
//               <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//                 {ticket.title}
//               </Typography>
//               <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//                 • مقدّم الطلب: {ticket.employeeName}
//               </Typography>
//             </Box>
//           </Box>

//           {/* Which button shows for which status (change it with your own logic if needed) */}
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {ticket.statusId === 1 && (
//               <Button
//                 variant="contained"
//                 size="small"
//                 disableElevation
//                 startIcon={<PersonAddAlt1RoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إسناد
//               </Button>
//             )}

//             {(ticket.statusId === 2 || ticket.statusId === 3) && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 startIcon={<SwapHorizRoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold', bgcolor: 'background.paper' }}
//               >
//                 إعادة إسناد
//               </Button>
//             )}

//             {ticket.statusId <= 4 && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 color="error"
//                 startIcon={<BlockRoundedIcon />}
//                 onClick={onCancelTicket}
//                 sx={{ borderRadius: 2, fontWeight: 'bold', bgcolor: 'background.paper' }}
//               >
//                 إلغاء التذكرة
//               </Button>
//             )}
//           </Box>
//         </Box>

//         {/* The steps */}
//         <Box sx={{ mt: 1.5, pt: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
//           <TicketProgress statusId={ticket.statusId} />
//         </Box>
//       </Box>
//     </Paper>
//   );
// // }
// import { Avatar, Box, Button, Chip, Link, Paper, Typography } from '@mui/material';
// import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import { ticketPriorities, ticketStatuses } from '../constants/constants';
// import TicketProgress from './TicketProgress';
// import { enter, soft } from '../Types/ticketUi';
// // import { enter } from '../Types/ticketUi';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketHeaderProps {
//   ticket: TicketDetailsDto;
//   onBack: () => void; // go back to the tickets list
//   onAssign: () => void;
//   onCancelTicket: () => void;
// }

// // The top card. Calm surface: the status color appears only in a thin line on top,
// // in the avatar and in the soft chips. Then the actions and the steps.
// export default function TicketHeader({ ticket, onBack, onAssign, onCancelTicket }: TicketHeaderProps) {
//   const status = ticketStatuses.find((item) => item.id === ticket.statusId);
//   const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ position: 'relative', overflow: 'hidden', borderRadius: 3, flexShrink: 0, ...enter(0) }}
//     >
//       {/* Thin line in the status color (strong at the start, fades away) */}
//       <Box
//         sx={{
//           height: 3,
//           backgroundImage: `linear-gradient(to left, ${status?.color ?? 'transparent'}, ${soft(status?.color, 0)})`,
//         }}
//       />

//       <Box sx={{ px: { xs: 2, md: 3 }, pt: 1.25, pb: 1.5 }}>
//         {/* Breadcrumb */}
//         <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//           الرئيسية ›{' '}
//           <Link
//             component="button"
//             type="button"
//             underline="hover"
//             onClick={onBack}
//             sx={{ verticalAlign: 'baseline' }}
//           >
//             التذاكر
//           </Link>{' '}
//           › {ticket.ticketNumber}
//         </Typography>

//         {/* Avatar + number / chips / title (start)  and  the actions (end) */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mt: 0.75 }}>
//           <Avatar
//             sx={{
//               width: 44,
//               height: 44,
//               fontWeight: 800,
//               bgcolor: soft(status?.color, 0.16),
//               color: status?.color,
//               border: '1px solid',
//               borderColor: soft(status?.color, 0.4),
//             }}
//           >
//             {ticket.employeeName.trim().charAt(0)}
//           </Avatar>

//           <Box sx={{ flex: 1, minWidth: 0 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//               <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: 0.5 }}>
//                 {ticket.ticketNumber}
//               </Typography>

//               <Chip
//                 label={status?.label ?? ticket.status}
//                 size="small"
//                 sx={{
//                   fontWeight: 'bold',
//                   color: status?.color,
//                   bgcolor: soft(status?.color, 0.16),
//                   border: '1px solid',
//                   borderColor: soft(status?.color, 0.4),
//                 }}
//               />

//               <Chip
//                 label={priority?.label ?? ticket.priority}
//                 size="small"
//                 sx={{
//                   fontWeight: 'bold',
//                   color: priority?.color,
//                   bgcolor: soft(priority?.color, 0.16),
//                   border: '1px solid',
//                   borderColor: soft(priority?.color, 0.4),
//                 }}
//               />

//               {ticket.isSlaBreached && (
//                 <Chip
//                   icon={<WarningAmberRoundedIcon />}
//                   label="متأخرة"
//                   size="small"
//                   sx={{
//                     fontWeight: 'bold',
//                     bgcolor: 'userActions.deactivate.bg',
//                     color: 'userActions.deactivate.color',
//                     '& .MuiChip-icon': { color: 'inherit' },
//                   }}
//                 />
//               )}
//             </Box>

//             <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
//               <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//                 {ticket.title}
//               </Typography>
//               <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//                 • مقدّم الطلب: {ticket.employeeName}
//               </Typography>
//             </Box>
//           </Box>

//           {/* Which button shows for which status (change it with your own logic if needed) */}
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {ticket.statusId === 1 && (
//               <Button
//                 variant="contained"
//                 size="small"
//                 disableElevation
//                 startIcon={<PersonAddAlt1RoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إسناد
//               </Button>
//             )}

//             {(ticket.statusId === 2 || ticket.statusId === 3) && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 startIcon={<SwapHorizRoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إعادة إسناد
//               </Button>
//             )}

//             {ticket.statusId <= 4 && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 color="error"
//                 startIcon={<BlockRoundedIcon />}
//                 onClick={onCancelTicket}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إلغاء التذكرة
//               </Button>
//             )}
//           </Box>
//         </Box>

//         {/* The steps */}
//         <Box sx={{ mt: 1.5, pt: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
//           <TicketProgress statusId={ticket.statusId} />
//         </Box>
//       </Box>
//     </Paper>
//   );
// // }
// import { Box, Button, Chip, Link, Paper, Typography } from '@mui/material';
// import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
// import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import { ticketPriorities, ticketStatuses } from '../constants/constants';
// import TicketProgress from './TicketProgress';
// import { enter } from '../Types/ticketUi';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketHeaderProps {
//   ticket: TicketDetailsDto;
//   onBack: () => void; // go back to the tickets list
//   onAssign: () => void;
//   onCancelTicket: () => void;
// }

// // The top card, 3 rows:
// //   1) breadcrumb ............................ requester
// //   2) [number] title  status  priority ...... actions
// //   3) the steps
// // A solid edge in the status color on the start side. Chips use the same styles as the original code.
// export default function TicketHeader({ ticket, onBack, onAssign, onCancelTicket }: TicketHeaderProps) {
//   const status = ticketStatuses.find((item) => item.id === ticket.statusId);
//   const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);

//   return (
//     <Paper
//       variant="outlined"
//       sx={{ position: 'relative', overflow: 'hidden', borderRadius: 3, flexShrink: 0, ...enter(0) }}
//     >
//       {/* The status edge */}
//       <Box
//         sx={{
//           position: 'absolute',
//           insetInlineStart: 0,
//           top: 0,
//           bottom: 0,
//           width: 5,
//           bgcolor: status?.color,
//         }}
//       />

//       <Box sx={{ py: 1.5, pe: { xs: 2, md: 3 }, ps: { xs: 2.5, md: 3.5 } }}>
//         {/* Row 1: breadcrumb + requester */}
//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             gap: 2,
//             flexWrap: 'wrap',
//           }}
//         >
//           <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//             الرئيسية ›{' '}
//             <Link
//               component="button"
//               type="button"
//               underline="hover"
//               onClick={onBack}
//               sx={{ verticalAlign: 'baseline' }}
//             >
//               التذاكر
//             </Link>{' '}
//             › {ticket.ticketNumber}
//           </Typography>

//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
//             <PersonOutlineRoundedIcon sx={{ fontSize: 16 }} />
//             <Typography variant="caption">مقدّم الطلب: {ticket.employeeName}</Typography>
//           </Box>
//         </Box>

//         {/* Row 2: number + title + chips (start)  and  the actions (end) */}
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
//           <Box
//             sx={{
//               px: 1.25,
//               py: 0.25,
//               borderRadius: 1.5,
//               border: '1px solid',
//               borderColor: 'divider',
//               fontFamily: 'monospace',
//               fontWeight: 800,
//               fontSize: 13,
//               letterSpacing: 0.5,
//               color: 'text.secondary',
//             }}
//           >
//             {ticket.ticketNumber}
//           </Box>

//           <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
//             {ticket.title}
//           </Typography>

//           <Chip
//             label={status?.label ?? ticket.status}
//             size="small"
//             sx={{ fontWeight: 'bold', bgcolor: status?.color, color: 'background.paper' }}
//           />

//           <Chip
//             label={priority?.label ?? ticket.priority}
//             size="small"
//             sx={{ fontWeight: 'bold', bgcolor: priority?.bg, color: priority?.color }}
//           />

//           {ticket.isSlaBreached && (
//             <Chip
//               icon={<WarningAmberRoundedIcon />}
//               label="متأخرة"
//               size="small"
//               sx={{
//                 fontWeight: 'bold',
//                 bgcolor: 'userActions.deactivate.bg',
//                 color: 'userActions.deactivate.color',
//                 '& .MuiChip-icon': { color: 'inherit' },
//               }}
//             />
//           )}

//           {/* Which button shows for which status (change it with your own logic if needed) */}
//           <Box sx={{ marginInlineStart: 'auto', display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {ticket.statusId === 1 && (
//               <Button
//                 variant="contained"
//                 size="small"
//                 disableElevation
//                 startIcon={<PersonAddAlt1RoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إسناد
//               </Button>
//             )}

//             {(ticket.statusId === 2 || ticket.statusId === 3) && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 startIcon={<SwapHorizRoundedIcon />}
//                 onClick={onAssign}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إعادة إسناد
//               </Button>
//             )}

//             {ticket.statusId <= 4 && (
//               <Button
//                 variant="outlined"
//                 size="small"
//                 color="error"
//                 startIcon={<BlockRoundedIcon />}
//                 onClick={onCancelTicket}
//                 sx={{ borderRadius: 2, fontWeight: 'bold' }}
//               >
//                 إلغاء التذكرة
//               </Button>
//             )}
//           </Box>
//         </Box>

//         {/* Row 3: the steps */}
//         <Box sx={{ mt: 1.5 }}>
//           <TicketProgress statusId={ticket.statusId} />
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
