import { useSelector } from 'react-redux';

import BurgerIngredientsItem from '@components/burger-ingredients-item/burger-ingredients-item.jsx';

import styles from './burger-ingredients-list.module.css';

function BurgerIngredientsList({ type, onClick }) {
  const { ingredients } = useSelector((state) => state.ingredients);
  const group = ingredients.filter((elem) => elem.type === type);
  const groups = {
    bun: 'Булки',
    sauce: 'Соусы',
    main: 'Начинки',
  };
  return (
    <div className={styles.group}>
      <h2>{groups[type]}</h2>
      <ul className={styles.ingredients}>
        {group.map((item) => (
          <BurgerIngredientsItem
            key={item._id}
            item={item}
            onClick={(event, item) => onClick(event, item)}
          />
        ))}
      </ul>
    </div>
  );
}

export default BurgerIngredientsList;
