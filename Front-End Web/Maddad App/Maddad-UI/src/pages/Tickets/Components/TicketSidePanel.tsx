// import { Box, Button, Chip, Link, Paper, Stack, Typography } from '@mui/material';
// import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
// import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
// import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
// import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
// import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
// import { ticketPriorities, ticketStatuses } from '../constants/constants';
// import { useTheme } from '@mui/material/styles';
// import TicketProgress from './TicketProgress';
// // import { panelBackground } from './ticketUi';
// import { panelBackground } from '../Types/ticketUi';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketSidePanelProps {
//   ticket: TicketDetailsDto;
//   onBack: () => void; // go back to the tickets list
//   onAssign: () => void;
//   onCancelTicket: () => void;
// }

// // The tall panel that replaces the old header:
// // who the ticket is (number, title, chips, requester) -> where it is (vertical steps) -> what you can do (buttons)
// // The background is a rich gradient that changes with the status (see panelBackground in ticketUi.ts).
// export default function TicketSidePanel({ ticket, onBack, onAssign, onCancelTicket }: TicketSidePanelProps) {
//   const status = ticketStatuses.find((item) => item.id === ticket.statusId);
//   const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);
//   const isDark = useTheme().palette.mode === 'dark';

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         position: 'relative',
//         overflow: 'hidden',
//         borderRadius: 3,
//         height: '100%',
//         minHeight: 0,
//         background: panelBackground(ticket.statusId, isDark),
//         borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'divider',
//       }}
//     >
//       <Box
//         sx={{
//           position: 'relative',
//           height: '100%',
//           display: 'flex',
//           flexDirection: 'column',
//           gap: 1.5,
//           p: 2.5,
//           overflowY: 'auto',
//         }}
//       >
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
//           </Link>
//         </Typography>

//         {/* Identity */}
//         <Box>
//           <Typography
//             sx={{
//               fontFamily: 'monospace',
//               fontWeight: 800,
//               fontSize: 22,
//               letterSpacing: 0.5,
//               color: 'text.primary',
//               lineHeight: 1.2,
//             }}
//           >
//             {ticket.ticketNumber}
//           </Typography>
//           <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary', mt: 0.5 }}>
//             {ticket.title}
//           </Typography>
//         </Box>

//         <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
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
//         </Box>

//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
//           <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
//           <Typography variant="body2">مقدّم الطلب: {ticket.employeeName}</Typography>
//         </Box>

//         {/* The steps: they stretch to use the free height (but not more than 400px) */}
//         <Box
//           sx={{
//             mt: 1,
//             pt: 2,
//             flex: '1 1 0',
//             minHeight: 210,
//             maxHeight: 400,
//             borderTop: '1px solid',
//             borderColor: 'divider',
//           }}
//         >
//           <TicketProgress statusId={ticket.statusId} />
//         </Box>

//         {/* Actions (which button shows for which status: change it with your own logic if needed) */}
//         <Stack spacing={1} sx={{ mt: 'auto' }}>
//           {ticket.statusId === 1 && (
//             <Button
//               fullWidth
//               variant="contained"
//               disableElevation
//               startIcon={<PersonAddAlt1RoundedIcon />}
//               onClick={onAssign}
//               sx={{ borderRadius: 2, fontWeight: 'bold' }}
//             >
//               إسناد
//             </Button>
//           )}

//           {(ticket.statusId === 2 || ticket.statusId === 3) && (
//             <Button
//               fullWidth
//               variant="outlined"
//               startIcon={<SwapHorizRoundedIcon />}
//               onClick={onAssign}
//               sx={{ borderRadius: 2, fontWeight: 'bold' }}
//             >
//               إعادة إسناد
//             </Button>
//           )}

//           {ticket.statusId <= 4 && (
//             <Button
//               fullWidth
//               variant="outlined"
//               color="error"
//               startIcon={<BlockRoundedIcon />}
//               onClick={onCancelTicket}
//               sx={{ borderRadius: 2, fontWeight: 'bold' }}
//             >
//               إلغاء التذكرة
//             </Button>
//           )}
//         </Stack>
//       </Box>
//     </Paper>
//   );
// }
import { Box, Button, Chip, Link, Paper, Stack, Typography } from '@mui/material';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import { ticketPriorities, ticketStatuses } from '../constants/constants';
import { useTheme } from '@mui/material/styles';
import TicketProgress from './TicketProgress';
// import { panelBackground } from './ticketUi';
import { panelBackground } from '../Types/ticketUi';
import type { TicketDetailsDto } from '../Types/TicketDtos';

interface TicketSidePanelProps {
  ticket: TicketDetailsDto;
  onBack: () => void; // go back to the tickets list
  onAssign: () => void;
  onCancelTicket: () => void;
}

// The tall panel that replaces the old header:
// who the ticket is (number, title, chips, requester) -> where it is (vertical steps) -> what you can do (buttons)
// The background is a rich gradient that changes with the status (see panelBackground in ticketUi.ts).
export default function TicketSidePanel({ ticket, onBack, onAssign, onCancelTicket }: TicketSidePanelProps) {
  const status = ticketStatuses.find((item) => item.id === ticket.statusId);
  const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);
  const isDark = useTheme().palette.mode === 'dark';

  return (
    <Paper
      variant="outlined"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        height: '100%',
        minHeight: 0,
        // backgroundImage (not background), so the normal card color stays underneath the glow
        backgroundImage: panelBackground(ticket.statusId, isDark),
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          p: 2.5,
          overflowY: 'auto',
        }}
      >
        {/* Breadcrumb */}
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          الرئيسية ›{' '}
          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={onBack}
            sx={{ verticalAlign: 'baseline' }}
          >
            التذاكر
          </Link>
        </Typography>

        {/* Identity */}
        <Box>
          <Typography
            sx={{
              fontFamily: 'monospace',
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: 0.5,
              color: 'text.primary',
              lineHeight: 1.2,
            }}
          >
            {ticket.ticketNumber}
          </Typography>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary', mt: 0.5 }}>
            {ticket.title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label={status?.label ?? ticket.status}
            size="small"
            sx={{ fontWeight: 'bold', bgcolor: status?.color, color: 'background.paper' }}
          />
          <Chip
            label={priority?.label ?? ticket.priority}
            size="small"
            sx={{ fontWeight: 'bold', bgcolor: priority?.bg, color: priority?.color }}
          />
          {ticket.isSlaBreached && (
            <Chip
              icon={<WarningAmberRoundedIcon />}
              label="متأخرة"
              size="small"
              sx={{
                fontWeight: 'bold',
                bgcolor: 'userActions.deactivate.bg',
                color: 'userActions.deactivate.color',
                '& .MuiChip-icon': { color: 'inherit' },
              }}
            />
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
          <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
          <Typography variant="body2">مقدّم الطلب: {ticket.employeeName}</Typography>
        </Box>

        {/* The steps: they stretch to use the free height (but not more than 400px) */}
        <Box
          sx={{
            mt: 1,
            pt: 2,
            flex: '1 1 0',
            minHeight: 210,
            maxHeight: 400,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          <TicketProgress statusId={ticket.statusId} />
        </Box>

        {/* Actions (which button shows for which status: change it with your own logic if needed) */}
        <Stack spacing={1} sx={{ mt: 'auto' }}>
          {ticket.statusId === 1 && (
            <Button
              fullWidth
              variant="contained"
              disableElevation
              startIcon={<PersonAddAlt1RoundedIcon />}
              onClick={onAssign}
              sx={{ borderRadius: 2, fontWeight: 'bold' }}
            >
              إسناد
            </Button>
          )}

          {(ticket.statusId === 2 || ticket.statusId === 3) && (
            <Button
              fullWidth
              variant="outlined"
              startIcon={<SwapHorizRoundedIcon />}
              onClick={onAssign}
              sx={{ borderRadius: 2, fontWeight: 'bold' }}
            >
              إعادة إسناد
            </Button>
          )}

          {ticket.statusId <= 4 && (
            <Button
              fullWidth
              variant="outlined"
              color="error"
              startIcon={<BlockRoundedIcon />}
              onClick={onCancelTicket}
              sx={{ borderRadius: 2, fontWeight: 'bold' }}
            >
              إلغاء التذكرة
            </Button>
          )}
        </Stack>
      </Box>
    </Paper>
  );
}
