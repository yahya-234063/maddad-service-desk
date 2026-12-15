import { InputAdornment, MenuItem, Stack, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ticketStatuses } from '../constants/constants';
import type { FilterOption, TicketPriorities, TicketStatus } from '../Types/Types';
import type { TicketFilterValues } from '../Types/TicketDtos';
import { Priorites } from '../Types/Types';
// The component only shows the filters. The values and the changes are yours (state in the page).
interface TicketsFiltersProps {
  filters: TicketFilterValues;
  onChange: (filters: TicketFilterValues) => void; // gets the new values of ALL the filters
  employees?: FilterOption[];
  technicians?: FilterOption[];
}

const selectStyle = {
  minWidth: 160,
  '& .MuiOutlinedInput-root': { borderRadius: '8px' },
};

export default function TicketsFilters({
  filters,
  onChange,
  employees = [],
  technicians = [],
}: TicketsFiltersProps) {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
      {/* Search */}
      {/* Status */}
      <TextField
        select
        size="small"
        value={filters.statusId}
        onChange={(e) => onChange({ ...filters, statusId: Number(e.target.value) as TicketStatus })}
        sx={selectStyle}
      >
        <MenuItem value={0}>جميع الحالات</MenuItem>
        {ticketStatuses.map((status) => (
          <MenuItem key={status.id} value={status.id}>
            {status.label}
          </MenuItem>
        ))}
      </TextField>
      {/* Priority */}
      <TextField
        select
        size="small"
        value={filters.PriorityId}
        onChange={(e) => onChange({ ...filters, PriorityId: Number(e.target.value) as TicketPriorities })}
        sx={selectStyle}
      >
        <MenuItem value={Priorites.all}>جميع الأولويات</MenuItem>
        <MenuItem value={Priorites.low}>{'منخفضة'}</MenuItem>
        <MenuItem value={Priorites.Meduim}>{'متوسط'}</MenuItem>
        <MenuItem value={Priorites.High}>{'عالية'}</MenuItem>
      </TextField>
      {/* Employee */}
      <TextField
        select
        size="small"
        value={filters.employeeId}
        onChange={(e) => onChange({ ...filters, employeeId: Number(e.target.value) })}
        sx={selectStyle}
      >
        <MenuItem value={0}>جميع الموظفين</MenuItem>
        {employees.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.label}
          </MenuItem>
        ))}
      </TextField>
      {/* Technician */}
      <TextField
        select
        size="small"
        value={filters.technicianId}
        onChange={(e) => onChange({ ...filters, technicianId: Number(e.target.value) })}
        sx={selectStyle}
      >
        <MenuItem value={0}>جميع التقنيين</MenuItem>
        {technicians.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        size="small"
        value={filters.isSlaBreached === undefined ? 'all' : filters.isSlaBreached ? 'breached' : 'normal'}
        onChange={(e) => {
          const val = e.target.value;
          onChange({
            ...filters,
            isSlaBreached: val === 'all' ? undefined : val === 'breached',
          });
        }}
        sx={selectStyle}
      >
        <MenuItem value="all"> ALL SLA</MenuItem>
        <MenuItem value="breached" sx={{ color: 'error.main' }}>
          متأخرة فقط
        </MenuItem>
        <MenuItem value="normal">في وقتها فقط</MenuItem>
      </TextField>
      <TextField
        placeholder="ابحث بالرقم أو الموضوع..."
        size="small"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        sx={{ flex: 1, minWidth: 220, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
    </Stack>
  );
}
