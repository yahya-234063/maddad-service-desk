import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
// import DashboardIcon from '@mui/icons-material/Dashboard';
import SecurityIcon from '@mui/icons-material/Security';
import { useColorScheme } from '@mui/material/styles';
import { useAppSelector } from '../app/hook';
import { RoleName } from '../constants/role';
import { useLocation } from 'react-router-dom';
import { SideBarItems } from './constant/navigation';
interface HeaderProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function HeaderData() {
  const { pathname } = useLocation();
  return SideBarItems.find((element) => element.path === pathname);
}
export default function Header({ setOpen, open }: HeaderProps) {
  const { mode, systemMode, setMode } = useColorScheme();
  const CurrentMode = mode === 'system' ? systemMode : mode;
  const isDark = CurrentMode === 'dark';
  const activeItem = HeaderData();

  const name = useAppSelector((state) => state.auth.name) || 'غير معرف';
  const role = activeItem?.roles;
  const roleText = RoleName[typeof role === 'number' ? role : 0] || 'مدير النظام';

  if (!mode) return null;

  return (
    <Box>
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          backgroundColor: 'background.paper',
          boxShadow: 'none',
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            minHeight: '65px !important',
          }}
        >
          {/* 1. الجهة اليمين: زر القائمة + عنوان الصفحة */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="open drawer"
              sx={{ display: open ? 'none' : 'flex' }}
              onClick={() => setOpen(!open)}
            >
              <MenuIcon />
            </IconButton>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <IconButton sx={{ color: 'primary.main', fontSize: '1.1rem' }}>
                {activeItem?.icon}
              </IconButton>

              <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                {activeItem?.label}
              </Typography>
            </Box>
          </Box>

          {/* 2. الجهة اليسار: الإشعارات + تبديل الثيم + بطاقة المستخدم المصغرة */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pl: 4 }}>
            {/* الإشعارات */}
            <IconButton
              size="large"
              color="inherit"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '12px',
                p: '8px',
              }}
            >
              <Badge badgeContent={17} color="error">
                <NotificationsIcon sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',

                borderRadius: '50px',
                p: '4px',
              }}
            >
              <IconButton
                size="small"
                onClick={() => setMode('light')}
                sx={{
                  borderRadius: '50px',
                  p: '6px',
                  backgroundColor: !isDark ? 'primary.main' : 'transparent',
                  color: !isDark ? '#fff' : 'text.secondary',
                }}
              >
                <LightModeIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => setMode('dark')}
                sx={{
                  borderRadius: '50px',
                  p: '6px',
                  backgroundColor: isDark ? 'primary.main' : 'transparent',
                  color: isDark ? '#fff' : 'text.secondary',
                }}
              >
                <DarkModeIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* بطاقة المستخدم المصغرة (الصورة/الأحرف + الاسم والدور) */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                border: '1px solid',
                borderColor: 'divider',

                borderRadius: '14px',
                p: '5px 12px',
              }}
            >
              {/* دائرة الأحرف الأولى */}
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: 'primary.main',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.8rem',
                }}
              >
                {name.substring(0, 2).toUpperCase()}
              </Box>

              {/* الاسم والدور */}
              <Box
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  flexDirection: 'column',
                  textAlign: 'right',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 'bold',
                    lineHeight: 1.2,
                    fontSize: '0.85rem',
                  }}
                >
                  {name}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    mt: 0.2,
                  }}
                >
                  <SecurityIcon sx={{ fontSize: 10, color: 'text.secondary' }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1,
                      fontSize: '0.65rem',
                    }}
                  >
                    {roleText}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
