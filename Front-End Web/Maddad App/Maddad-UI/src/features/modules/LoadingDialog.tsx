import { useEffect, useRef, useState } from 'react';
import { Box, CircularProgress, Dialog, DialogContent, Typography } from '@mui/material';

// The dialog stays visible at least this long (in milliseconds), even if the request is very fast
const MIN_VISIBLE_MS = 800;

interface LoadingDialogProps {
  isLoading: boolean; // true = the dialog is shown
  message?: string; // default: جارٍ التحميل...
}

export default function LoadingDialog({ isLoading, message = 'جارٍ التحميل...' }: LoadingDialogProps) {
  // "holding" is true for MIN_VISIBLE_MS after the loading starts, so a fast request is still visible
  const [holding, setHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // When the loading starts: hold the dialog open for MIN_VISIBLE_MS
  useEffect(() => {
    if (!isLoading) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHolding(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHolding(false), MIN_VISIBLE_MS);
  }, [isLoading]);

  // Clear the timer if the component is removed
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    // There is no onClose: the user cannot close it by clicking outside or with Esc.
    // It closes when the loading ends AND the minimum time has passed.
    <Dialog
      open={isLoading || holding}
      dir="rtl"
      maxWidth="xs"
      // Glass style (same as the other dialogs). theme.applyStyles('dark', ...) applies only in dark mode.
      sx={(theme) => ({
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(15, 23, 42, 0.35)',
          backdropFilter: 'blur(6px)',
        },
        '& .MuiDialog-paper': {
          borderRadius: 3,
          backgroundImage: 'none',
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 16px 40px rgba(15, 23, 42, 0.18)',
          ...theme.applyStyles('dark', {
            backgroundColor: 'rgba(24, 28, 36, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
          }),
        },
      })}
    >
      <DialogContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 3,
          py: 2.5,
        }}
        role="status"
      >
        {/* The spinner = a faint full circle (the track) + a rounded green arc that spins on it */}
        <Box sx={{ position: 'relative', display: 'flex' }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={32}
            thickness={5}
            sx={{ color: 'userActions.activate.color', opacity: 0.2 }}
          />
          <CircularProgress
            size={32}
            thickness={5}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              color: 'userActions.activate.color',
              '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
            }}
          />
        </Box>

        <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>{message}</Typography>
      </DialogContent>
    </Dialog>
  );
}
