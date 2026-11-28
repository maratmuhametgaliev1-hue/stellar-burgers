import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { orderBurgerApi, getOrderByNumberApi } from '../../utils/burger-api';
import { removeConstructorItemsAll } from './constructorSlice';

import type { TOrder } from '../../utils/types';
import type { PayloadAction } from '@reduxjs/toolkit';

export const createOrder = createAsyncThunk<TOrder, string[]>(
  'order/create',
  async (ingredients, { dispatch }) => {
    const res = await orderBurgerApi(ingredients);
    dispatch(removeConstructorItemsAll());
    return res.order;
  }
);

export const fetchOrderByNumber = createAsyncThunk<TOrder, number>(
  'order/fetch',
  async (number) => {
    const res = await getOrderByNumberApi(number);
    return res.orders[0];
  }
);

type TOrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  currentOrder: TOrder | null;
  error: string | null;
};
const initialState: TOrderState = {
  orderRequest: false,
  orderModalData: null,
  currentOrder: null,
  error: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    closeOrderModal: (state) => {
      state.orderModalData = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<TOrder>) => {
        state.orderRequest = false;
        state.orderModalData = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.error.message ?? 'Ошибка';
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action: PayloadAction<TOrder>) => {
        state.currentOrder = action.payload;
      });
  },
});

export const { closeOrderModal } = orderSlice.actions;
export const selectOrderRequest = (state: { order: TOrderState }): boolean =>
  state.order.orderRequest;
export const selectOrderModalData = (state: { order: TOrderState }): TOrder | null =>
  state.order.orderModalData;
export const selectCurrentOrder = (state: { order: TOrderState }): TOrder | null =>
  state.order.currentOrder;
export default orderSlice.reducer;
