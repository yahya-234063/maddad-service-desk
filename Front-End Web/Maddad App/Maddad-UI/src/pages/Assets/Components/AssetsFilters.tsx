import {
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import type { FilterOption } from '../Types/Types';
import type { Status } from '../Types/Types';

// The component only shows the filters. The values and the changes are yours (state in the page).
interface AssetsFiltersProps {
  location: number; // 'all' or the selected value
  onLocationChange: (value: number) => void;
  locations?: FilterOption[];

  status: Status;
  onStatusChange: (value: Status) => void;

  AssetTypeId: number;
  AssetTypeIdChange: (value: number) => void;
  AssetTypes?: FilterOption[];

  search: string;
  onSearchChange: (value: string) => void;
}

const selectStyle = {
  minWidth: 160,
  '& .MuiOutlinedInput-root': { borderRadius: '8px' },
};

export default function AssetsFilters({
  location,
  onLocationChange,
  locations = [],

  status,
  onStatusChange,
  AssetTypeId,
  AssetTypeIdChange,
  AssetTypes = [],
  search,
  onSearchChange,
}: AssetsFiltersProps) {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
      {/* Location */}
      <TextField
        select
        size="small"
        value={location}
        onChange={(e) => onLocationChange(Number(e.target.value))}
        sx={selectStyle}
      >
        <MenuItem value={0}>جميع المواقع</MenuItem>

        {locations.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.label}
          </MenuItem>
        ))}
      </TextField>

      {/* Status buttons */}
      <ToggleButtonGroup
        exclusive
        size="small"
        value={status}
        onChange={(_, value: Status) => {
          // clicking the selected button gives null: ignore it
          if (value !== null) onStatusChange(value);
        }}
        sx={{
          '& .MuiToggleButton-root': { px: 2, fontWeight: 'bold', borderRadius: '8px' },
          '& .MuiToggleButton-root.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          },
          '& .MuiToggleButton-root.Mui-selected:hover': { bgcolor: 'primary.dark' },
        }}
      >
        <ToggleButton value="all">الكل</ToggleButton>
        <ToggleButton value={1}>متاحة</ToggleButton>
        <ToggleButton value={2}>مسندة</ToggleButton>
        <ToggleButton value={3}>صيانة</ToggleButton>
        <ToggleButton value={4}>غير نشطة</ToggleButton>
      </ToggleButtonGroup>

      {/* Category */}
      <TextField
        select
        size="small"
        value={AssetTypeId}
        onChange={(e) => AssetTypeIdChange(Number(e.target.value))}
        sx={selectStyle}
      >
        <MenuItem value={0}>جميع الفئات</MenuItem>

        {AssetTypes.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.label}
          </MenuItem>
        ))}
      </TextField>

      {/* Search */}
      <TextField
        placeholder="ابحث باسم الجهاز أو الرقم التسلسلي..."
        size="small"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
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
