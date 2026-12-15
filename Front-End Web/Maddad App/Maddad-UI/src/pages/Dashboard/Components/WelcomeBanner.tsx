import { Box, Typography } from '@mui/material';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

export default function WelcomeBanner() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        px: { xs: 2.5, md: 4 },
        py: 3,
        borderRadius: 3,
        bgcolor: 'statCards.blue.bg',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
          مرحباً بك في لوحة تحكم مدد
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          نظرة شاملة على الوضع التقني في شركتك
        </Typography>
      </Box>

      {/* Decoration (hidden on small screens) */}
      <Box
        sx={{
          display: { xs: 'none', sm: 'flex' },
          width: 72,
          height: 72,
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'statCards.blue.icon',
          color: 'background.paper',
        }}
      >
        <SecurityRoundedIcon sx={{ fontSize: 40 }} />
      </Box>
    </Box>
  );
}
