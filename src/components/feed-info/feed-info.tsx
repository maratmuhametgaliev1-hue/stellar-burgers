import { FeedInfoUI } from '@ui';

import {
  selectFeedOrders,
  selectFeedTotal,
  selectFeedTotalToday,
} from '../../services/slices/feedSlice';
import { useAppSelector } from '../../services/store';

import type { TOrder } from '../../utils/types';

const getOrders = (orders: TOrder[], status: string): number[] =>
  orders
    .filter((item) => item.status === status)
    .map((item) => item.number)
    .slice(0, 20);

export const FeedInfo = (): React.JSX.Element => {
  const orders = useAppSelector(selectFeedOrders);
  const total = useAppSelector(selectFeedTotal);
  const totalToday = useAppSelector(selectFeedTotalToday);

  const feed = { orders, total, totalToday, isLoading: false, error: null };
  const readyOrders = getOrders(orders, 'done');
  const pendingOrders = getOrders(orders, 'pending');

  return (
    <FeedInfoUI readyOrders={readyOrders} pendingOrders={pendingOrders} feed={feed} />
  );
};
