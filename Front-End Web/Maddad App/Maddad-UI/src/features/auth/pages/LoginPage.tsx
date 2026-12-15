import { Box, Chip } from '@mui/material';
import LoginForm from '../components/LoginForm';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import rtlPlugin from 'stylis-plugin-rtl';
import { useAppSelector } from '../../../app/hook';
import { ROLE_HOME } from '../../../constants/role';
import { Navigate } from 'react-router-dom';

const localRtlCache = createCache({
  key: 'rtl-local',
  stylisPlugins: [rtlPlugin],
});

export default function LoginPage() {
  const role = useAppSelector((state) => {
    return state.auth.Role;
  });

  const home = role !== null ? ROLE_HOME[role] : undefined;
  if (home) {
    return <Navigate to={home} replace />;
  }
  return (
    <CacheProvider value={localRtlCache}>
      {/* The page background lives in AuthLayout */}
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3,
        }}
      >
        <Chip
          label="نسخة ديمو • Portfolio Demo"
          variant="outlined"
          size="small"
          sx={{
            color: 'text.primary',
            borderColor: 'divider',
            bgcolor: 'action.hover',
            backdropFilter: 'blur(8px)',
          }}
        />

        <LoginForm />
      </Box>
    </CacheProvider>
  );
}
