import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrag, useDrop } from 'react-dnd';
import { useDispatch, useSelector } from 'react-redux';

import { reorderIngredients } from '@services/slices/burgerConstructorSlice.js';

import styles from './burger-constructor-item.module.css';

export const BurgerConstructorItem = ({ ingredient, index, deleteIngredient }) => {
  const dispatch = useDispatch();
  const ingredients = useSelector((state) => state.burgerConstructor.ingredients);

  // Логика перетаскивания (drag)
  const [, drag] = useDrag({
    type: 'INGREDIENT_ITEM',
    item: () => ({ id: ingredient.key, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  // Логика сброса (drop)
  const [, drop] = useDrop({
    accept: 'INGREDIENT_ITEM',
    canDrop: () => true,
    drop: (item) => {
      const { id: draggedKey, index: oldIndex } = item;

      // Запрещаем сортировку булок перетаскиванием
      if (ingredient.type === 'bun') {
        return;
      }

      // Проверяем, что целевой индекс в пределах массива
      if (index >= 0 && index < ingredients.length) {
        // Оптимизация: если позиция не меняется — не отправляем экшен
        if (oldIndex !== index) {
          dispatch(reorderIngredients({ draggedKey, targetIndex: index }));
        }
      }
    },
    collect: (monitor) => ({
      canDrop: monitor.canDrop(),
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      className={styles.item}
      key={`item-${ingredient._id}`}
      ref={(node) => drag(drop(node))}
    >
      <DragIcon type="primary" key={`icon-${ingredient._id}`} />
      <ConstructorElement
        key={ingredient._id}
        price={ingredient.price}
        text={ingredient.name}
        thumbnail={ingredient.image}
        handleClose={() => deleteIngredient(ingredient)}
      />
    </div>
  );
};
