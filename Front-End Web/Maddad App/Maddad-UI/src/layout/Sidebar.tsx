import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { NavLink } from 'react-router-dom';
// import assetIcon from '../../public/SidebarPhoto.png';
import assetIcon from '../../src/SidebarPhoto.png';

import { Typography, Avatar } from '@mui/material';

import { logout } from '../store/authSlice';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsInputAntennaOutlinedIcon from '@mui/icons-material/SettingsInputAntennaOutlined';

import { useAppSelector } from '../app/hook';
import { SideBarItems } from './constant/navigation';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person'; // أيقونة المستخدم
import { useDispatch } from 'react-redux';
import { RoleName } from '../constants/role';

// import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
interface SideBarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DrawerWidth = 180;

export default function SideBar({ open, setOpen }: SideBarProps) {
  const role = useAppSelector((s) => s.auth.Role);
  const name = useAppSelector((state) => state.auth.name);
  const visibleItems = SideBarItems.filter((item) => role !== null && item.roles.includes(role));

  const dispatch = useDispatch();
  const DrawerList = (
    <Box
      dir="rtl"
      sx={{
        width: DrawerWidth,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
      role="presentation"
    >
      <List>
        {visibleItems.map((item) => {
          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.path}
                sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
              >
                <ListItemIcon sx={{ color: 'sidebar.text' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider sx={{ borderColor: 'sidebar.border' }} />
      {
        <img
          src={assetIcon}
          alt="إدارة الأصول"
          style={{ width: '200px', height: '140px', marginTop: '20px', objectFit: 'contain' }}
        />
      }
      <Box sx={{ mt: 'auto' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            p: 1,
          }}
        >
          <Avatar sx={{ bgcolor: 'white', color: '#1976d2', width: 40, height: 40 }}>
            <PersonIcon fontSize="large" />
          </Avatar>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 'bold' }}>
              {RoleName[typeof role === 'number' ? role : 0] + ' ' + name}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {RoleName[typeof role === 'number' ? role : 0]}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'sidebar.border' }} />

        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                dispatch(logout());
              }}
              sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
            >
              <ListItemIcon sx={{ color: 'sidebar.text' }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="تسجيل خروج" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  return (
    <Drawer
      anchor="left"
      variant="persistent"
      open={open}
      sx={{
        width: DrawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: DrawerWidth,
          boxSizing: 'border-box',

          backgroundColor: 'sidebar.bg',
          color: 'sidebar.text',
          borderRight: 0,
          borderLeft: '1px solid',
          borderColor: 'sidebar.border',
          display: 'flex',
          flexDirection: 'column',
          overflowX: 'hidden',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: '8px 16px',
          minHeight: 64,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',

            width: '100%',
            marginRight: '-10px',
          }}
        >
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            aria-label="close drawer"
            onClick={() => setOpen(!open)}
          >
            <MenuIcon sx={{}} />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold' }}>
            IT Asset
          </Typography>

          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="logo"
            onClick={() => setOpen(!open)}
          >
            <SettingsInputAntennaOutlinedIcon />
          </IconButton>
        </div>
      </Box>

      <Divider sx={{ borderColor: 'sidebar.border' }} />
      {DrawerList}
    </Drawer>
  );
}
