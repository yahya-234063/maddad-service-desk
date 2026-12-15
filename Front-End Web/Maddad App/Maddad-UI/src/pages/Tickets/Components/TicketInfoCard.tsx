import { Box, Chip, Paper, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import LaptopMacOutlinedIcon from '@mui/icons-material/LaptopMacOutlined';
import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { formatDateTime } from '../../../types/Format';

import type { TicketDetailsDto } from '../Types/TicketDtos';

import InfoRow from './InfoRow';

interface TicketInfoCardsProps {
  ticket: TicketDetailsDto;
}

// A date that may be empty (not resolved / not closed yet)
const dateOrDash = (value: string | null | undefined): string => (value ? formatDateTime(value) : '-');

// ---------------------------------------------------------------
// 1) The dates: one slim strip of 4 tiles (sits right under the header)
// ---------------------------------------------------------------
export function TicketDatesStrip({ ticket }: TicketInfoCardsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 1.5,
        flexShrink: 0,
        gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
      }}
    >
      <InfoRow icon={<EventNoteOutlinedIcon fontSize="small" />} label="الإنشاء">
        {dateOrDash(ticket.createdAt)}
      </InfoRow>
      <InfoRow
        icon={<EventAvailableOutlinedIcon fontSize="small" />}
        label="الاستحقاق"
        // danger={ticket.isSlaBreached}
      >
        {dateOrDash(ticket.dueAt)}
      </InfoRow>
      <InfoRow icon={<TaskAltRoundedIcon fontSize="small" />} label="الحل">
        {dateOrDash(ticket.resolveAt)}
      </InfoRow>
      <InfoRow icon={<LockOutlinedIcon fontSize="small" />} label="الإغلاق">
        {dateOrDash(ticket.closedAt)}
      </InfoRow>
    </Box>
  );
}

// ---------------------------------------------------------------
// 2) The linked asset: a compact card with a 2 x 2 grid of tiles
// ---------------------------------------------------------------
export function TicketAssetCard({ ticket }: TicketInfoCardsProps) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, p: 2, flexShrink: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, color: 'text.primary' }}>
        <Box
          sx={{
            width: 30,
            height: 30,
            display: 'grid',
            placeItems: 'center',
            borderRadius: 1.5,
            color: 'userActions.edit.color',
            bgcolor: (t) => alpha(t.palette.primary.main, 0.14),
          }}
        >
          <LaptopMacOutlinedIcon fontSize="small" />
        </Box>
        <Typography sx={{ fontWeight: 'bold' }}>الجهاز المرتبط</Typography>

        {ticket.asset?.assetTag && (
          <Chip
            label={ticket.asset.assetTag}
            size="small"
            variant="outlined"
            sx={{ marginInlineStart: 'auto', fontWeight: 'bold', fontFamily: 'monospace' }}
          />
        )}
      </Box>

      {ticket.asset ? (
        <Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <InfoRow icon={<DevicesOutlinedIcon fontSize="small" />} label="النوع">
            {ticket.asset.typeName}
          </InfoRow>
          <InfoRow icon={<SettingsOutlinedIcon fontSize="small" />} label="الموديل">
            {ticket.asset.model}
          </InfoRow>
          <InfoRow icon={<QrCode2RoundedIcon fontSize="small" />} label="الرقم التسلسلي">
            {ticket.asset.serialNumber}
          </InfoRow>
          <InfoRow icon={<PlaceOutlinedIcon fontSize="small" />} label="الموقع">
            {ticket.asset.location}
          </InfoRow>
        </Box>
      ) : (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          لا يوجد جهاز مرتبط بهذه التذكرة
        </Typography>
      )}
    </Paper>
  );
}

// Default export: both together (in case you still want the old "stacked" use)
export default function TicketInfoCards({ ticket }: TicketInfoCardsProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <TicketDatesStrip ticket={ticket} />
      <TicketAssetCard ticket={ticket} />
    </Box>
  );
}
