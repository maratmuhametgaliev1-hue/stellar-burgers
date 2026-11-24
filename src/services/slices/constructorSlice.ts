import { createSlice, nanoid } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TConstructorIngredient, TIngredient } from '@utils/types';

export type IConstructorState = {
  bun: TConstructorIngredient | null;
  constructorItems: TConstructorIngredient[];
  maxId: number;
};

const initialState: IConstructorState = {
  bun: null,
  constructorItems: [],
  maxId: 0,
};

const constructorSlice = createSlice({
  name: 'constructorItems',
  initialState,
  reducers: {
    addConstructorItems: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        const item = action.payload;
        if (item.type === 'bun') {
          state.bun = item;
        } else {
          state.constructorItems.push(item);
        }
      },
      prepare: (item: TIngredient) => ({
        payload: { ...item, id: nanoid() },
      }),
    },
    removeConstructorItems: (state, action: PayloadAction<string>) => {
      state.constructorItems = state.constructorItems.filter(
        (x) => x.id !== action.payload
      );
    },
    removeConstructorItemsAll: (state) => {
      state.constructorItems = [];
      state.bun = null;
    },
    moveConstructorItems: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      const [moved] = state.constructorItems.splice(from, 1);
      state.constructorItems.splice(to, 0, moved);
    },
  },
  selectors: {
    selectItems: (sliceState) => sliceState.constructorItems,
    selectBun: (sliceState) => sliceState.bun,
  },
});

export const {
  addConstructorItems,
  removeConstructorItems,
  removeConstructorItemsAll,
  moveConstructorItems,
} = constructorSlice.actions;

export const { selectItems, selectBun } = constructorSlice.selectors;
export default constructorSlice.reducer;
