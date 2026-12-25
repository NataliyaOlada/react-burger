import {
  ConstructorElement,
  CurrencyIcon,
  Button,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrop } from 'react-dnd';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { BurgerConstructorItem } from '@components/burger-constructor-item/burger-constructor-item.jsx';
import Modal from '@components/modal/modal.jsx';
import OrderDetails from '@components/order-details/order-details.jsx';
import { useModal } from '@hooks/useModal.js';
import {
  addIngredient,
  getTotalPrice,
  removeIngredient,
  setBun,
} from '@services/slices/burgerConstructorSlice.js';
import { createOrder } from '@services/thunks.js';
import { isTokenExists } from '@utils/tokens.js';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = () => {
  const totalPrice = useSelector(getTotalPrice);
  const dispatch = useDispatch();
  const { bun, ingredients } = useSelector((state) => state.burgerConstructor);
  const { order, isLoading, error } = useSelector((state) => state.order);

  const { isModalOpen, openModal, closeModal } = useModal();

  const navigate = useNavigate();

  const handleCreateOrder = () => {
    // Проверка авторизации
    if (!isTokenExists()) {
      // Сохранение текущего пути, чтобы вернуться после логина
      sessionStorage.setItem('returnPath', window.location.pathname);
      navigate('/login');
      return;
    }

    const orderIngredients = [bun._id, ...ingredients.map((item) => item._id), bun._id];
    dispatch(createOrder(orderIngredients));
    openModal();
  };

  const [, drop] = useDrop({
    accept: ['BUN', 'INGREDIENT'], // Принимаем оба типа
    drop: (item, monitor) => {
      const type = monitor.getItemType();

      if (type === 'BUN') {
        dispatch(setBun(item));
      } else if (type === 'INGREDIENT') {
        dispatch(addIngredient(item));
      }
    },
    collect: (monitor) => ({
      isHover: monitor.isOver(),
    }),
  });

  function deleteIngredient(item) {
    dispatch(removeIngredient(item.key));
  }

  function handleCloseOrderDetails() {
    closeModal();
  }

  return (
    <section className={styles.burger_constructor} ref={drop}>
      {bun ? (
        <ConstructorElement
          extraClass={styles.itemTopBottom}
          price={bun.price}
          text={bun.name + ' (верх)'}
          thumbnail={bun.image}
          type="top"
          isLocked={true}
        />
      ) : (
        <div
          className={`${styles['empty-element']} constructor-element constructor-element_pos_top ml-10`}
        >
          <div className={`${styles['empty-element-text']} text text_type_main-default`}>
            Перетащите булку
          </div>
        </div>
      )}
      <div className={`${styles['components']} custom-scroll`}>
        {ingredients?.length ? (
          ingredients.map((ingredient, index) => (
            <BurgerConstructorItem
              key={ingredient.key}
              ingredient={ingredient}
              index={index}
              deleteIngredient={deleteIngredient}
            />
          ))
        ) : (
          <div className={`${styles['empty-element']} constructor-element ml-6`}>
            <div
              className={`${styles['empty-element-text']} text text_type_main-default`}
            >
              Перетащите ингредиенты
            </div>
          </div>
        )}
      </div>
      {bun ? (
        <ConstructorElement
          extraClass={styles.itemTopBottom}
          price={bun.price}
          text={bun.name + ' (низ)'}
          thumbnail={bun.image}
          type="bottom"
          isLocked={true}
        />
      ) : (
        <div
          className={`${styles['empty-element']} constructor-element constructor-element_pos_bottom ml-10`}
        >
          <div className={`${styles['empty-element-text']} text text_type_main-default`}>
            Перетащите булку
          </div>
        </div>
      )}
      <div className={styles.total}>
        <div className={styles.price}>
          <span>{totalPrice}</span>
          <CurrencyIcon type="primary" />
        </div>
        <Button
          type="primary"
          size="large"
          htmlType="button"
          onClick={handleCreateOrder}
          disabled={isLoading || !bun}
        >
          {isLoading ? 'Оформление...' : 'Оформить заказ'}
        </Button>
        {order && isModalOpen && (
          <Modal onClose={handleCloseOrderDetails}>
            <OrderDetails order={order} />
          </Modal>
        )}
        {error && <div className="error">{error}</div>}
      </div>
    </section>
  );
};
