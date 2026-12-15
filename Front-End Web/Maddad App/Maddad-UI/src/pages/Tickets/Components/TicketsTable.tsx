import {
  Box,
  Button,
  Chip,
  MenuItem,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import { ticketPriorities, ticketStatuses } from '../constants/constants';
import type { TicketDto } from '../Types/TicketDtos';

interface TicketsTableProps {
  tickets: TicketDto[];
  onView: (ticketId: number) => void;
  onAssign: (ticketId: number) => void;

  pagination: {
    page: number;
    pageCount: number;
    from: number;
    to: number;
    total: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
  };
}

export default function TicketsTable({ tickets, onView, onAssign, pagination }: TicketsTableProps) {
  return (
    // dir="rtl" makes the table read from right to left
    <Box dir="rtl">
      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead
              sx={{
                bgcolor: 'tableHeader.bg',
                '& .MuiTableCell-head': { color: 'tableHeader.text', fontWeight: 'bold' },
              }}
            >
              <TableRow>
                <TableCell align="right">#</TableCell>
                <TableCell align="right">الموضوع</TableCell>
                <TableCell align="center">الموظف</TableCell>
                <TableCell align="center">التقني</TableCell>
                <TableCell align="center">الأولوية</TableCell>
                <TableCell align="center">الحالة</TableCell>
                <TableCell align="center">تاريخ الإنشاء</TableCell>
                <TableCell align="center">الإجراءات</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {tickets.map((ticket) => {
                const status = ticketStatuses.find((item) => item.id === ticket.statusId);
                const priority = ticketPriorities.find((item) => item.id === ticket.priorityId);

                return (
                  <TableRow key={ticket.ticketId} hover>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                      {ticket.ticketNumber}
                    </TableCell>
                    <TableCell align="right">{ticket.title}</TableCell>
                    <TableCell align="center">{ticket.employeeName}</TableCell>
                    <TableCell align="center">{ticket.technicianName ?? '-'}</TableCell>

                    {/* Priority */}
                    <TableCell align="center">
                      <Chip
                        label={priority?.label ?? `ID: ${ticket.priorityId}`}
                        size="small"
                        sx={{
                          fontWeight: 'bold',
                          bgcolor: priority?.bg ?? 'action.hover',
                          color: priority?.color ?? 'text.primary',
                        }}
                      />
                    </TableCell>

                    {/* Status */}
                    <TableCell align="center">
                      <Chip
                        label={status?.label ?? '-'}
                        size="small"
                        sx={{ fontWeight: 'bold', bgcolor: status?.bg, color: status?.color }}
                      />
                    </TableCell>

                    {/* Created date (date part only) */}
                    <TableCell align="center">{ticket.createdAt.slice(0, 10)}</TableCell>

                    {/* Actions: view + assign (only when the ticket is open) */}
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<VisibilityOutlinedIcon />}
                          onClick={() => onView(ticket.ticketId)}
                          sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}
                        >
                          عرض
                        </Button>

                        {/* Which button shows for which status (change it with your own logic if needed) */}
                        {ticket.statusId === 1 && (
                          <Button
                            size="small"
                            variant="contained"
                            disableElevation
                            startIcon={<PersonOutlineIcon />}
                            onClick={() => onAssign(ticket.ticketId)}
                            sx={{
                              borderRadius: 2,
                              whiteSpace: 'nowrap',
                              bgcolor: 'userActions.edit.bg',
                              color: 'userActions.edit.color',
                              '&:hover': { bgcolor: 'userActions.edit.bg', opacity: 0.85 },
                            }}
                          >
                            إسناد
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer: pagination on the right, page size + summary text on the left */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            px: 2,
            py: 1.5,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Pagination
            count={pagination.pageCount}
            page={pagination.page}
            shape="rounded"
            color="primary"
            onChange={(_, value) => pagination.onPageChange(value)}
          />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                عدد الصفوف:
              </Typography>
              <TextField
                select
                size="small"
                value={pagination.pageSize}
                onChange={(e) => pagination.onPageSizeChange(Number(e.target.value))}
                sx={{ minWidth: 80, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
              >
                <MenuItem value={3}>3</MenuItem>
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={20}>20</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </TextField>
            </Box>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              عرض {pagination.from} إلى {pagination.to} من {pagination.total} تذكرة
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
