import { createSlice } from '@reduxjs/toolkit';

import type { TOrder } from '../../utils/types';
import type { PayloadAction } from '@reduxjs/toolkit';

export const profileOrdersActions = {
  wsInit: 'profileOrders/wsInit',
  wsDisconnect: 'profileOrders/wsDisconnect',
  onOpen: 'profileOrders/onOpen',
  onClose: 'profileOrders/onClose',
  onError: 'profileOrders/onError',
  onMessage: 'profileOrders/onMessage',
};

export const wsProfileConnect = (url: string): { type: string; payload: string } => ({
  type: profileOrdersActions.wsInit,
  payload: url,
});
export const wsProfileDisconnect = (): { type: string } => ({
  type: profileOrdersActions.wsDisconnect,
});

type TProfileOrdersState = {
  orders: TOrder[];
  isLoading: boolean;
  error: string | null;
};
const initialState: TProfileOrdersState = { orders: [], isLoading: false, error: null };

export const profileOrdersSlice = createSlice({
  name: 'profileOrders',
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
    onMessage: (state, action: PayloadAction<{ orders: TOrder[] }>) => {
      state.orders = action.payload.orders;
      state.isLoading = false;
    },
  },
});

export const selectProfileOrders = (state: {
  profileOrders: TProfileOrdersState;
}): TOrder[] => state.profileOrders.orders;
export const selectProfileOrdersLoading = (state: {
  profileOrders: TProfileOrdersState;
}): boolean => state.profileOrders.isLoading;
export default profileOrdersSlice.reducer;
