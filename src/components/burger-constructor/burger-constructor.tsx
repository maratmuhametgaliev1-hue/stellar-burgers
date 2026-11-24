import { BurgerConstructorUI } from '@ui';
import { useMemo } from 'react';
import { useDrop } from 'react-dnd';
import { useNavigate } from 'react-router-dom';

import {
  selectItems,
  selectBun,
  addConstructorItems,
} from '../../services/slices/constructorSlice';
import {
  createOrder,
  selectOrderRequest,
  selectOrderModalData,
  closeOrderModal,
} from '../../services/slices/orderSlice';
import { selectUser } from '../../services/slices/userSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';

import type { TConstructorIngredient, TIngredient } from '../../utils/types';

export const BurgerConstructor = (): React.JSX.Element | null => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const ingredients = useAppSelector(selectItems);
  const bun = useAppSelector(selectBun);
  const orderRequest = useAppSelector(selectOrderRequest);
  const orderModalData = useAppSelector(selectOrderModalData);
  const user = useAppSelector(selectUser);

  const constructorItems = { bun, ingredients };

  const [{ isHover }, dropTarget] = useDrop({
    accept: 'ingredient',
    drop(item: TIngredient) {
      dispatch(addConstructorItems(item));
    },
    collect: (monitor) => ({ isHover: monitor.isOver() }),
  });

  const onOrderClick = (): void => {
    if (!bun || orderRequest) return;
    if (!user) {
      void navigate('/login');
      return;
    }
    const ingredientsId = [bun._id, ...ingredients.map((item) => item._id), bun._id];
    void dispatch(createOrder(ingredientsId));
  };

  const closeOrderModalHandler = (): void => {
    dispatch(closeOrderModal());
  };

  const price = useMemo(
    () =>
      (bun ? bun.price * 2 : 0) +
      ingredients.reduce((s: number, v: TConstructorIngredient) => s + v.price, 0),
    [bun, ingredients]
  );

  return (
    <div
      ref={(node) => {
        dropTarget(node);
      }}
      style={{ outline: isHover ? '2px dashed #4C4CFF' : 'none', borderRadius: '20px' }}
    >
      <BurgerConstructorUI
        price={price}
        orderRequest={orderRequest}
        constructorItems={constructorItems}
        orderModalData={orderModalData}
        onOrderClick={onOrderClick}
        closeOrderModal={closeOrderModalHandler}
      />
    </div>
  );
};
