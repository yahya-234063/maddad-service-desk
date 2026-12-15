import { Navigate, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hook';
import { ROLE_HOME } from '../constants/role';
// import { logout } from '../features/auth/authSlice';
import { logout } from '../store/authSlice';
interface ProtectedRouteProps {
  allowedRoles?: number[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const isAuth = useAppSelector((s) => s.auth.isAuthenticated);
  const role = useAppSelector((s) => s.auth.Role);

  const dispatch = useAppDispatch();

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  if (role === null) {
    dispatch(logout());
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const home = ROLE_HOME[role];
    return <Navigate to={home ?? '/login'} replace />;
  }

  return <Outlet />;
}
