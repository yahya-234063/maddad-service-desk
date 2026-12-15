import { alpha, keyframes } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// A transparent version of a color.
// Works with hex / rgb colors, and also with css variables (var(--...)) through color-mix.
export const soft = (color: string | undefined, amount: number): string => {
  if (!color) return 'transparent';
  try {
    return alpha(color, amount);
  } catch {
    return `color-mix(in srgb, ${color} ${Math.round(amount * 100)}%, transparent)`;
  }
};

const rise = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
`;

// Soft entrance (fade + small rise). index = the order, so the blocks appear one after another.
export const enter = (index = 0) => ({
  animation: `${rise} 0.45s ease-out ${index * 80}ms both`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
});

const ring = keyframes`
  0% { box-shadow: 0 0 0 0 var(--glow); }
  70% { box-shadow: 0 0 0 9px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
`;

// A slow glowing ring for the "current" dot
export const pulse = (color: string | undefined) => ({
  '--glow': soft(color, 0.55),
  animation: `${ring} 2.2s ease-out infinite`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
});

// The background of the side panel: a soft colored glow at the top that fades out (1 Open ... 6 Canceled).
// Fixed colors on purpose (not made from the status color), so they never turn gray.
// It is light on purpose in both modes, so the panel matches the other cards and does not fight the sidebar.
const panelRgb: Record<number, string> = {
  1: '37, 99, 235', // Open: blue
  2: '124, 58, 237', // Assigned: violet
  3: '2, 132, 199', // In progress: ocean
  4: '22, 163, 74', // Resolved: green
  5: '79, 70, 229', // Closed: indigo
  6: '220, 38, 38', // Canceled: red
};

// dark mode: a bit stronger (the surface is dark) / light mode: very soft (the surface is white)
const glow = (rgb: string, top: number, mid: number) =>
  `linear-gradient(180deg, rgba(${rgb}, ${top}) 0%, rgba(${rgb}, ${mid}) 40%, rgba(${rgb}, 0) 78%)`;

export const panelBackground = (statusId: number, isDark: boolean): string => {
  const rgb = panelRgb[statusId] ?? panelRgb[1];
  return isDark ? glow(rgb, 0.2, 0.07) : glow(rgb, 0.13, 0.04);
};

export type CardTone = 'primary' | 'info' | 'success' | 'warning' | 'secondary' | 'error';

// A very soft tint for a card: a glow that comes out of the corner where the card's icon is,
// plus a faint colored border. The color is the card's own tone (the same as its icon badge).
// Use it inside sx:   sx={{ ...cardTint('info'), borderRadius: 3 }}
export const cardTint = (tone: CardTone) => ({
  backgroundImage: (t: Theme) =>
    `radial-gradient(130% 100% at 100% 0%, ${alpha(t.palette[tone].main, 0.14)} 0%, transparent 62%)`,
  borderColor: (t: Theme) => alpha(t.palette[tone].main, 0.25),
});
