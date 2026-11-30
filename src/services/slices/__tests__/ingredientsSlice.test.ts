import reducer, { fetchIngredients } from '../ingredientsSlice';

import type { TIngredient } from '../../../utils/types';

const bun: TIngredient = {
  _id: 'bun-id',
  name: 'Булка',
  type: 'bun',
  proteins: 10,
  fat: 10,
  carbohydrates: 10,
  calories: 100,
  price: 100,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png',
};

describe('Редьюсер ingredientsSlice', () => {
  test('Возвращает начальное состояние для неизвестного экшена', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual({
      ingredients: [],
      isLoading: false,
      error: null,
    });
  });

  test('Обрабатывает fetchIngredients.pending', () => {
    const state = reducer(undefined, fetchIngredients.pending('request-id', undefined));

    expect(state).toEqual({
      ingredients: [],
      isLoading: true,
      error: null,
    });
  });

  test('Обрабатывает fetchIngredients.fulfilled', () => {
    const state = reducer(
      undefined,
      fetchIngredients.fulfilled([bun], 'request-id', undefined)
    );

    expect(state).toEqual({
      ingredients: [bun],
      isLoading: false,
      error: null,
    });
  });

  test('Обрабатывает fetchIngredients.rejected', () => {
    const state = reducer(
      undefined,
      fetchIngredients.rejected(new Error('Ошибка загрузки'), 'request-id', undefined)
    );

    expect(state).toEqual({
      ingredients: [],
      isLoading: false,
      error: 'Ошибка загрузки',
    });
  });
});
