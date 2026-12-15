import { Box } from '@mui/material';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import TicketSidePanel from './TicketSidePanel';
import TicketDates from './TicketDates';
import TicketOverview from './TicketOverView';
import TicketAssetCard from './TicketAssetCard';
import TimelineCard from './TimelineCard';
import type { TimelineItem } from './TimelineCard';
// import { enter } from './ticketUi';
import { enter } from '../Types/ticketUi';
import { ticketStatuses } from '../constants/constants';
import { formatDateTime } from '../../../types/Format';
import type {
  TicketAssignmentDto,
  TicketDetailsDto,
  // TicketDto,
  TicketStatusHistoryDto,
} from '../Types/TicketDtos';

// The height taken by things around this page (top bar + paddings of your layout).
// If you still get a page scrollbar, make this number bigger. If there is an empty gap at the bottom, make it smaller.
const PAGE_OFFSET = 92;

// ---------------------------------------------------------------
// STATIC DUMMY DATA - for demonstrating the UI only.
// Delete this and use your real data.
// ---------------------------------------------------------------

// A little printer drawing, only so you can see how the picture looks. Your real one comes from asset.imageUrl
// const printerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180"><rect x="62" y="18" width="116" height="52" rx="6" fill="#e8eef7"/><rect x="28" y="58" width="184" height="84" rx="14" fill="#8aa4c8"/><rect x="54" y="106" width="132" height="56" rx="6" fill="#f4f7fb"/><rect x="70" y="120" width="100" height="6" rx="3" fill="#b7c4d8"/><rect x="70" y="134" width="70" height="6" rx="3" fill="#b7c4d8"/><circle cx="190" cy="80" r="6" fill="#4ade80"/></svg>`;
// const dummyImage = `data:image/svg+xml;utf8,${encodeURIComponent(printerSvg)}`;

const dummyTicket: TicketDetailsDto = {
  ticketId: 5,
  ticketNumber: 'TKT-2026-1005',
  title: 'مشكلة في الطابعة',
  description: 'الطابعة في الطابق الثاني لا تطبع، وتظهر رسالة خطأ في الشاشة عند إرسال أي ملف.',
  employeeName: 'أحمد علي',
  statusId: 3,
  status: 'InProgress',
  priorityId: 3,
  priority: 'High',
  createdAt: '2026-12-08T09:30:00',
  dueAt: '2026-12-12T09:30:00',
  resolveAt: null,
  closedAt: null,
  isSlaBreached: false,
  asset: {
    assetId: 12,
    assetTag: 'PRN-0004',
    typeName: 'Printer',
    model: 'Canon MF231',
    serialNumber: 'SN001236',
    location: 'المكتب الرئيسي',
    // imageUrl: dummyImage, // NOTE: add  imageUrl?: string | null  to the asset type in TicketDtos
  },
};

// The newest first
const dummyAssignments: TicketAssignmentDto[] = [
  { assignmentId: 2, technicianName: 'محمد خليل', assignedAt: '2026-12-09T10:15:00', unassignedAt: null },
  {
    assignmentId: 1,
    technicianName: 'علي حسن',
    assignedAt: '2026-12-08T12:00:00',
    unassignedAt: '2026-12-09T10:10:00',
  },
];

// The newest first
const dummyStatusHistory: TicketStatusHistoryDto[] = [
  {
    historyId: 3,
    fromStatusId: 2,
    toStatusId: 3,
    changedByName: 'محمد خليل',
    changedAt: '2026-12-09T10:40:00',
  },
  {
    historyId: 2,
    fromStatusId: 1,
    toStatusId: 2,
    changedByName: 'مدير النظام',
    changedAt: '2026-12-08T12:00:00',
  },
  {
    historyId: 1,
    fromStatusId: null,
    toStatusId: 1,
    changedByName: 'أحمد علي',
    changedAt: '2026-12-08T09:30:00',
  },
];

// The name of a status from its id
const statusLabel = (id: number | null): string =>
  ticketStatuses.find((item) => item.id === id)?.label ?? '-';
// interface AdminTicketDetailsPageProps {
//   ticket: TicketDto;
//   assiggnments :
// }
// ---------------------------------------------------------------
// Page: this is where you read the id from the url, fetch the ticket and wire the buttons.
// Now everything is fixed so you can see the UI.
//
// Layout on large screens (no page scroll, every card scrolls inside itself if needed):
//   ┌────────┬───────────────────────────┐
//   │        │ 4 date tiles              │
//   │ Side   ├─────────────┬─────────────┤
//   │ panel  │ Description │ Device      │   <- this row is only as tall as its content
//   │ (steps ├─────────────┼─────────────┤
//   │  fill  │ Assignments │ Status log  │   <- takes all the remaining height
//   │  it)   │             │             │
//   └────────┴─────────────┴─────────────┘
// ---------------------------------------------------------------
export default function AdminTicketDetailsPage() {
  // TODO: your logic. Read the ticket id from the url (useParams) and fetch these 3 things from the backend:
  // the ticket, its assignments and its status history
  const ticket = dummyTicket;
  const assignments = dummyAssignments;
  const statusHistory = dummyStatusHistory;

  // The items of the two timelines (just the shape of the text; the first assignment without a "to" date is the current one)
  const assignmentItems: TimelineItem[] = assignments.map((item) => ({
    id: item.assignmentId,
    title: item.technicianName,
    subtitle: `من ${formatDateTime(item.assignedAt)}`,
    time: item.unassignedAt ? `إلى ${formatDateTime(item.unassignedAt)}` : 'حتى الآن',
    highlight: item.unassignedAt === null,
    highlightLabel: 'حاليًا',
  }));

  const historyItems: TimelineItem[] = statusHistory.map((item, index) => ({
    id: item.historyId,
    title:
      item.fromStatusId === null
        ? `إنشاء التذكرة (${statusLabel(item.toStatusId)})`
        : `${statusLabel(item.fromStatusId)} ← ${statusLabel(item.toStatusId)}`,
    subtitle: `بواسطة ${item.changedByName}`,
    time: formatDateTime(item.changedAt),
    highlight: index === 0, // the latest change
    highlightLabel: 'الأحدث',
  }));

  return (
    <Box
      dir="rtl"
      sx={{
        width: '100%',
        display: 'grid',
        gap: 1.5,
        // Fixed to the screen height only on large screens. On small screens the page flows normally.
        height: { lg: `calc(100vh - ${PAGE_OFFSET}px)` },
        minHeight: { lg: 540 },
        gridTemplateColumns: { xs: '1fr', lg: 'repeat(12, minmax(0, 1fr))' },
        gridTemplateRows: { lg: 'minmax(0, 1fr)' },
      }}
    >
      {/* The side panel: narrow and tall */}
      <Box sx={{ gridColumn: { lg: 'span 3' }, minHeight: 0, ...enter(0) }}>
        <TicketSidePanel
          ticket={ticket}
          onBack={() => {}} // TODO: your logic (navigate to the tickets list)
          onAssign={() => {}} // TODO: your logic (open the assign modal)
          onCancelTicket={() => {}} // TODO: your logic
        />
      </Box>

      {/* The main area: its own 2-column grid */}
      <Box
        sx={{
          gridColumn: { lg: 'span 9' },
          minHeight: 0,
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          // row 1: dates | row 2: as tall as its content (max 230px) | row 3: all the rest
          gridTemplateRows: { lg: 'auto fit-content(230px) minmax(0, 1fr)' },
        }}
      >
        {/* Row 1: the dates (full width) */}
        <Box sx={{ gridColumn: { md: '1 / -1' }, ...enter(1) }}>
          <TicketDates ticket={ticket} />
        </Box>

        {/* Row 2: description + device */}
        <Box sx={{ minHeight: 0, ...enter(2) }}>
          <TicketOverview ticket={ticket} />
        </Box>
        <Box sx={{ minHeight: 0, ...enter(3) }}>
          <TicketAssetCard ticket={ticket} />
        </Box>

        {/* Row 3: the two logs (they get the most room, because they hold the most content) */}
        <Box sx={{ minHeight: 0, ...enter(4) }}>
          <TimelineCard
            title="سجل الإسناد"
            tone="secondary"
            icon={<AssignmentIndOutlinedIcon fontSize="small" />}
            items={assignmentItems}
            emptyText="لم تُسند هذه التذكرة لأي فني بعد"
          />
        </Box>
        <Box sx={{ minHeight: 0, ...enter(5) }}>
          <TimelineCard
            title="سجل الحالات"
            tone="success"
            icon={<HistoryRoundedIcon fontSize="small" />}
            items={historyItems}
            emptyText="لا يوجد سجل"
          />
        </Box>
      </Box>
    </Box>
  );
}
