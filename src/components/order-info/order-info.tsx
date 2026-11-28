import { Preloader, OrderInfoUI } from '@ui';
import { useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { selectFeedOrders } from '../../services/slices/feedSlice';
import { selectIngredients } from '../../services/slices/ingredientsSlice';
import {
  selectCurrentOrder,
  fetchOrderByNumber,
} from '../../services/slices/orderSlice';
import { selectProfileOrders } from '../../services/slices/profileOrdersSlice';
import { useAppDispatch, useAppSelector } from '../../services/store';

import type { TIngredient, TOrder } from '../../utils/types';

export const OrderInfo = (): React.JSX.Element => {
  const { number } = useParams<{ number: string }>();
  const dispatch = useAppDispatch();

  const ingredients: TIngredient[] = useAppSelector(selectIngredients);
  const feedOrders: TOrder[] = useAppSelector(selectFeedOrders);
  const profileOrders: TOrder[] = useAppSelector(selectProfileOrders);
  const currentOrder: TOrder | null = useAppSelector(selectCurrentOrder);

  const orderFromStore = useMemo(() => {
    return (
      feedOrders.find((o: TOrder) => o.number === Number(number)) ??
      profileOrders.find((o: TOrder) => o.number === Number(number)) ??
      currentOrder
    );
  }, [feedOrders, profileOrders, currentOrder, number]);

  useEffect(() => {
    if (number && !orderFromStore) {
      void dispatch(fetchOrderByNumber(Number(number)));
    }
  }, [number, orderFromStore, dispatch]);

  const orderData = orderFromStore;

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);
    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item: string) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing: TIngredient) => ing._id === item);
          if (ingredient) acc[item] = { ...ingredient, count: 1 };
        } else {
          acc[item].count++;
        }
        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc: number, item) => acc + item.price * item.count,
      0
    );

    return { ...orderData, ingredientsInfo, date, total };
  }, [orderData, ingredients]);

  if (!orderInfo) return <Preloader />;

  return (
    <>
      <p
        className="text text_type_digits-default"
        style={{ textAlign: 'center', marginBottom: '20px' }}
      >
        #{number?.padStart(6, '0')}
      </p>
      <OrderInfoUI orderInfo={orderInfo} />
    </>
  );
};
