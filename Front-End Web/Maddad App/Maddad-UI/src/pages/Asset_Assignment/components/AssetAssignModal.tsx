// ---------------------------------------------------------------------------
// Imports
// ---------------------------------------------------------------------------
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useEffect, useState } from 'react';
import type { UserResponse } from '../../../store/UserSlice';
import type { AssetDto } from '../../Assets/Types/assetDtos';
import { CreateAssign } from '../assignmentSlice';
import { GetUser } from '../../../store/UserSlice';
import { useAppDispatch, useAppSelector } from '../../../app/hook';
import LoadingDialog from '../../../features/modules/LoadingDialog';
import { GetAsset } from '../../Assets/AssetSlice';

interface AssetAssignModalProps {
  open: boolean;
  asset: AssetDto | null;
  onClose: () => void;
}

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
export default function AssetAssignModal({ open, asset, onClose }: AssetAssignModalProps) {
  const [employeeId, setEmployee] = useState<number>(0);

  const dispatch = useAppDispatch();

  // قراءة الحالة من الـ Redux
  const isLoading = useAppSelector((s) => s.assetAssignment.isLoading);
  const serverError = useAppSelector((s) => s.assetAssignment.error);
  const employees: UserResponse[] = useAppSelector((s) => s.user.users);
  const activeEmployees = employees.filter((emp) => emp.isActive);

  useEffect(() => {
    if (open) {
      dispatch(GetUser({ page: 1, pageSize: 50 }));
    }
  }, [dispatch, open]);

  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmployee(0);
    }
  }, [open]);

  const handleAssign = async () => {
    if (employeeId === 0 || !asset) return;

    try {
      await dispatch(
        CreateAssign({
          userId: employeeId,
          assetId: asset.assetId,
        }),
      ).unwrap();

      dispatch(GetAsset({ Page: 1, PageSize: 5 }));

      onClose();
    } catch (err) {
      console.error('Assignment failed:', err);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={isLoading ? undefined : onClose}
        dir="rtl"
        fullWidth
        maxWidth="xs"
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
        {/* ---------- Header ---------- */}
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

          <Typography
            variant="h6"
            sx={{ flex: 1, fontWeight: 'bold', color: 'text.primary', lineHeight: 1.3 }}
          >
            إسناد الجهاز
          </Typography>

          <IconButton
            onClick={onClose}
            disabled={isLoading}
            size="small"
            aria-label="إغلاق"
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {/* ---------- كرت الجهاز ---------- */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 2,
                p: 2,
                borderRadius: 3,
                bgcolor: 'action.hover',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box>
                <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{asset?.assetTag}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {asset?.model}
                </Typography>
              </Box>
            </Box>

            {/* ---------- اختيار الموظف ---------- */}
            <TextField
              select
              required
              label="إسناد إلى"
              size="small"
              value={employeeId}
              onChange={(e) => setEmployee(Number(e.target.value))}
              sx={fieldStyle}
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

            {/* ---------- قواعد الإسناد ---------- */}
            <Box
              sx={{
                display: 'flex',
                gap: 1,
                px: 1.5,
                py: 1.25,
                borderRadius: 2,
                bgcolor: 'statCards.blue.bg',
                color: 'statCards.blue.text',
              }}
            >
              <InfoOutlinedIcon fontSize="small" sx={{ mt: 0.25 }} />
              <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                للجهاز عهدة فعّالة واحدة فقط. يرجى التأكد من اختيار الموظف الصحيح قبل الإسناد.
              </Typography>
            </Box>
          </Box>
        </DialogContent>

        {/* ---------- الأزرار ---------- */}
        <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1.5 }}>
          <Button
            variant="contained"
            disableElevation
            disabled={isLoading || employeeId === 0}
            startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : undefined}
            onClick={handleAssign}
            sx={{ borderRadius: 2, px: 3, py: 1, fontWeight: 'bold' }}
          >
            تأكيد الإسناد
          </Button>

          <Button
            variant="outlined"
            onClick={onClose}
            disabled={isLoading}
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

      {/* ---------- Snackbar للخطأ ---------- */}
      <Snackbar
        open={Boolean(serverError)}
        autoHideDuration={6000}
        // ملاحظة: ستحتاج إلى إضافة Action في الـ Slice لتصفير الخطأ، مثلاً: clearError()
        // onClose={() => dispatch(clearError())}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" dir="rtl">
          {serverError}
        </Alert>
      </Snackbar>

      <LoadingDialog isLoading={isLoading} />
    </>
  );
}
