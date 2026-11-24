import { createSlice } from '@reduxjs/toolkit';

import type { TOrder } from '../../utils/types';
import type { PayloadAction } from '@reduxjs/toolkit';

export const feedActions = {
  wsInit: 'feed/wsInit',
  wsDisconnect: 'feed/wsDisconnect',
  onOpen: 'feed/onOpen',
  onClose: 'feed/onClose',
  onError: 'feed/onError',
  onMessage: 'feed/onMessage',
};

export const wsConnect = (url: string): { type: string; payload: string } => ({
  type: feedActions.wsInit,
  payload: url,
});
export const wsDisconnect = (): { type: string } => ({ type: feedActions.wsDisconnect });

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | null;
};
const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null,
};

export const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    onOpen: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    onClose: (state) => {
      state.isLoading = false;
    },
    onError: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    onMessage: (
      state,
      action: PayloadAction<{ orders: TOrder[]; total: number; totalToday: number }>
    ) => {
      state.orders = action.payload.orders;
      state.total = action.payload.total;
      state.totalToday = action.payload.totalToday;
      state.isLoading = false;
    },
  },
});

export const selectFeedOrders = (state: { feed: TFeedState }): TOrder[] =>
  state.feed.orders;
export const selectFeedTotal = (state: { feed: TFeedState }): number => state.feed.total;
export const selectFeedTotalToday = (state: { feed: TFeedState }): number =>
  state.feed.totalToday;
export const selectFeedLoading = (state: { feed: TFeedState }): boolean =>
  state.feed.isLoading;
export default feedSlice.reducer;
