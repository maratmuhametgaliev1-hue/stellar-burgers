import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  wsConnect,
  wsDisconnect,
  selectFeedOrders,
  selectFeedLoading,
} from '../../services/slices/feedSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';

const WS_URL = 'wss://norma.ffapi.ru/orders/all';

export const Feed = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectFeedOrders);
  const isLoading = useAppSelector(selectFeedLoading);

  useEffect(() => {
    dispatch(wsConnect(WS_URL));
    return (): void => {
      dispatch(wsDisconnect());
    };
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    dispatch(wsDisconnect());
    dispatch(wsConnect(WS_URL));
  };

  if (isLoading && !orders.length) return <Preloader />;

  return <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />;
};
