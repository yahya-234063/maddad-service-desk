import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Avatar,
  IconButton,
  InputAdornment,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SaveIcon from '@mui/icons-material/Save';
import PersonIcon from '@mui/icons-material/Person';
import { useAppDispatch } from '../../../app/hook';
import { CreateUser, UpdateUser } from '../../../store/UserSlice';

import type { UserDetails } from './UserDetailsDialog';
// import { UserDetailsDialog } from './UserDetailsDialog';
import { ROLES } from '../../../constants/role';

interface Props {
  open: boolean;
  onClose: () => void;
  mode?: 'add' | 'edit';
  user?: UserDetails | null;
}

interface FormState {
  fullName: string;
  userName: string;
  passwordHash: string;
  roleId: number;
}

type FormErrors = Partial<Record<'fullName' | 'userName' | 'passwordHash', string>>;

const EMPTY_DTO: FormState = {
  fullName: '',
  userName: '',
  passwordHash: '',
  roleId: ROLES.Employee,
};

export default function AddUserModal({ open, onClose, mode = 'add', user }: Props) {
  const dispatch = useAppDispatch();
  const isEdit = mode === 'edit';

  const [dto, setDto] = useState<FormState>(EMPTY_DTO);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDto({
      ...EMPTY_DTO,
      fullName: isEdit && user ? user.fullName : '',
      userName: isEdit && user ? user.userName : '',
    });
    setErrors({});
    setShowPassword(false);
  }, [open, isEdit, user]);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!dto.fullName.trim()) e.fullName = 'الاسم الكامل مطلوب';
    if (!dto.userName.trim()) e.userName = 'اسم المستخدم مطلوب';
    if (!isEdit && !dto.passwordHash) e.passwordHash = 'كلمة المرور مطلوبة';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      if (isEdit) {
        if (!user) return;
        await dispatch(
          UpdateUser({
            id: user.userID,
            data: {
              userName: dto.userName.trim(),
              fullName: dto.fullName.trim(),
            },
          }),
        ).unwrap();
      } else {
        await dispatch(
          CreateUser({
            ...dto,
            userName: dto.userName.trim(),
            fullName: dto.fullName.trim(),
          }),
        ).unwrap();
      }
      onClose();
    } catch {
      // الخطأ بيظهر بالـ Snackbar بالصفحة (من الـ slice)، فما منكرره هون
    } finally {
      setSaving(false);
    }
  };

  // ما بيسكّر وهو عم يحفظ
  const handleClose = () => {
    if (!saving) onClose();
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      backgroundColor: 'action.hover',
      '& fieldset': { borderColor: 'divider' },
      '&:hover fieldset': { borderColor: 'primary.main' },
    },
  };

  const labelStyle = {
    width: '110px',
    minWidth: '110px',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: 'text.primary',
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
  };

  const initial = dto.fullName.trim().charAt(0);

  return (
    <Dialog
      dir="rtl"
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      sx={(theme) => ({
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(15, 23, 42, 0.35)',
          backdropFilter: 'blur(6px)',
        },
        '& .MuiDialog-paper': {
          borderRadius: 4,
          p: 1,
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
      {/* رأس النافذة */}
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isEdit ? <ManageAccountsIcon color="primary" /> : <PersonAddIcon color="primary" />}
          <Typography sx={{ color: 'text.primary', fontWeight: 700 }}>
            {isEdit ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'}
          </Typography>
        </Box>
        <IconButton onClick={handleClose} disabled={saving} size="small" color="inherit">
          <CloseIcon sx={{ color: 'text.primary' }} />
        </IconButton>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          borderTop: '2px solid',
          borderColor: 'divider',
          borderBottom: 'none',
          py: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 4,
          }}
        >
          {/* اليمين: الحقول */}
          <Box
            sx={{
              width: { xs: '100%', sm: '70%' },
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
            }}
          >
            {/* الاسم الكامل */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Typography sx={{ ...labelStyle, mt: 1 }}>
                <span style={{ color: '#d32f2f' }}>*</span> الاسم الكامل
              </Typography>
              <TextField
                size="small"
                fullWidth
                autoFocus
                placeholder="مثال: أحمد محمد"
                value={dto.fullName}
                error={!!errors.fullName}
                helperText={errors.fullName}
                onChange={(e) => {
                  setDto({ ...dto, fullName: e.target.value });
                  setErrors({ ...errors, fullName: undefined });
                }}
                sx={inputStyle}
              />
            </Box>

            {/* اسم المستخدم */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Typography sx={{ ...labelStyle, mt: 1 }}>
                <span style={{ color: '#d32f2f' }}>*</span> اسم المستخدم
              </Typography>
              <TextField
                size="small"
                fullWidth
                placeholder="مثال: ahmed"
                value={dto.userName}
                error={!!errors.userName}
                helperText={errors.userName}
                onChange={(e) => {
                  setDto({ ...dto, userName: e.target.value });
                  setErrors({ ...errors, userName: undefined });
                }}
                slotProps={{
                  htmlInput: {
                    dir: 'ltr',
                    autoComplete: 'off',
                    style: { textAlign: 'right' },
                  },
                }}
                sx={inputStyle}
              />
            </Box>

            {/* كلمة المرور: بالإضافة فقط */}
            {!isEdit && (
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Typography sx={{ ...labelStyle, mt: 1 }}>
                  <span style={{ color: '#d32f2f' }}>*</span> كلمة المرور
                </Typography>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="أدخل كلمة مرور قوية"
                  type={showPassword ? 'text' : 'password'}
                  value={dto.passwordHash}
                  error={!!errors.passwordHash}
                  helperText={errors.passwordHash}
                  onChange={(e) => {
                    setDto({ ...dto, passwordHash: e.target.value });
                    setErrors({ ...errors, passwordHash: undefined });
                  }}
                  slotProps={{
                    htmlInput: {
                      dir: 'ltr',
                      autoComplete: 'new-password',
                      style: { textAlign: 'right' },
                    },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword((v) => !v)}
                            edge="start"
                            size="small"
                            aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={inputStyle}
                />
              </Box>
            )}

            {/* الدور: بالإضافة فقط */}
            {!isEdit && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={labelStyle}>
                  <span style={{ color: '#d32f2f' }}>*</span> الدور
                </Typography>
                <TextField
                  select
                  size="small"
                  fullWidth
                  value={dto.roleId}
                  onChange={(e) => setDto({ ...dto, roleId: Number(e.target.value) })}
                  sx={inputStyle}
                >
                  <MenuItem value={ROLES.Employee}>موظف</MenuItem>
                  <MenuItem value={ROLES.Technician}>تقني</MenuItem>
                </TextField>
              </Box>
            )}
          </Box>

          {/* اليسار: دائرة بأول حرف من الاسم */}
          <Box
            sx={{
              width: { xs: '100%', sm: '30%' },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              pt: 1,
            }}
          >
            <Box
              sx={{
                p: 2,
                backgroundColor: 'statCards.blue.bg',
                borderRadius: '50%',
                display: 'inline-block',
              }}
            >
              <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 36 }}>
                {initial || <PersonIcon sx={{ fontSize: 50, color: 'primary.contrastText' }} />}
              </Avatar>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      {/* الأزرار السفلية */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: '1px solid', borderColor: 'divider' }}>
        <Button
          onClick={handleClose}
          disabled={saving}
          variant="outlined"
          sx={{ borderRadius: 2, color: 'text.secondary', borderColor: 'divider' }}
        >
          إلغاء
        </Button>
        <Button
          onClick={handleSave}
          disabled={saving}
          variant="contained"
          startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
          sx={{ borderRadius: 2, px: 3, boxShadow: 'none' }}
        >
          {saving ? 'جاري الحفظ…' : isEdit ? 'حفظ التعديلات' : 'حفظ المستخدم'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
