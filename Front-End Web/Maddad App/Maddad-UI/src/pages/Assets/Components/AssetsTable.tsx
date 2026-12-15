// import { Tooltip, IconButton } from '@mui/material';
import {
  Box,
  Button,
  Chip,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  MenuItem,
  TextField,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
// import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { Person2Outlined } from '@mui/icons-material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import type { AssetStatus } from '../Types/Types';
import type { AssetDto } from '../Types/assetDtos';
interface AssetsTableProps {
  assets: AssetDto[];
  onView: (asset: AssetDto) => void;
  onEdit: (asset: AssetDto) => void;
  onAssign: (asset: AssetDto) => void;
  onManageAssignment: (asset: AssetDto) => void;

  page: number;
  pageSize: number;
  pageCount: number;
  from: number;
  to: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}
// export type AssetStatus = 'Available' | 'In Maintenance' | 'In Use' | 'Retired';

// Status chip: the text + colors. The colors are paths to theme.ts,
// so they change automatically between light and dark mode.
const statusStyles: Record<AssetStatus, { label: string; bg: string; color: string }> = {
  Available: {
    label: 'متاح',
    bg: 'assetStatus.available.bg',
    color: 'assetStatus.available.color',
  },
  InUse: { label: 'مسند', bg: 'assetStatus.inUse.bg', color: 'assetStatus.inUse.color' },
  InMaintenance: {
    label: 'تحت الصيانة',
    bg: 'assetStatus.maintenance.bg',
    color: 'assetStatus.maintenance.color',
  },
  Retired: {
    label: 'تالف/متقاعد',
    bg: 'assetStatus.retired.bg',
    color: 'assetStatus.retired.color',
  },
};

export default function AssetsTable({
  assets,
  onView,
  onEdit,
  onAssign,
  onManageAssignment,
  page,
  pageCount,
  from,
  to,
  total,
  pageSize,
  onPageSizeChange,
  onPageChange,
}: AssetsTableProps) {
  return (
    // dir="rtl" makes the table read from right to left
    <Box dir="rtl">
      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 400 }}>
          <Table
            stickyHeader
            sx={{
              // إزالة الخطوط العمودية تماماً (الافتراضي في MUI)
              // والاكتفاء بخطوط أفقية خفيفة جداً بين الصفوف
              '& .MuiTableCell-root': {
                borderBottom: '1px solid',
                borderBottomColor: 'divider',
                py: 1.5, // زيادة المساحة العلوية والسفلية قليلاً لراحة العين
              },
              // تمييز رأس الجدول (Header) بخط سفلي أوضح قليلاً
              '& .MuiTableCell-head': {
                borderBottom: '2px solid',
                borderBottomColor: 'divider',
                backgroundColor: 'tableHeader.bg', // تأكد أن لون الهيدر مختلف عن الصفوف
              },
            }}
          >
            <TableHead
              sx={{
                bgcolor: 'tableHeader.bg',
                '& .MuiTableCell-head': { color: 'tableHeader.text', fontWeight: 'bold' },
              }}
            >
              <TableRow>
                <TableCell align="right">رقم الاصل </TableCell>
                <TableCell align="right">الرقم التسلسلي</TableCell>
                <TableCell align="center">الفئة</TableCell>
                <TableCell align="center">الماركة / الطراز</TableCell>
                <TableCell align="center">المسند إليه</TableCell>
                <TableCell align="center">الموقع</TableCell>
                <TableCell align="center">الحالة</TableCell>
                <TableCell align="center">إجراءات</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.assetId} hover>
                  <TableCell align="right">{asset.assetTag}</TableCell>
                  <TableCell align="right">{asset.serialNumber}</TableCell>
                  <TableCell align="center">{asset.assetTypeName}</TableCell>
                  <TableCell align="center">{asset.model}</TableCell>
                  <TableCell align="center">{asset.assignTo}</TableCell>
                  <TableCell align="center">{asset.locationName}</TableCell>

                  {/* Status */}
                  <TableCell align="center">
                    <Chip
                      icon={<FiberManualRecordIcon />}
                      label={statusStyles[asset.status]?.label || asset.status}
                      size="small"
                      sx={{
                        fontWeight: 'bold',
                        bgcolor: statusStyles[asset.status]?.bg || 'action.selected',
                        color: statusStyles[asset.status]?.color || 'text.primary',
                        '& .MuiIcon-root': { fontSize: 10 },
                      }}
                    />
                  </TableCell>

                  {/* Actions: view - edit - assign / manage assignment */}
                  {/* Actions: view - edit - assign / manage assignment */}
                  <TableCell align="center">
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'start', // توسيط الأزرار
                        alignItems: 'center',
                        flexWrap: 'wrap', // في حال كانت الشاشة صغيرة
                        gap: 1, // مسافة مريحة بين الأزرار
                      }}
                    >
                      {/* 1. زر عرض (أزرق سماوي مفرغ) */}
                      <Button
                        size="small"
                        variant="outlined"
                        color="info"
                        startIcon={<VisibilityOutlinedIcon fontSize="small" />}
                        onClick={() => onView(asset)}
                        sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}
                      >
                        عرض
                      </Button>

                      {/* 2. زر تعديل (أزرق أساسي مفرغ) */}
                      <Button
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<EditOutlinedIcon fontSize="small" />}
                        onClick={() => onEdit(asset)}
                        sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}
                      >
                        تعديل
                      </Button>

                      {/* 3. زر إسناد (أخضر ممتلئ - الإجراء الأهم) */}
                      {asset.status === 'Available' && (
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          disableElevation
                          startIcon={<Person2Outlined fontSize="small" />}
                          onClick={() => onAssign(asset)}
                          sx={{
                            borderRadius: 2,
                            whiteSpace: 'nowrap',
                            color: 'white', // لضمان وضوح النص على الأخضر
                          }}
                        >
                          إسناد
                        </Button>
                      )}

                      {/* 4. زر إدارة الإسناد (برتقالي مفرغ أو ممتلئ) */}
                      {asset.status === 'InUse' && (
                        <Button
                          size="small"
                          variant="outlined"
                          color="warning" // لون برتقالي يعبر عن الإدارة
                          endIcon={<KeyboardArrowDownIcon fontSize="small" />}
                          onClick={() => onManageAssignment(asset)}
                          sx={{ borderRadius: 2, whiteSpace: 'nowrap' }}
                        >
                          إدارة الإسناد
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer: pagination on the right, summary text on the left */}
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
            count={pageCount}
            page={page}
            shape="rounded"
            color="primary"
            onChange={(_, value) => onPageChange(value)}
          />

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            عرض {from} إلى {to} من {total} جهاز
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">عدد الصفوف:</Typography>
            <TextField
              select
              size="small"
              value={pageSize}
              sx={{ minWidth: 80, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
              onChange={(e) => {
                onPageSizeChange(Number(e.target.value));
                onPageChange(1);
              }}
            >
              <MenuItem value={3}>3</MenuItem>
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </TextField>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
