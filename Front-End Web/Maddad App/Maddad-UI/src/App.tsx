import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import { theme } from './theme';

import { router } from './Routes/routes.tsx';
import { RouterProvider } from 'react-router-dom';
// import AppRoutes from './Routes/AppRoutes';
// import MainLayout from './layout/MainLayout';
// import MainCentent from './layout/MainContent';
// import LoginPage from './features/auth/pages/LoginPage';

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [rtlPlugin],
});

export default function App() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme} defaultMode="system">
        <CssBaseline />
        <Box
          dir="rtl"
          sx={{
            width: '100%',
            minHeight: '100vh',
            bgcolor: 'background.default',
            color: 'text.primary',
          }}
        >
          {/* <MainLayout /> */}
          {/* <MainCentent /> */}
          {/* <LoginPage /> */}
          <RouterProvider router={router} />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
}
