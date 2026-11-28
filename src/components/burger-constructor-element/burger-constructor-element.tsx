import { BurgerConstructorElementUI } from '@ui';
import { memo, useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';

import {
  removeConstructorItems,
  moveConstructorItems,
} from '../../services/slices/constructorSlice';
import { useAppDispatch } from '../../services/store';

import type { BurgerConstructorElementProps } from './type';

export const BurgerConstructorElement = memo(function BurgerConstructorElement({
  ingredient,
  index,
  totalItems,
}: BurgerConstructorElementProps): React.JSX.Element {
  const dispatch = useAppDispatch();
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'constructor-ingredient',
    item: { id: ingredient.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'constructor-ingredient',
    hover(item: { id: string; index: number }) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) return;

      dispatch(moveConstructorItems({ from: dragIndex, to: hoverIndex }));
      item.index = hoverIndex;
    },
  });

  drag(drop(ref));

  const handleMoveDown = (): void => {
    dispatch(moveConstructorItems({ from: index, to: index + 1 }));
  };

  const handleMoveUp = (): void => {
    dispatch(moveConstructorItems({ from: index, to: index - 1 }));
  };

  const handleClose = (): void => {
    dispatch(removeConstructorItems(ingredient.id));
  };

  return (
    <div ref={ref} style={{ opacity: isDragging ? 0.5 : 1 }}>
      <BurgerConstructorElementUI
        ingredient={ingredient}
        index={index}
        totalItems={totalItems}
        handleMoveUp={handleMoveUp}
        handleMoveDown={handleMoveDown}
        handleClose={handleClose}
      />
    </div>
  );
});
