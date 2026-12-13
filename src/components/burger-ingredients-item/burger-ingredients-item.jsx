import { CurrencyIcon, Counter } from '@krgaa/react-developer-burger-ui-components';
import { useDrag } from 'react-dnd';
import { useSelector } from 'react-redux';

import { getIngredientCounts } from '@services/slices/burgerConstructorSlice.js';

import styles from './burger-ingredients-item.module.css';

function BurgerIngredientsItem({ item, onClick }) {
  const counts = useSelector(getIngredientCounts);
  const count = counts[item._id] || 0;

  const [, drag] = useDrag({
    type: item.type === 'bun' ? 'BUN' : 'INGREDIENT', // 'BUN' или 'INGREDIENT'
    item: () => ({ ...item }), // Данные, которые "летят" за курсором
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <li
      className={styles.ingredient}
      onClick={(event) => onClick(event, item)}
      ref={drag}
    >
      <img className={styles.image} src={item.image} alt={item.name} />
      <div className={styles.price}>
        <span className="mr-2">{item.price}</span>
        <CurrencyIcon type="primary" />
      </div>
      <span className={styles.name}>{item.name}</span>
      {count ? <Counter count={count} /> : undefined}
    </li>
  );
}

export default BurgerIngredientsItem;
