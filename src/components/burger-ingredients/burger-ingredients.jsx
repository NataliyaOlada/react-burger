import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import BurgerIngredientsList from '@components/burger-ingredients-list/burger-ingredients-list.jsx';
import { useModal } from '@components/hooks/useModal.js';
import IngredientDetails from '@components/ingredient-details/ingredient-details.jsx';
import Modal from '@components/modal/modal.jsx';
import { setSelectedIngredient } from '@services/slices/selectedIngredientSlice.js';
import { typeIngredients } from '@utils/type-ingredients.js';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = ({ ingredients }) => {
  // Рефы для заголовков категорий
  const bunsRef = useRef(null);
  const saucesRef = useRef(null);
  const fillingsRef = useRef(null);

  // Состояние для активной вкладки
  const [activeTab, setActiveTab] = useState('bun');

  // Реф для контейнера с ингредиентами
  const ingredientsContainerRef = useRef(null);

  const groupsIngredients = typeIngredients.map((type) => {
    return {
      ...type,
      ingredients: ingredients?.length
        ? ingredients?.filter((item) => item.type === type.type)
        : [],
    };
  });

  const { isModalOpen, openModal, closeModal } = useModal();

  const dispatch = useDispatch(); // получаем доступ к диспатчу
  const selectedIngredient = useSelector((state) => state.selectedIngredient); // читаем состояние из стора

  // функция для обработки клика по ингредиенту
  const handleIngredientClick = (event, ingredient) => {
    if (event.type === 'click') {
      dispatch(setSelectedIngredient(ingredient)); // отправляем экшен в стор
      openModal();
    }
  };

  const calculateActiveTab = () => {
    if (
      !ingredientsContainerRef.current ||
      !bunsRef.current ||
      !saucesRef.current ||
      !fillingsRef.current
    ) {
      return activeTab;
    }

    const bunsRect = bunsRef.current.getBoundingClientRect();
    const saucesRect = saucesRef.current.getBoundingClientRect();
    const fillingsRect = fillingsRef.current.getBoundingClientRect();

    // Функция: вычисляет, насколько заголовок «близок» к контейнеру
    const getProximityScore = (headerRect) => {
      const containerRect = ingredientsContainerRef.current.getBoundingClientRect();

      // Если заголовок полностью выше контейнера
      if (headerRect.bottom <= containerRect.top) {
        return headerRect.bottom - containerRect.top;
      }

      // Если заголовок полностью ниже контейнера
      if (headerRect.top >= containerRect.bottom) {
        return headerRect.top - containerRect.bottom;
      }

      // Заголовок пересекается с контейнером — считаем расстояние до центра контейнера
      const containerCenter = containerRect.top + containerRect.height / 2;
      const headerCenter = headerRect.top + headerRect.height / 2;
      return Math.abs(containerCenter - headerCenter);
    };

    const distanceToBuns = getProximityScore(bunsRect);
    const distanceToSauces = getProximityScore(saucesRect);
    const distanceToFillings = getProximityScore(fillingsRect);

    const minDistance = Math.min(distanceToBuns, distanceToSauces, distanceToFillings);

    if (minDistance === distanceToBuns) return 'bun';
    if (minDistance === distanceToSauces) return 'sauce';
    return 'main';
  };

  useEffect(() => {
    let timeoutId;
    let isMounted = true;

    const delayedHandleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (!isMounted) return;
        const newActiveTab = calculateActiveTab();
        if (newActiveTab !== activeTab) {
          setActiveTab(newActiveTab);
        }
      }, 100);
    };

    const scrollHandler = () => delayedHandleScroll();

    if (ingredientsContainerRef.current) {
      ingredientsContainerRef.current.addEventListener('scroll', scrollHandler);
    }

    return () => {
      isMounted = false;
      if (ingredientsContainerRef.current) {
        ingredientsContainerRef.current.removeEventListener('scroll', scrollHandler);
      }
      clearTimeout(timeoutId);
    };
  });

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
              ref={bunsRef}
            >
              Булки
            </Tab>
            <Tab
              value="main"
              active={activeTab === 'main'}
              onClick={() => {
                /* TODO */
              }}
              ref={fillingsRef}
            >
              Начинки
            </Tab>
            <Tab
              value="sauce"
              active={activeTab === 'sauce'}
              onClick={() => {
                /* TODO */
              }}
              ref={saucesRef}
            >
              Соусы
            </Tab>
          </ul>
        </nav>
        <div className={styles.ingredients} ref={ingredientsContainerRef}>
          {groupsIngredients.map((group) => (
            <BurgerIngredientsList
              key={group.id}
              group={group}
              onClick={handleIngredientClick}
            />
          ))}
        </div>
      </section>
      {isModalOpen && (
        <Modal title="Детали ингредиента" showModal={isModalOpen} onClose={closeModal}>
          <IngredientDetails currentIngredient={selectedIngredient} />
        </Modal>
      )}
    </>
  );
};
