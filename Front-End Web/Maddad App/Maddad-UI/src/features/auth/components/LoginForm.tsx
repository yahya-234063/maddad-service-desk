import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  SvgIcon,
  TextField,
  Typography,
} from '@mui/material';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import { useAppDispatch, useAppSelector } from '../../../app/hook';
import { useState } from 'react';

import { loginUser } from '../../../store/authSlice';

// ---------------------------------------------------------------
// Demo role cards (UI only)
// The colors are paths to statCards in theme.ts, so they follow light / dark mode.
// ---------------------------------------------------------------
const demoRoles = [
  {
    title: 'الدخول كمدير',
    description: 'إدارة الأصول والمستخدمين والإعدادات',
    Icon: ManageAccountsOutlinedIcon,
    bg: 'statCards.blue.bg',
    icon: 'statCards.blue.icon',
    username: 'yahya_234063',
    password: '0000',
  },
  {
    title: 'الدخول كموظف',
    description: 'عرض الأجهزة الشخصية وتذاكر الدعم',
    Icon: PersonOutlineRoundedIcon,
    bg: 'statCards.green.bg',
    icon: 'statCards.green.icon',
    username: 'MaherBe@gmail.com',
    password: '1111',
  },
  {
    title: 'الدخول كفني',
    description: 'معالجة الأعطال وطلبات الصيانة وسجل الأجهزة',
    Icon: BuildOutlinedIcon,
    bg: 'statCards.orange.bg',
    icon: 'statCards.orange.icon',
    username: 'MaherBe@gmail.com',
    password: '1111',
  },
];

// Style shared by the two input fields
const inputStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    backgroundColor: 'action.hover',
    '& fieldset': { borderColor: 'divider' },
  },
  // The browser paints its own blue color on auto-filled fields, and it only covers
  // the <input> (not the whole field). This delays that color so the field stays uniform.
  '& input:-webkit-autofill': {
    transition: 'background-color 9999s ease-in-out 0s',
  },
};

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth); // that read from store
  const [userName, setUsername] = useState('');
  const [password, setpassword] = useState('');

  function handleDemoButton(userName: string, password: string) {
    dispatch(loginUser({ userName, password }));
  }
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(loginUser({ userName, password }));
  };

  return (
    <Box
      dir="rtl"
      sx={(theme) => ({
        width: '100%',
        maxWidth: 960,
        display: 'flex',
        // on small screens: the form first, then the info
        flexDirection: { xs: 'column-reverse', md: 'row' },
        gap: { xs: 3, md: 5 },
        p: { xs: 3, md: 5 },
        borderRadius: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.55)',
        backdropFilter: 'blur(18px) saturate(150%)',
        border: '1px solid rgba(255, 255, 255, 0.7)',
        boxShadow: '0 20px 50px rgba(30, 64, 120, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        ...theme.applyStyles('dark', {
          backgroundColor: 'rgba(20, 30, 48, 0.55)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        }),
      })}
    >
      {/* ---------- Right side: logo + welcome + demo role cards ---------- */}
      <Box sx={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {/* Logo: icon + name. TODO: you can replace it with your real logo image */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'common.white',
              background: 'linear-gradient(135deg, #1e88e5, #22d3c5)',
              boxShadow: '0 8px 20px rgba(30, 136, 229, 0.35)',
            }}
          >
            {/* "M" monogram (first letter of Madad) */}
            <SvgIcon sx={{ fontSize: 30 }} viewBox="0 0 24 24">
              <path
                d="M4 19V5l8 9 8-9v14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </SvgIcon>
          </Box>
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}
            >
              مـدد
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              نظام إدارة الأصول والخدمات
            </Typography>
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
          مرحباً بك في مدد
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          جرّب النظام بنقرة واحدة، اختر الدور الذي تريده:
        </Typography>

        {demoRoles.map((item) => (
          <ButtonBase
            key={item.title}
            type="button"
            onClick={() => {
              handleDemoButton(item.username, item.password);
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 1.5,
              width: '100%',
              textAlign: 'start',
              borderRadius: 3,
              bgcolor: item.bg,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'border-color 0.2s',
              '&:hover': { borderColor: item.icon },
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: item.icon,
                color: 'background.paper',
              }}
            >
              <item.Icon fontSize="small" />
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.description}
              </Typography>
            </Box>
          </ButtonBase>
        ))}
      </Box>

      {/* Vertical line (horizontal on small screens) */}
      <Box
        sx={{
          width: { xs: '100%', md: '1px' },
          height: { xs: '1px', md: 'auto' },
          bgcolor: 'divider',
        }}
      />

      {/* ---------- Left side: the login form ---------- */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 2.5,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            component="h1"
            sx={{ fontWeight: 'bold', color: 'text.primary' }}
          >
            تسجيل الدخول
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            أهلاً بعودتك
          </Typography>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          label="اسم المستخدم"
          fullWidth
          autoFocus
          slotProps={{
            htmlInput: { dir: 'ltr', style: { textAlign: 'right' } },
          }}
          sx={inputStyle}
        />

        <TextField
          onChange={(e) => {
            setpassword(e.target.value);
          }}
          label="كلمة المرور"
          type="password"
          fullWidth
          slotProps={{
            htmlInput: { dir: 'ltr', style: { textAlign: 'right' } },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  {/* TODO: your state (show / hide the password) */}
                  <IconButton aria-label="إظهار كلمة المرور" edge="start" onClick={() => {}}>
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={inputStyle}
        />

        {/* Remember me + forgot password (UI only) */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <FormControlLabel
            control={<Checkbox size="small" />} // TODO: your state
            label="تذكرني"
          />
          <Link component="button" type="button" underline="hover" color="text.secondary">
            نسيت كلمة المرور؟
          </Link>
        </Box>

        <Button
          type="submit"
          disabled={isLoading}
          variant="contained"
          size="large"
          fullWidth
          disableElevation
          sx={{ borderRadius: 2, py: 1.3, fontWeight: 'bold' }}
        >
          دخول
        </Button>
      </Box>
    </Box>
  );
}
