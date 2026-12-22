import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import { selectIngredients } from '@services/slices/ingredientsSlice.js';
import { fetchIngredients } from '@services/thunks.js';

import styles from './ingredient-details.module.css';

function IngredientDetails() {
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);
  const { id } = useParams();

  const currentIngredient = ingredients.find((ingredient) => ingredient._id === id);

  useEffect(() => {
    if (!ingredients.length) {
      dispatch(fetchIngredients());
    }
  }, [dispatch]);

  return (
    <>
      {currentIngredient && (
        <div className={styles.item}>
          <img
            className={styles.image}
            src={currentIngredient.image_large}
            alt={currentIngredient.name}
          />
          <h3 className={styles.name}>{currentIngredient.name}</h3>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <p className="text text_type_main-default text_color_inactive">
                Калории, ккал
              </p>
              <p className="text text_type_main-default text_color_inactive">
                {currentIngredient.calories}
              </p>
            </li>
            <li className={styles.listItem}>
              <p className="text text_type_main-default text_color_inactive">Белки, г</p>
              <p className="text text_type_main-default text_color_inactive">
                {currentIngredient.proteins}
              </p>
            </li>
            <li className={styles.listItem}>
              <p className="text text_type_main-default text_color_inactive">Жиры, г</p>
              <p className="text text_type_main-default text_color_inactive">
                {currentIngredient.fat}
              </p>
            </li>
            <li className={styles.listItem}>
              <p className="text text_type_main-default text_color_inactive">
                Углеводы, г
              </p>
              <p className="text text_type_main-default text_color_inactive">
                {currentIngredient.carbohydrates}
              </p>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}

export default IngredientDetails;
