import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { PieChart } from '@mui/x-charts/PieChart';
import type { StatColor } from '../Types/Types';

interface DonutChartProps {
  slices: { value: number; color: StatColor }[];
  centerValue: number; // the big number in the middle
  centerLabel: string; // the small text under it
  size?: number; // default: 180
}

export default function DonutChart({ slices, centerValue, centerLabel, size = 180 }: DonutChartProps) {
  // The chart needs real color values, so we read them from the theme
  const theme = useTheme();
  const palette = (theme.vars || theme).palette;

  return (
    <Box dir="ltr" sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <PieChart
        width={size}
        height={size}
        hideLegend
        margin={0}
        series={[
          {
            data: slices.map((slice, index) => ({
              id: index,
              value: slice.value,
              color: palette.statCards[slice.color].icon,
            })),
            innerRadius: size * 0.33,
            outerRadius: size * 0.48,
            paddingAngle: 2,
            cornerRadius: 4,
          },
        ]}
      />

      {/* The text in the middle of the donut */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
          {centerValue}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {centerLabel}
        </Typography>
      </Box>
    </Box>
  );
}
