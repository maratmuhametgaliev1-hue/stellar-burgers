import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  fetchFeeds,
  selectFeedOrders,
  selectFeedLoading,
} from '../../services/slices/feedSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';

export const Feed = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectFeedOrders);
  const isLoading = useAppSelector(selectFeedLoading);

  useEffect(() => {
    void dispatch(fetchFeeds());
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    void dispatch(fetchFeeds());
  };

  if (isLoading && !orders.length) return <Preloader />;

  return <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />;
};
