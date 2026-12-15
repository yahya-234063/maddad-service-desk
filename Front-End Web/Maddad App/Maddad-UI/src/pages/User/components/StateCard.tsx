// 1. الاستيرادات
import { Card, Typography, Stack } from '@mui/material';
import React from 'react';

// 2. تعريف الخصائص
export interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  colorVariant: 'blue' | 'orange' | 'green' | 'purple';
}

export default function StateCard({
  title,
  value,
  icon,
  colorVariant,
}: StatCardProps) {
  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 2,
        borderRadius: 3,
        boxShadow: 'none',
        backgroundColor: (theme) => theme.palette.statCards[colorVariant].bg,
        color: (theme) => theme.palette.statCards[colorVariant].text,
      }}
    >
      <Stack
        sx={{
          color: (theme) => theme.palette.statCards[colorVariant].icon,
          fontSize: 40,
        }}
      >
        {icon}
      </Stack>

      <Stack spacing={0.5} sx={{ alignItems: 'flex-end' }}>
        <Typography variant="h4" sx={{ fontSize: 'bold' }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, fontWeight: 500 }}>
          {title}
        </Typography>
      </Stack>
    </Card>
  );
}
