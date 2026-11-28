import { Preloader } from '@ui';
import { Navigate, useLocation } from 'react-router-dom';

import { selectUser, selectIsAuthChecked } from '../../services/slices/userSlice';
import { useAppSelector } from '../../services/store';

import type { Location } from 'react-router-dom';

type ProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: React.ReactElement;
};

export const ProtectedRoute = ({
  onlyUnAuth = false,
  children,
}: ProtectedRouteProps): React.JSX.Element => {
  const user = useAppSelector(selectUser);
  const isAuthChecked = useAppSelector(selectIsAuthChecked);
  const location = useLocation();

  if (!isAuthChecked) return <Preloader />;

  const from = (location.state as { from?: Location })?.from ?? { pathname: '/' };

  if (onlyUnAuth && user) return <Navigate to={from} />;
  if (!onlyUnAuth && !user) return <Navigate to="/login" state={{ from: location }} />;

  return children;
};
