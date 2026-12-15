import { Box, Button, Stack } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import StateCard from '../User/components/StateCard';

import TicketsFilters from './Components/TicketsFilters';
import TicketsTable from './Components/TicketsTable';
// import type { Ticket } from './Components/TicketsTable';
import type { FilterOption } from './Types/Types';
import type { TicketDto, TicketFilterValues } from './Types/TicketDtos';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hook';
import { GetTicket } from './TicketSlice';
import { GetUser } from '../../store/UserSlice';
import type { UserResponse } from '../../store/UserSlice';
import AssignTicketModal from './Components/AssignTicketModal';
import { useNavigate } from 'react-router-dom';
// ---------------------------------------------------------------
// STATIC DUMMY DATA - for demonstrating the UI only.
// Delete this and use your real data.
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// Page: this is where your state, API calls and handlers go.
// Now every value is fixed and every handler is empty, so you can see the UI.
// ---------------------------------------------------------------
export default function AdminTicketsPage() {
  const ticket = useAppSelector((s) => s.ticket.ticket);
  const users = useAppSelector((s) => s.user.users);
  const [openAssignModal, setOpenAssignModal] = useState<boolean>(false);
  const [selectedTickeId, setSelectedTicketId] = useState<number>();
  const navigate = useNavigate();
  const [filters, setFilter] = useState<TicketFilterValues>({
    search: '',
    statusId: 0,

    PriorityId: 0,
    employeeId: 0,
    technicianId: 0,
    isSlaBreached: false,
  });

  interface paginationProps {
    page: number;
    totalCount: number;
    from: number;
    to: number;
    totalPages: number;
    pageSize: number;
    setPage: (page: number) => void;
    setPageSize: (pageSize: number) => void;
  }
  const [pagination, setPagination] = useState<paginationProps>({
    page: 1,
    totalCount: 5,
    from: 1,
    to: 2,
    totalPages: 10,
    pageSize: 5,
    setPage: (page) => {
      setPagination((prev) => ({ ...prev, page }));
    },
    setPageSize: (pageSize) => {
      setPagination((prev) => ({ ...prev, pageSize, page: 1 }));
    },
  });

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(
      GetTicket({
        page: pagination.page,

        pageSize: pagination.pageSize,

        search: filters.search,
        priorityId: filters.PriorityId === 0 ? undefined : filters.PriorityId,
        employeeId: filters.employeeId === 0 ? undefined : filters.employeeId,
        technicianId: filters.technicianId === 0 ? undefined : filters.technicianId,
        isSlaBreached: filters.isSlaBreached,
        statusId: filters.statusId === 0 ? undefined : filters.statusId,
      }),
    );
  }, [dispatch, pagination, filters]);

  useEffect(() => {
    dispatch(GetUser({ page: 1, pageSize: 200 }));
  }, [dispatch]);

  const technicianOptions: FilterOption[] = users
    .filter((u: UserResponse) => u.roleName === 'Technician')
    .map((u: UserResponse) => ({ value: u.userID, label: u.fullName }));

  const employeeOptions: FilterOption[] = users
    .filter((u: UserResponse) => u.roleName === 'Employee')
    .map((u: UserResponse) => ({ value: u.userID, label: u.fullName }));

  const selectedTicketObj = ticket.find((t: TicketDto) => t.ticketId === selectedTickeId);

  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {/* Title + create button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'end',
        }}
      >
        <Button
          variant="contained"
          endIcon={<AddRoundedIcon />}
          onClick={() => {}} // TODO: your logic (open the create form)
          sx={{
            borderRadius: 2,
            fontWeight: 'bold',
            mt: 3,
            width: '145px',
          }}
        >
          إنشاء تذكرة جديدة
        </Button>
      </Box>
      {/* The numbers (static now: they should come grouped from the backend) */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="إجمالي التذاكر"
            value={25}
            icon={<ConfirmationNumberOutlinedIcon fontSize="inherit" />}
            colorVariant="purple"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="مفتوحة"
            value={5}
            icon={<ErrorOutlineRoundedIcon fontSize="inherit" />}
            colorVariant="orange"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="قيد المعالجة"
            value={8}
            icon={<AccessTimeRoundedIcon fontSize="inherit" />}
            colorVariant="blue"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="مغلقة"
            value={12}
            icon={<CheckCircleOutlineRoundedIcon fontSize="inherit" />}
            colorVariant="green"
          />
        </Box>
      </Box>
      {/* Filters */}
      <TicketsFilters
        filters={filters}
        onChange={(newFilters) => {
          setFilter(newFilters);
          setPagination((prev) => ({ ...prev, page: 1 }));
        }} // TODO: your logic (save the filters, go back to page 1)
        employees={employeeOptions} // TODO: your real options
        technicians={technicianOptions} // TODO: your real options
      />
      <AssignTicketModal
        open={openAssignModal}
        ticket={selectedTicketObj ?? null}
        onClose={() => {
          setOpenAssignModal(false);
        }}
        technicians={technicianOptions} // TODO: your real options
      />
      {/* Table + pagination */}
      <TicketsTable
        tickets={ticket}
        onView={(ticketId) => {
          setSelectedTicketId(ticketId);
          navigate(`/dashboard/manageTicket/${ticketId}`);
        }}
        onAssign={(ticketId) => {
          setSelectedTicketId(ticketId);
          setOpenAssignModal(true);
        }}
        pagination={{
          page: pagination.page,
          pageCount: pagination.totalPages,
          from: (pagination.page - 1) * pagination.pageSize + 1,
          to: Math.min(pagination.page * pagination.pageSize, pagination.totalCount),
          total: pagination.totalCount,
          pageSize: pagination.pageSize,
          onPageChange: pagination.setPage,
          onPageSizeChange: pagination.setPageSize,
        }}
      />
    </Stack>
  );
}
