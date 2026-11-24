import { BurgerIngredientUI } from '@ui';
import { memo } from 'react';
import { useDrag } from 'react-dnd';
import { useLocation } from 'react-router-dom';

import { addConstructorItems } from '../../services/slices/constructorSlice';
import { useAppDispatch } from '../../services/store';

import type { TBurgerIngredientProps } from './type';

export const BurgerIngredient = memo(function BurgerIngredient({
  ingredient,
  count,
}: TBurgerIngredientProps): React.JSX.Element {
  const location = useLocation();
  const dispatch = useAppDispatch();

  const [{ isDrag }, dragRef] = useDrag({
    type: 'ingredient',
    item: ingredient,
    collect: (monitor) => ({
      isDrag: monitor.isDragging(),
    }),
  });

  const handleAdd = (): void => {
    dispatch(addConstructorItems(ingredient));
  };

  return (
    <div
      ref={(node) => {
        dragRef(node);
      }}
      style={{ opacity: isDrag ? 0.5 : 1 }}
    >
      <BurgerIngredientUI
        ingredient={ingredient}
        count={count}
        locationState={{ background: location }}
        handleAdd={handleAdd}
      />
    </div>
  );
});
