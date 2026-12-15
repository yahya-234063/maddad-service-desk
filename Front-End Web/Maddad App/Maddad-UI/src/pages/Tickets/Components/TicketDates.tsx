import { Box } from '@mui/material';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { formatDateTime } from '../../../types/Format';
import type { TicketDetailsDto } from '../Types/TicketDtos';
import InfoRow from './InfoRow';

interface TicketDatesProps {
  ticket: TicketDetailsDto;
}

// A date that may be empty (not resolved / not closed yet)
const dateOrDash = (value: string | null | undefined): string => (value ? formatDateTime(value) : '-');

// The 4 dates of the ticket: one row of colored tiles
export default function TicketDates({ ticket }: TicketDatesProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 1.5,
        gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
      }}
    >
      <InfoRow tone="info" icon={<EventNoteOutlinedIcon />} label="الإنشاء">
        {dateOrDash(ticket.createdAt)}
      </InfoRow>
      <InfoRow
        tone={ticket.isSlaBreached ? 'error' : 'warning'}
        icon={<EventAvailableOutlinedIcon />}
        label="الاستحقاق"
      >
        {dateOrDash(ticket.dueAt)}
      </InfoRow>
      <InfoRow tone="success" icon={<TaskAltRoundedIcon />} label="الحل">
        {dateOrDash(ticket.resolveAt)}
      </InfoRow>
      <InfoRow tone="secondary" icon={<LockOutlinedIcon />} label="الإغلاق">
        {dateOrDash(ticket.closedAt)}
      </InfoRow>
    </Box>
  );
}
