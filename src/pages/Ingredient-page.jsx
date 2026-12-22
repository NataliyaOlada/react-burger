import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';

import IngredientDetails from '@components/ingredient-details/ingredient-details.jsx';
import Modal from '@components/modal/modal.jsx';

export const IngredientPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Проверяем, открыто ли модальное окно (например, из localStorage или query-параметра)
    const isOpenFromStorage = localStorage.getItem('isModalOpen') === 'true';
    const isOpenFromQuery = new URLSearchParams(location.search).get('modal') === 'true';
    setIsModalOpen(isOpenFromStorage || isOpenFromQuery);
  }, [location]);

  // Логика отображения: если isModalOpen — показываем модалку, иначе — полную страницу
  return (
    <div>
      {isModalOpen ? (
        <Modal
          ingredientId={id}
          onClose={() => {
            setIsModalOpen(false);
            localStorage.setItem('isModalOpen', 'false');
          }}
        />
      ) : (
        <IngredientDetails ingredientId={id} />
      )}
    </div>
  );
};

export default IngredientPage;
