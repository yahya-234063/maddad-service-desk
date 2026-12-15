// import { Box, Paper, Typography, LinearProgress } from '@mui/material';
// import GroupRoundedIcon from '@mui/icons-material/GroupRounded';

// const team = [
//   { name: 'محمود خالد', count: 72, progress: 90 },
//   { name: 'علي حسن', count: 54, progress: 70 },
//   { name: 'أحمد يوسف', count: 38, progress: 50 },
// ];

// export default function TeamPerformanceCard() {
//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         borderRadius: 2.5,
//         p: 1.5,
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         height: '100%',
//       }}
//     >
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
//         <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//           أداء الفريق التقني
//         </Typography>
//         <GroupRoundedIcon sx={{ fontSize: '1.1rem', color: 'primary.main' }} />
//       </Box>

//       {/* أشرطة الأداء */}
//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 'auto' }}>
//         {team.map((member) => (
//           <Box key={member.name} sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//               <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
//                 {member.name}
//               </Typography>
//               <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
//                 {member.count} تذكرة
//               </Typography>
//             </Box>
//             <LinearProgress
//               variant="determinate"
//               value={member.progress}
//               sx={{ height: 6, borderRadius: 3, bgcolor: 'action.hover' }}
//             />
//           </Box>
//         ))}
//       </Box>
//     </Paper>
//   );
// }
import { Avatar, Box, LinearProgress, Paper, Typography } from '@mui/material';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';

const team = [
  { name: 'محمود خالد', initials: 'م خ', count: 72, progress: 88, color: '#3b82f6' },
  { name: 'علي حسن', initials: 'ع ح', count: 54, progress: 68, color: '#22c55e' },
  { name: 'أحمد يوسف', initials: 'أ ي', count: 38, progress: 48, color: '#a855f7' },
];

export default function TeamPerformanceCard() {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        p: 1.75,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      {/* العنوان */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.9rem' }}>
          أداء الفريق التقني
        </Typography>
        <GroupRoundedIcon sx={{ fontSize: '1.2rem', color: 'primary.main' }} />
      </Box>

      {/* الأعضاء وأشرطة التقدم */}
      <Box
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', py: 0.5 }}
      >
        {team.map((member) => (
          <Box key={member.name} sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar
                  sx={{
                    width: 24,
                    height: 24,
                    fontSize: '0.68rem',
                    fontWeight: 'bold',
                    bgcolor: `${member.color}22`,
                    color: member.color,
                  }}
                >
                  {member.initials}
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: '0.82rem' }}
                >
                  {member.name}
                </Typography>
              </Box>

              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}
              >
                {member.count} تذكرة
              </Typography>
            </Box>

            <LinearProgress
              variant="determinate"
              value={member.progress}
              sx={{
                height: 7,
                borderRadius: 4,
                bgcolor: 'rgba(255, 255, 255, 0.07)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  bgcolor: member.color,
                },
              }}
            />
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
