import type { ReactNode } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import AlternateEmailRoundedIcon from '@mui/icons-material/AlternateEmailRounded';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

// The data we show (same shape the backend returns for a user)
export interface UserDetails {
  userID: number;
  userName: string;
  fullName: string;
  roleName: string;
  isActive: boolean;
  createdAt: string;
}

interface UserDetailsDialogProps {
  openView: boolean;
  user: UserDetails | null;
  isLoading?: boolean; // optional: shows a spinner while the user is being fetched
  onClose: () => void;
}

interface InfoRowProps {
  icon: ReactNode;
  label: string;
  value: string;
}

// One row inside the info panel: icon + label on the right, value on the left
function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5 }}>
      <Box sx={{ display: 'flex', color: 'text.secondary' }}>{icon}</Box>
      <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
        {value}
      </Typography>
    </Box>
  );
}

export default function UserDetailsDialog({
  openView,
  user,
  isLoading = false,
  onClose,
}: UserDetailsDialogProps) {
  return (
    <Dialog
      open={openView}
      onClose={onClose}
      dir="rtl"
      fullWidth
      maxWidth="xs"
      // Glass style (same as ConfirmDialog). theme.applyStyles('dark', ...) applies only in dark mode.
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
      <DialogContent sx={{ pt: 5, pb: 2 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          user && (
            <>
              {/* Header: avatar + name + status */}
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                {/* Avatar: soft ring + solid circle + status dot */}
                <Box sx={{ position: 'relative', width: 96, height: 96, mx: 'auto', mb: 2 }}>
                  <Box
                    sx={{
                      width: 96,
                      height: 96,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'userActions.edit.bg',
                    }}
                  >
                    <Box
                      sx={{
                        width: 68,
                        height: 68,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'userActions.edit.color',
                        color: 'background.paper',
                      }}
                    >
                      <PersonRoundedIcon sx={{ fontSize: 40 }} />
                    </Box>
                  </Box>

                  {/* Small dot: green when active, gray when inactive */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 4,
                      left: 4,
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      border: 3,
                      borderColor: 'background.paper',
                      bgcolor: user.isActive
                        ? 'userStatus.active.color'
                        : 'userStatus.inactive.color',
                    }}
                  />
                </Box>

                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', letterSpacing: 1, display: 'block' }}
                >
                  مستخدم النظام
                </Typography>

                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                  {user.fullName}
                </Typography>

                <Chip
                  label={user.isActive ? 'نشط' : 'غير نشط'}
                  size="small"
                  sx={{
                    mt: 1,
                    fontWeight: 'bold',
                    bgcolor: user.isActive ? 'userStatus.active.bg' : 'userStatus.inactive.bg',
                    color: user.isActive ? 'userStatus.active.color' : 'userStatus.inactive.color',
                  }}
                />
              </Box>

              {/* Info panel */}
              <Stack
                divider={<Divider flexItem />}
                sx={{ bgcolor: 'action.hover', borderRadius: 3, px: 2 }}
              >
                <InfoRow
                  icon={<BadgeOutlinedIcon fontSize="small" />}
                  label="رقم المستخدم"
                  value={`#${user.userID}`}
                />
                <InfoRow
                  icon={<AlternateEmailRoundedIcon fontSize="small" />}
                  label="اسم المستخدم"
                  value={user.userName}
                />
                <InfoRow
                  icon={<AdminPanelSettingsOutlinedIcon fontSize="small" />}
                  label="الدور"
                  value={user.roleName}
                />
                <InfoRow
                  icon={<CalendarMonthOutlinedIcon fontSize="small" />}
                  label="تاريخ الإنشاء"
                  value={user.createdAt.slice(0, 10)}
                />
              </Stack>
            </>
          )
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 1.5 }}>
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
          إغلاق
        </Button>
      </DialogActions>
    </Dialog>
  );
}
