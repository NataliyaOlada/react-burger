import {
  Button,
  EmailInput,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { useFormWithValidation } from '@components/hooks/use-form-with-validation.js';
import { login } from '@services/user/actions.js';
import { selectError } from '@services/user/slice.js';

import styles from './login-page.module.css';

const LoginPage = () => {
  const dispatch = useDispatch();
  const error = useSelector(selectError);

  const { values, handleChange } = useFormWithValidation({
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(values));
  };

  return (
    <main className={styles.main}>
      <h1 className={`${styles.title} text text_type_main-medium pb-6`}>Вход</h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className="pb-6">
          <EmailInput
            placeholder={'E-mail'}
            size="default"
            name={'email'}
            value={values.email}
            onChange={handleChange}
          />
        </div>
        <div className="pb-6">
          <PasswordInput
            placeholder={'Пароль'}
            size="default"
            icon="ShowIcon"
            name={'password'}
            value={values.password}
            onChange={handleChange}
          />
        </div>
        <Button type="primary" size="medium" htmlType="submit">
          Войти
        </Button>
        {error && <p className="error form-error">{error}</p>}
      </form>
      <p className="text text_type_main-default text_color_inactive pt-20 pb-4">
        Вы — новый пользователь?
        <Link className={styles.link} to="/register">
          Зарегистрироваться
        </Link>
      </p>
      <p className="text text_type_main-default text_color_inactive">
        Забыли пароль?
        <Link className={styles.link} to="/forgot-password">
          Восстановить пароль
        </Link>
      </p>
    </main>
  );
};

export default LoginPage;
