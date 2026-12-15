import { Box, Button, Dialog, DialogActions, DialogContent, Typography } from '@mui/material';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string | null;
  confirmText?: string; // default: تأكيد
  cancelText?: string; // default: إلغاء
  confirmColor?: 'primary' | 'error' | 'success'; // default: primary
  showCancel?: boolean; // default: true (use false for info-only dialogs)
  onConfirm: () => void;
  onClose: () => void;
}

// Icon for each type (error = warning, success = check, primary = info)
const icons = {
  error: WarningAmberRoundedIcon,
  success: CheckCircleOutlineRoundedIcon,
  primary: InfoOutlinedIcon,
};

// Colors for each type. The values are paths to the colors in theme.ts,
// so they change automatically between light and dark mode.
const typeColors = {
  error: { bg: 'userActions.deactivate.bg', color: 'userActions.deactivate.color' },
  success: { bg: 'userActions.activate.bg', color: 'userActions.activate.color' },
  primary: { bg: 'userActions.edit.bg', color: 'userActions.edit.color' },
};

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = 'تأكيد',
  cancelText = 'إلغاء',
  confirmColor = 'primary',
  showCancel = true,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const Icon = icons[confirmColor];
  const colors = typeColors[confirmColor];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir="rtl"
      fullWidth
      maxWidth="xs"
      // Glass style. theme.applyStyles('dark', ...) applies the values only in dark mode.
      sx={(theme) => ({
        // Blurred dark layer behind the dialog
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(15, 23, 42, 0.35)',
          backdropFilter: 'blur(6px)',
        },
        // The dialog itself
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
      <DialogContent sx={{ textAlign: 'center', pt: 5, pb: 2 }}>
        {/* Icon: soft outer ring + solid inner circle */}
        <Box
          sx={{
            width: 88,
            height: 88,
            mx: 'auto',
            mb: 2.5,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: colors.bg,
          }}
        >
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: colors.color,
              color: 'background.paper',
            }}
          >
            <Icon sx={{ fontSize: 30 }} />
          </Box>
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: 'text.primary' }}>
          {title}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
          {message}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 1.5, gap: 1.5 }}>
        {/* Confirm: solid color from the theme, text color follows the background */}
        <Button
          fullWidth
          variant="contained"
          disableElevation
          onClick={onConfirm}
          sx={{
            py: 1.1,
            borderRadius: 2.5,
            fontWeight: 'bold',
            bgcolor: colors.color,
            color: 'background.paper',
            '&:hover': { bgcolor: colors.color, opacity: 0.9 },
          }}
        >
          {confirmText}
        </Button>

        {showCancel && (
          <Button
            fullWidth
            variant="outlined"
            onClick={onClose}
            sx={{
              py: 1.1,
              borderRadius: 2.5,
              fontWeight: 'bold',
              color: 'text.primary',
              borderColor: 'divider',
              '&:hover': { borderColor: 'text.secondary', bgcolor: 'action.hover' },
            }}
          >
            {cancelText}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
