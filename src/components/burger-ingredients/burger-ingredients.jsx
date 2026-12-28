import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useRef, useState } from 'react';

import BurgerIngredientsList from '@components/burger-ingredients-list/burger-ingredients-list.jsx';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = () => {
  const [activeTab, setActiveTab] = useState('bun');

  // Рефы для секций ингредиентов
  const ingredientsRefs = useRef({
    bun: null,
    main: null,
    sauce: null,
  });

  // Определяем активную вкладку по положению элементов
  const onScroll = () => {
    const elements = [
      { type: 'bun', el: ingredientsRefs.current.bun },
      { type: 'main', el: ingredientsRefs.current.main },
      { type: 'sauce', el: ingredientsRefs.current.sauce },
    ];

    let closest = null;
    let minDistance = Infinity;

    elements.forEach(({ type, el }) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const distance = rect.top; // Расстояние от верха видимой области

      // Берём первый элемент, который виден (top >= 0) и ближе всего к верху
      if (distance >= 0 && distance < minDistance) {
        minDistance = distance;
        closest = type;
      }
    });

    // Обновляем активную вкладку, если нашли подходящий элемент
    if (closest) {
      setActiveTab(closest);
    }
  };

  return (
    <>
      <section className={styles.burger_ingredients}>
        <nav>
          <ul className={styles.menu}>
            <Tab
              value="bun"
              active={activeTab === 'bun'}
              onClick={() => {
                /* TODO */
              }}
            >
              Булки
            </Tab>
            <Tab
              value="main"
              active={activeTab === 'main'}
              onClick={() => {
                /* TODO */
              }}
            >
              Начинки
            </Tab>
            <Tab
              value="sauce"
              active={activeTab === 'sauce'}
              onClick={() => {
                /* TODO */
              }}
            >
              Соусы
            </Tab>
          </ul>
        </nav>
        <div className={`${styles['ingredients']} custom-scroll`} onScroll={onScroll}>
          <div ref={(node) => (ingredientsRefs.current.bun = node)}>
            <BurgerIngredientsList type="bun" />
          </div>
          <div ref={(node) => (ingredientsRefs.current.main = node)}>
            <BurgerIngredientsList type="main" />
          </div>
          <div ref={(node) => (ingredientsRefs.current.sauce = node)}>
            <BurgerIngredientsList type="sauce" />
          </div>
        </div>
      </section>
    </>
  );
};
