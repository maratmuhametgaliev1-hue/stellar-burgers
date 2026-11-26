import { IngredientsCategoryUI } from '@ui';
import { useMemo } from 'react';

import { selectBun, selectItems } from '../../services/slices/constructorSlice';
import { useAppSelector } from '../../services/store';

import type { TIngredient } from '../../utils/types';
import type { TIngredientsCategoryProps } from './type';

export const IngredientsCategory = ({
  title,
  titleRef,
  ingredients,
  ref,
}: TIngredientsCategoryProps): React.JSX.Element => {
  const bun = useAppSelector(selectBun);
  const constructorItems = useAppSelector(selectItems);

  const ingredientsCounters = useMemo(() => {
    const counters: Record<string, number> = {};

    constructorItems.forEach((ingredient: TIngredient) => {
      if (!counters[ingredient._id]) counters[ingredient._id] = 0;
      counters[ingredient._id]++;
    });

    if (bun) counters[bun._id] = 2;

    return counters;
  }, [constructorItems, bun]);

  return (
    <IngredientsCategoryUI
      title={title}
      titleRef={titleRef}
      ingredients={ingredients}
      ingredientsCounters={ingredientsCounters}
      ref={ref}
    />
  );
};
