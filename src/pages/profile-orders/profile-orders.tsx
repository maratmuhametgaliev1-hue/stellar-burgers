import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  wsProfileConnect,
  wsProfileDisconnect,
  selectProfileOrders,
  selectProfileOrdersLoading,
} from '../../services/slices/profileOrdersSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';
import { getCookie } from '../../utils/cookie';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectProfileOrders);
  const isLoading = useAppSelector(selectProfileOrdersLoading);

  useEffect(() => {
    const accessToken = getCookie('accessToken');
    const token = accessToken ? accessToken.replace('Bearer ', '') : '';
    const WS_URL = `wss://norma.ffapi.ru/orders?token=${token}`;

    dispatch(wsProfileConnect(WS_URL));
    return (): void => {
      dispatch(wsProfileDisconnect());
    };
  }, [dispatch]);

  if (isLoading && !orders.length) return <Preloader />;

  return <ProfileOrdersUI orders={orders} />;
};
