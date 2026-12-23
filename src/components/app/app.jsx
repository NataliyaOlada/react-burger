import { useCallback, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header.jsx';
import IngredientDetails from '@components/ingredient-details/ingredient-details.jsx';
import Modal from '@components/modal/modal.jsx';
import { ProtectedRoute } from '@components/protected-route/protected-route.jsx';
import FeedPage from '@pages/feed-page/feed-page.jsx';
import ForgotPasswordPage from '@pages/forgot-password-page/forgot-password-page.jsx';
import Home from '@pages/home/home.jsx';
import LoginPage from '@pages/login-page/login-page.jsx';
import NotFound404 from '@pages/not-found-404/not-found-404.jsx';
import ProfileOrderPage from '@pages/profile-order-page/profile-order-page.jsx';
import ProfilePage from '@pages/profile-page/profile-page.jsx';
import RegisterPage from '@pages/register-page/register-page.jsx';
import ResetPasswordPage from '@pages/reset-password-page/reset-password-page.jsx';
import { clearSelectedIngredient } from '@services/slices/selectedIngredientSlice.js';
import { fetchIngredients } from '@services/thunks.js';
import { checkUserAuth } from '@services/user/actions.js';

import styles from './app.module.css';

export const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const background = location.state?.background;

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(checkUserAuth());
    dispatch(fetchIngredients());
  }, [dispatch]);

  const handleModalClose = useCallback(() => {
    dispatch(clearSelectedIngredient());
    navigate('/');
  }, [dispatch, navigate]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={background || location}>
        <Route path="/" element={<ProtectedRoute component={<Home />} />} />
        <Route
          path="/ingredients/:id"
          element={
            <div>
              <p className={`${styles.detailHeader} text_type_main-large pt-5`}>
                Детали ингредиента
              </p>
              <IngredientDetails />
            </div>
          }
        />
        <Route
          path="/register"
          element={<ProtectedRoute onlyUnAuth component={<RegisterPage />} />}
        />
        <Route
          path="/login"
          element={<ProtectedRoute onlyUnAuth component={<LoginPage />} />}
        />
        <Route
          path="/forgot-password"
          element={<ProtectedRoute onlyUnAuth component={<ForgotPasswordPage />} />}
        />
        <Route
          path="/reset-password"
          element={<ProtectedRoute onlyUnAuth component={<ResetPasswordPage />} />}
        />
        <Route path="/profile" element={<ProtectedRoute component={<ProfilePage />} />}>
          <Route path="orders" element={<ProfileOrderPage />} />
        </Route>
        <Route path="/feed" element={<FeedPage />} />
        <Route path="*" element={<NotFound404 />} />
      </Routes>
      {background && (
        <Routes>
          <Route
            path="/ingredients/:id"
            element={
              <Modal title="Детали ингредиента" onClose={handleModalClose}>
                <IngredientDetails />
              </Modal>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;
