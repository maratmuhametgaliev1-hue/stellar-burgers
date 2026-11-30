import reducer, {
  addConstructorItems,
  moveConstructorItems,
  removeConstructorItems,
  removeConstructorItemsAll,
} from '../constructorSlice';

import type { TConstructorIngredient, TIngredient } from '../../../utils/types';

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

const main: TIngredient = {
  _id: 'main-id',
  name: 'Начинка',
  type: 'main',
  proteins: 20,
  fat: 20,
  carbohydrates: 20,
  calories: 200,
  price: 200,
  image: 'main.png',
  image_large: 'main-large.png',
  image_mobile: 'main-mobile.png',
};

const mainItem: TConstructorIngredient = {
  ...main,
  id: 'main-item-id',
};

describe('Редьюсер burgerConstructor', () => {
  test('Возвращает начальное состояние для неизвестного экшена', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual({
      bun: null,
      constructorItems: [],
      maxId: 0,
    });
  });

  test('Добавляет булку в конструктор', () => {
    const state = reducer(undefined, addConstructorItems(bun));

    expect(state.bun).toMatchObject({
      ...bun,
      id: expect.any(String) as string,
    });
    expect(state.constructorItems).toEqual([]);
  });

  test('Добавляет начинку в конструктор', () => {
    const state = reducer(undefined, {
      type: addConstructorItems.type,
      payload: mainItem,
    });

    expect(state).toEqual({
      bun: null,
      constructorItems: [mainItem],
      maxId: 0,
    });
  });

  test('Удаляет начинку из конструктора по id', () => {
    const state = reducer(
      {
        bun: null,
        constructorItems: [mainItem],
        maxId: 0,
      },
      removeConstructorItems(mainItem.id)
    );

    expect(state).toEqual({
      bun: null,
      constructorItems: [],
      maxId: 0,
    });
  });

  test('Очищает булку и все начинки из конструктора', () => {
    const state = reducer(
      {
        bun: { ...bun, id: 'bun-item-id' },
        constructorItems: [mainItem],
        maxId: 0,
      },
      removeConstructorItemsAll()
    );

    expect(state).toEqual({
      bun: null,
      constructorItems: [],
      maxId: 0,
    });
  });

  test('Меняет порядок начинок в конструкторе', () => {
    const secondItem: TConstructorIngredient = {
      ...main,
      _id: 'second-main-id',
      name: 'Вторая начинка',
      id: 'second-main-item-id',
    };

    const state = reducer(
      {
        bun: null,
        constructorItems: [mainItem, secondItem],
        maxId: 0,
      },
      moveConstructorItems({ from: 0, to: 1 })
    );

    expect(state.constructorItems).toEqual([secondItem, mainItem]);
  });
});
