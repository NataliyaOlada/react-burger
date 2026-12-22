import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

import { useFormWithValidation } from '@components/hooks/use-form-with-validation.js';
import { logout, updateUser } from '@services/user/actions.js';
import { selectUser } from '@services/user/slice.js';
import { validators } from '@utils/validators.js';

import styles from './profile-page.module.css';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isProfileRoute = location.pathname === '/profile'; // <-- проверяем, что мы именно на /profile

  const user = useSelector(selectUser);

  const { values, handleChange, updateValue, errors, isValid } = useFormWithValidation({
    name: user.name,
    email: user.email,
    password: '',
  });

  const valueChange =
    values.name !== user.name || values.email !== user.email || values.password !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      return;
    }
    dispatch(updateUser(values));
  };

  const handleReset = (e) => {
    e.preventDefault();
    updateValue({
      name: user.name,
      email: user.email,
      password: '',
    });
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <main className={styles.main}>
      <nav className={`${styles.nav} pr-15`}>
        <ul className={`${styles.list}`}>
          <li className={`${styles.item}`}>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${styles.link} text text_type_main-medium ${
                  isActive ? 'text_color_primary' : 'text_color_inactive'
                }`
              }
            >
              Профиль
            </NavLink>
          </li>
          <li className={`${styles.item}`}>
            <NavLink
              to="/profile/orders"
              className={({ isActive }) =>
                `${styles.link} text text_type_main-medium ${
                  isActive ? 'text_color_primary' : 'text_color_inactive'
                }`
              }
            >
              История заказов
            </NavLink>
          </li>
          <li className={`${styles.item}`}>
            <NavLink
              to="/login"
              className={`${styles.link} text text_type_main-medium text_color_inactive`}
              onClick={handleLogout}
            >
              Выход
            </NavLink>
          </li>
        </ul>
        <p
          className={`${styles.text} text text_type_main-default text_color_inactive pt-20 pb-4`}
        >
          В этом разделе вы можете изменить свои персональные данные
        </p>
      </nav>

      <Outlet />

      {/* Форма рендерится только если мы на маршруте /profile */}
      {isProfileRoute && (
        <div className={styles.editSection}>
          <form
            className={styles.form}
            noValidate
            onSubmit={handleSubmit}
            onReset={handleReset}
          >
            <div className="pb-6">
              <Input
                type={'text'}
                placeholder={'Имя'}
                name={'name'}
                size={'default'}
                icon={'EditIcon'}
                value={values.name}
                onChange={handleChange}
                error={!errors.name && values.name}
                errorText={!errors.name && values.name ? validators.name.message : ''}
              />
            </div>
            <div className="pb-6">
              <EmailInput
                placeholder={'E-mail'}
                size="default"
                name={'email'}
                icon={'EditIcon'}
                value={values.email}
                errorText={!errors.email && values.email ? validators.email.message : ''}
                onChange={handleChange}
              />
            </div>
            <div className="pb-6">
              <PasswordInput
                placeholder={'Пароль'}
                size="default"
                name={'password'}
                icon={'EditIcon'}
                value={values.password}
                errorText={
                  !errors.password && values.password ? validators.password.message : ''
                }
                onChange={handleChange}
              />
            </div>
            {valueChange ? (
              <>
                <Button type="primary" size="medium" htmlType="reset">
                  Oтмена
                </Button>
                <Button
                  extraClass="ml-5"
                  type="primary"
                  size="medium"
                  htmlType="submit"
                  disabled={!isValid}
                >
                  Сохранить
                </Button>
              </>
            ) : undefined}
          </form>
        </div>
      )}
    </main>
  );
};

export default ProfilePage;
