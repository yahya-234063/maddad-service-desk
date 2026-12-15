// import { Box, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
// import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
// import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
// import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// // import { formatDateTime } from '../../../types/format';
// import { formatDateTime } from '../../../types/Format';
// import type { TicketDetailsDto } from '../Types/TicketDtos';
// import InfoRow from './InfoRow';

// interface TicketOverviewProps {
//   ticket: TicketDetailsDto;
// }

// // A date that may be empty (not resolved / not closed yet)
// const dateOrDash = (value: string | null | undefined): string => (value ? formatDateTime(value) : '-');

// // The description of the problem (scrolls inside if it is long) + the 4 dates of the ticket under it
// export default function TicketOverview({ ticket }: TicketOverviewProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }}
//     >
//       {/* Title */}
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
//             color: 'info.main',
//             bgcolor: (t) => alpha(t.palette.info.main, 0.14),
//           }}
//         >
//           <NotesRoundedIcon fontSize="small" />
//         </Box>
//         <Typography sx={{ fontWeight: 'bold' }}>وصف المشكلة</Typography>
//       </Box>

//       {/* Description */}
//       <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', mb: 1.5 }}>
//         <Typography
//           variant="body2"
//           sx={{ color: 'text.secondary', lineHeight: 1.85, whiteSpace: 'pre-wrap' }}
//         >
//           {ticket.description ?? 'لا يوجد وصف'}
//         </Typography>
//       </Box>

//       {/* The dates: every tile has its own color */}
//       <Box
//         sx={{
//           flexShrink: 0,
//           display: 'grid',
//           gap: 1,
//           gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
//         }}
//       >
//         <InfoRow tone="info" icon={<EventNoteOutlinedIcon />} label="الإنشاء">
//           {dateOrDash(ticket.createdAt)}
//         </InfoRow>
//         <InfoRow
//           tone={ticket.isSlaBreached ? 'error' : 'warning'}
//           icon={<EventAvailableOutlinedIcon />}
//           label="الاستحقاق"
//         >
//           {dateOrDash(ticket.dueAt)}
//         </InfoRow>
//         <InfoRow tone="success" icon={<TaskAltRoundedIcon />} label="الحل">
//           {dateOrDash(ticket.resolveAt)}
//         </InfoRow>
//         <InfoRow tone="secondary" icon={<LockOutlinedIcon />} label="الإغلاق">
//           {dateOrDash(ticket.closedAt)}
//         </InfoRow>
//       </Box>
//     </Paper>
//   );
// }
// import { Box, Paper, Typography } from '@mui/material';
// import { alpha } from '@mui/material/styles';
// import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
// import type { TicketDetailsDto } from '../Types/TicketDtos';

// interface TicketOverviewProps {
//   ticket: TicketDetailsDto;
// }

// // The description of the problem. Scrolls inside the card if it is long.
// export default function TicketOverview({ ticket }: TicketOverviewProps) {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{ borderRadius: 3, p: 2, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }}
//     >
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
//             color: 'info.main',
//             bgcolor: (t) => alpha(t.palette.info.main, 0.14),
//           }}
//         >
//           <NotesRoundedIcon fontSize="small" />
//         </Box>
//         <Typography sx={{ fontWeight: 'bold' }}>وصف المشكلة</Typography>
//       </Box>

//       <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
//         <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>
//           {ticket.description ?? 'لا يوجد وصف'}
//         </Typography>
//       </Box>
//     </Paper>
//   );
// }
import { Box, Paper, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
import type { TicketDetailsDto } from '../Types/TicketDtos';
// import { cardTint } from './ticketUi';
import { cardTint } from '../Types/ticketUi';

interface TicketOverviewProps {
  ticket: TicketDetailsDto;
}

// The description of the problem. Scrolls inside the card if it is long.
export default function TicketOverview({ ticket }: TicketOverviewProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        ...cardTint('info'),
        borderRadius: 3,
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}
    >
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
            color: 'info.main',
            bgcolor: (t) => alpha(t.palette.info.main, 0.14),
          }}
        >
          <NotesRoundedIcon fontSize="small" />
        </Box>
        <Typography sx={{ fontWeight: 'bold' }}>وصف المشكلة</Typography>
      </Box>

      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>
          {ticket.description ?? 'لا يوجد وصف'}
        </Typography>
      </Box>
    </Paper>
  );
}
