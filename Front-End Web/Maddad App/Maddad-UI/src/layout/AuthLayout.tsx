import { Box, IconButton, Tooltip, useColorScheme } from '@mui/material';
import { Outlet } from 'react-router-dom';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

export default function AuthLayout() {
  const { mode, systemMode, setMode } = useColorScheme();
  const CurrentMode = mode === 'system' ? systemMode : mode;
  const isDark = CurrentMode === 'dark';
  if (!mode) return null;
  return (
    // The background is here, so it covers the whole screen for every auth page.
    // The soft color glows are what makes the glass cards look like glass.
    <Box
      sx={(theme) => ({
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
        background:
          'radial-gradient(circle at 15% 20%, rgba(34, 211, 197, 0.25), transparent 40%), radial-gradient(circle at 85% 75%, rgba(30, 136, 229, 0.25), transparent 45%), #eaf1fb',
        ...theme.applyStyles('dark', {
          background:
            'radial-gradient(circle at 15% 20%, rgba(34, 211, 197, 0.16), transparent 40%), radial-gradient(circle at 85% 75%, rgba(37, 99, 235, 0.30), transparent 45%), #071327',
        }),
      })}
    >
      {/* Dark / light mode button (UI only) */}
      <Tooltip title="تبديل الوضع">
        <IconButton
          onClick={() => {}}
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            color: 'text.primary',
            bgcolor: 'action.hover',
            border: '1px solid',
            borderColor: 'divider',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Only one icon is visible: the moon in light mode, the sun in dark mode */}
          <DarkModeOutlinedIcon
            fontSize="small"
            onClick={() => {
              setMode('dark');
            }}
            sx={{ display: isDark ? 'none' : 'flex' }}
          />

          <LightModeOutlinedIcon
            sx={{ display: isDark ? 'flex' : 'none' }}
            fontSize="small"
            onClick={() => setMode('light')}
          />
        </IconButton>
      </Tooltip>

      <Outlet />
    </Box>
  );
}
