import { CurrencyIcon, Counter } from '@krgaa/react-developer-burger-ui-components';
import { useDrag } from 'react-dnd';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { getIngredientCounts } from '@services/slices/burgerConstructorSlice.js';

import styles from './burger-ingredients-item.module.css';

function BurgerIngredientsItem({ item }) {
  const location = useLocation();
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
    <Link
      className={styles.link}
      to={`/ingredients/${item._id}`}
      key={item._id}
      state={{ background: location }}
    >
      <li className={styles.ingredient} ref={drag}>
        <img className={styles.image} src={item.image} alt={item.name} />
        <div className={styles.price}>
          <span className="mr-2">{item.price}</span>
          <CurrencyIcon type="primary" />
        </div>
        <span className={styles.name}>{item.name}</span>
        {count ? <Counter count={count} /> : undefined}
      </li>
    </Link>
  );
}

export default BurgerIngredientsItem;
