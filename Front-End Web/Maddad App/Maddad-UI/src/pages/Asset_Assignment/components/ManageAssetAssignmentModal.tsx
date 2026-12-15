import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import type { UserResponse } from '../../../store/UserSlice';
import { useAppDispatch, useAppSelector } from '../../../app/hook';
import { GetUser } from '../../../store/UserSlice';
import { TransferAssign } from '../assignmentSlice';
import type { AssetDto } from '../../Assets/Types/assetDtos';
// import { GetAssetAssignHistory } from '../assignmentSlice';
import { GetAsset } from '../../Assets/AssetSlice';
import { ReturnAssign } from '../assignmentSlice';
import { AssetReturnStatus, type AssetReturnStatusType } from '../types/AsseignmentTypes';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type Tab = 'return' | 'transfer';

interface ManageAssignedAssetModalProps {
  open: boolean;
  onClose: () => void;
  currentEmployee?: string;
  selectedAsset: AssetDto | null;
}

// ---------------------------------------------------------------------------
// Dummy data (UI only). Replace it with your real data later.
// ---------------------------------------------------------------------------

const returnStatusOptions = [
  { value: AssetReturnStatus.Available, label: 'متاح (Available)' },
  { value: AssetReturnStatus.InMaintenance, label: 'تحت الصيانة (In Maintenance)' },
];

// ---------------------------------------------------------------------------
// Texts and colors of each tab. The colors are paths to theme.ts,
// so they follow light / dark mode.
// ---------------------------------------------------------------------------
const tabContent: Record<Tab, { note: string; confirm: string; noteBg: string; noteText: string }> = {
  return: {
    note: 'ملاحظة: الإرجاع سيغلق العهدة الحالية للموظف.',
    confirm: 'تأكيد الإرجاع',
    noteBg: 'statCards.blue.bg',
    noteText: 'statCards.blue.text',
  },
  transfer: {
    note: 'ملاحظة: النقل سيغلق عهدة الموظف الحالي ويفتح عهدة جديدة للموظف الجديد.',
    confirm: 'تأكيد النقل',
    noteBg: 'statCards.orange.bg',
    noteText: 'statCards.orange.text',
  },
};

// Style shared by the selects (semi-transparent so the glass shows through)
const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    backgroundColor: 'action.hover',
    '& fieldset': { borderColor: 'divider' },
  },
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ManageAssignedAssetModal({
  open,
  onClose,
  currentEmployee = '',
  selectedAsset,
}: ManageAssignedAssetModalProps) {
  const dispatch = useAppDispatch();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number>(0);
  const employees: UserResponse[] = useAppSelector((s) => s.user.users);
  const activeEmployees = employees.filter((emp) => emp.isActive);
  const [newStatusAfterReturn, setNewStatusAfterReturn] = useState<AssetReturnStatusType>(1);
  useEffect(() => {
    dispatch(GetUser({ page: 1, pageSize: 20 }));
  }, [dispatch]);

  const handleTransfer = async () => {
    if (currentEmployee == '' || !selectedAsset) return;
    try {
      await dispatch(
        TransferAssign({ newUserId: selectedEmployeeId, assetId: selectedAsset.assetId }),
      ).unwrap();
      await dispatch(GetAsset({ Page: 1, PageSize: 5 })).unwrap();

      onClose();
    } catch (err) {
      console.error('Transfer failed:', err);
    }
  };

  const handleReturn = async () => {
    if (currentEmployee == '' || !selectedAsset) return;

    try {
      await dispatch(
        ReturnAssign({ assetId: selectedAsset.assetId, newAssetStatusId: newStatusAfterReturn }),
      ).unwrap();
      await dispatch(GetAsset({ Page: 1, PageSize: 5 })).unwrap();

      onClose();
    } catch (err) {
      console.error('Transfer failed:', err);
    }
  };
  const [tab, setTab] = useState<Tab>('return');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir="rtl"
      fullWidth
      maxWidth="xs"
      slotProps={{ transition: { onExited: () => setTab('return') } }}
      sx={(theme) => ({
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(15, 23, 42, 0.35)',
          backdropFilter: 'blur(6px)',
        },
        '& .MuiDialog-paper': {
          borderRadius: 4,
          backgroundImage: 'none',
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 24px 64px rgba(15, 23, 42, 0.18)',
          ...theme.applyStyles('dark', {
            backgroundColor: 'rgba(24, 28, 36, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
          }),
        },
      })}
    >
      {/* ---------- Header: icon + title + close ---------- */}
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pt: 3 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'userActions.edit.bg',
            color: 'userActions.edit.color',
          }}
        >
          <SwapHorizRoundedIcon />
        </Box>

        <Typography variant="h6" sx={{ flex: 1, fontWeight: 'bold', color: 'text.primary', lineHeight: 1.3 }}>
          إدارة الجهاز المسند
        </Typography>

        <IconButton onClick={onClose} size="small" aria-label="إغلاق" sx={{ color: 'text.secondary' }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* ---------- Current status + current employee ---------- */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              p: 2,
              borderRadius: 3,
              bgcolor: 'action.hover',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                الموظف الحالي
              </Typography>
              <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{currentEmployee}</Typography>
            </Box>

            <Chip
              label="مسند حالياً"
              size="small"
              sx={{
                fontWeight: 'bold',
                bgcolor: 'userStatus.active.bg',
                color: 'userStatus.active.color',
              }}
            />
          </Box>

          {/* ---------- The two tabs ---------- */}
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={tab}
            onChange={(_, value: Tab | null) => {
              // clicking the selected button gives null: ignore it
              if (value !== null) setTab(value);
            }}
            sx={{
              '& .MuiToggleButton-root': { py: 1, fontWeight: 'bold', borderRadius: 2 },
              '& .MuiToggleButton-root.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
              },
              '& .MuiToggleButton-root.Mui-selected:hover': { bgcolor: 'primary.dark' },
            }}
          >
            <ToggleButton value="return">إرجاع الجهاز</ToggleButton>
            <ToggleButton value="transfer">نقل الجهاز</ToggleButton>
          </ToggleButtonGroup>

          {/* ---------- The select of the selected tab (the key resets it when the tab changes) ---------- */}
          {tab === 'return' ? (
            <TextField
              key="return"
              select
              label="حالة الجهاز بعد الإرجاع"
              size="small"
              defaultValue="Available"
              value={newStatusAfterReturn}
              onChange={(e) => {
                setNewStatusAfterReturn(Number(e.target.value) as AssetReturnStatusType);
              }}
              sx={fieldStyle}
            >
              {returnStatusOptions.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </TextField>
          ) : (
            <TextField
              key="transfer"
              select
              label="الموظف الجديد"
              size="small"
              defaultValue={0}
              sx={fieldStyle}
              value={selectedEmployeeId}
              onChange={(e) => setSelectedEmployeeId(Number(e.target.value))}
            >
              <MenuItem value={0} disabled>
                اختر الموظف
              </MenuItem>
              {activeEmployees.map((item) => (
                <MenuItem key={item.userID} value={item.userID}>
                  {item.fullName}
                </MenuItem>
              ))}
            </TextField>
          )}

          {/* ---------- The note of the selected tab ---------- */}
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              px: 1.5,
              py: 1.25,
              borderRadius: 2,
              bgcolor: tabContent[tab].noteBg,
              color: tabContent[tab].noteText,
            }}
          >
            <InfoOutlinedIcon fontSize="small" sx={{ mt: 0.25 }} />
            <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
              {tabContent[tab].note}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      {/* ---------- Buttons ---------- */}
      <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1.5 }}>
        <Button
          variant="contained"
          disableElevation
          onClick={() => {
            if (tab == 'transfer') {
              handleTransfer();
            } else {
              handleReturn();
            }
          }}
          sx={{ borderRadius: 2, px: 3, py: 1, fontWeight: 'bold' }}
        >
          {tabContent[tab].confirm}
        </Button>

        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            fontWeight: 'bold',
            color: 'text.primary',
            borderColor: 'divider',
            '&:hover': { borderColor: 'text.secondary', bgcolor: 'action.hover' },
          }}
        >
          إلغاء
        </Button>
      </DialogActions>
    </Dialog>
  );
}
