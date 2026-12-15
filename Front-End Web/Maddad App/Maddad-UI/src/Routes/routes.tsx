import { createBrowserRouter } from 'react-router-dom';
import LoginPage from '../features/auth/pages/LoginPage';
import { Navigate } from 'react-router-dom';
import AuthLayout from '../layout/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import { ROLES } from '../constants/role';
import MainLayout from '../layout/MainLayout';
import AdminTicketsPage from '../pages/Tickets/AdminTicketsPage';
// import Home from '../layout/pages/Home';
// import Home from '../pages/User/components/Home';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import AdminAssetsPage from '../pages/Assets/AdminAssetsPage';
import UserAdminstarter from '../pages/User/UserAdminstater';
import AssetDetailsPage from '../pages/Assets/Components/AssetDetailsPage';

import AdminTicketDetailsPage from '../pages/Tickets/Components/AminTicketDetailsPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },

  {
    element: <AuthLayout />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },

  {
    element: <ProtectedRoute />, // 1) مسجّل دخول؟
    children: [
      {
        element: <MainLayout />, // 2) الإطار: بدون path
        children: [
          {
            path: '/tickets',
            children: [
              { index: true, element: <Navigate to="all" replace /> },

              { path: 'internalnotes', element: <div>internal notes</div> },
              { path: 'all', element: <AdminTicketsPage /> },
              {
                path: 'assignedTicket',
                element: <div>assigned Ticket </div>,
              },
              {
                path: 'TicketWating',
                element: <div>Ticket Wating </div>,
              },
            ],
            // element: <Outlet />,
          },
          {
            element: <ProtectedRoute allowedRoles={[ROLES.Admin]} />,
            children: [
              {
                path: '/dashboard',

                children: [
                  { index: true, element: <Navigate to="Home" replace /> },
                  { path: 'Home', element: <DashboardPage /> },
                  {
                    path: 'UserAdminstarter',
                    element: <UserAdminstarter />,
                  },
                  { path: 'analyzes', element: <div>analyzes page</div> },
                  { path: 'statistic', element: <div>statistic page</div> },
                  { path: 'manageAssest', element: <AdminAssetsPage /> },
                  { path: 'manageAssest/:id', element: <AssetDetailsPage /> },
                  { path: 'manageTicket/:id', element: <AdminTicketDetailsPage /> },
                ],
                // element: <Outlet />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
//  Outlet = where child routes render
// - Route with children + no element  → Outlet is automatic (don't write it)
// - Route with element (a Layout)     → you MUST put <Outlet /> inside that component
// - No Outlet → child pages will never show
