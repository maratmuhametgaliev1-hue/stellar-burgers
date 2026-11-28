import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { getOrdersApi } from '../../utils/burger-api';

import type { TOrder } from '../../utils/types';

export const fetchProfileOrders = createAsyncThunk('profileOrders/fetch', async () => {
  return await getOrdersApi();
});

type TProfileOrdersState = {
  orders: TOrder[];
  isLoading: boolean;
  error: string | null;
};

const initialState: TProfileOrdersState = {
  orders: [],
  isLoading: false,
  error: null,
};

export const profileOrdersSlice = createSlice({
  name: 'profileOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProfileOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(fetchProfileOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Ошибка загрузки истории';
      });
  },
});

export const selectProfileOrders = (state: {
  profileOrders: TProfileOrdersState;
}): TOrder[] => state.profileOrders.orders;
export const selectProfileOrdersLoading = (state: {
  profileOrders: TProfileOrdersState;
}): boolean => state.profileOrders.isLoading;
export default profileOrdersSlice.reducer;
