// import SideBar from './Sidebar';
// import Header from './Header';
// import { Box } from '@mui/material';
// import { useState } from 'react';
// import { CacheProvider } from '@emotion/react';
// import rtlPlugin from 'stylis-plugin-rtl';

// import createCache from '@emotion/cache';
// // import MainContent from './MainContent';
// import { Outlet } from 'react-router-dom';

// const SIDEBAR_WIDTH = 200;

// const localRtlCache = createCache({
//   key: 'rtl-local',
//   stylisPlugins: [rtlPlugin],
// });

// export default function MainLayout() {
//   const [open, setOpen] = useState(true);

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         minHeight: '100vh',
//         // maxHeight: '70vh',
//         flexDirection: 'row-reverse',
//         height: '100vh',
//         overflowY: 'auto', // السماح بالتمرير عند الحاجة فقط
//         // إخفاء الـ Scrollbar لجميع المتصفحات نظيفاً
//         '&::-webkit-scrollbar': {
//           display: 'none',
//         },
//         '-ms-overflow-style': 'none',
//         scrollbarWidth: 'none',
//       }}
//     >
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '65px', // نفس ارتفاع الهيدر
//           left: 0,
//           right: 0,
//           height: '1px',
//           backgroundColor: 'divider',
//           zIndex: 10,
//           // display: open ? 'block' : 'none',
//         }}
//       />
//       <Box sx={{ flexGrow: 1, minWidth: 0 }}>
//         <Header open={open} setOpen={setOpen} />
//         <Box component="main" sx={{ pl: 2, pr: 2 }}>
//           {/* <MainContent /> */}
//           <Outlet />
//         </Box>
//       </Box>

//       <CacheProvider value={localRtlCache}>
//         <Box
//           dir="rtl"
//           component="aside"
//           sx={{
//             width: open ? SIDEBAR_WIDTH : 0,
//             flexShrink: 0,
//             overflow: 'hidden',
//             transition: 'width 0.6s ease',
//           }}
//         >
//           <Box sx={{ width: SIDEBAR_WIDTH }}>
//             <SideBar open={open} setOpen={setOpen} />
//           </Box>
//         </Box>
//       </CacheProvider>
//     </Box>
//   );
// }
import SideBar from './Sidebar';
import Header from './Header';
import { Box } from '@mui/material';
import { useState } from 'react';
import { CacheProvider } from '@emotion/react';
import rtlPlugin from 'stylis-plugin-rtl';

import createCache from '@emotion/cache';
import { Outlet } from 'react-router-dom';

const SIDEBAR_WIDTH = 200;

const localRtlCache = createCache({
  key: 'rtl-local',
  stylisPlugins: [rtlPlugin],
});

export default function MainLayout() {
  const [open, setOpen] = useState(true);

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh', // تثبيت الارتفاع على كامل الشاشة لكي لا يحدث تمدد غير مبرر
        overflow: 'hidden', // منع السكرول الرئيسي للصفحة بأكملها من الجذور
        flexDirection: 'row-reverse',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '65px',
          left: 0,
          right: 0,
          height: '1px',
          backgroundColor: 'divider',
          zIndex: 10,
        }}
      />

      {/* حاضنة المحتوى الرئيسية */}
      <Box
        sx={{
          flexGrow: 1,

          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <Header open={open} setOpen={setOpen} />

        {/* منطقة المحتوى المتغيرة (Outlet) */}
        <Box
          component="main"
          sx={{
            // pl: 1,
            pm: 3,
            // pr: 1,
            pt: 1.7,
            flexGrow: 1,
            overflowY: 'auto',
            '&::-webkit-scrollbar': { display: 'none' },
            '-ms-overflow-style': 'none',
            scrollbarWidth: 'none',
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <CacheProvider value={localRtlCache}>
        <Box
          dir="rtl"
          component="aside"
          sx={{
            width: open ? SIDEBAR_WIDTH : 0,
            flexShrink: 0,
            overflow: 'hidden',
            transition: 'width 0.6s ease',
          }}
        >
          <Box sx={{ width: SIDEBAR_WIDTH }}>
            <SideBar open={open} setOpen={setOpen} />
          </Box>
        </Box>
      </CacheProvider>
    </Box>
  );
}
