import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  fetchProfileOrders,
  selectProfileOrders,
  selectProfileOrdersLoading,
} from '../../services/slices/profileOrdersSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectProfileOrders);
  const isLoading = useAppSelector(selectProfileOrdersLoading);

  useEffect(() => {
    void dispatch(fetchProfileOrders());
  }, [dispatch]);

  if (isLoading && !orders.length) return <Preloader />;

  return <ProfileOrdersUI orders={orders} />;
};
