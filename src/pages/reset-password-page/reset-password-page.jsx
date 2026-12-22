import {
  Button,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { useFormWithValidation } from '@components/hooks/use-form-with-validation.js';
import { passwordResetReset } from '@services/user/actions.js';
import { selectError } from '@services/user/slice.js';

import styles from './reset-password-page.module.css';

const ResetPasswordPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const error = useSelector(selectError);

  const passwordResetRequested = localStorage.getItem('passwordResetRequested');
  const passwordResetResetRequested = localStorage.getItem(
    'passwordResetResetRequested'
  );

  const { values, handleChange } = useFormWithValidation({
    token: '',
    password: '',
  });

  if (passwordResetRequested !== 'true') {
    navigate('/forgot-password');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(passwordResetReset(values));
    console.log('passwordResetResetRequested', passwordResetResetRequested);
    if (passwordResetResetRequested === 'true') {
      navigate('/login');
    }
  };

  return (
    <main className={styles.main}>
      <h1 className={`${styles.title} text text_type_main-medium pb-6`}>
        Восстановление пароля
      </h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className="pb-6">
          <PasswordInput
            placeholder={'Введите новый пароль'}
            size="default"
            icon="ShowIcon"
            name={'password'}
            value={values.password}
            onChange={handleChange}
          />
        </div>
        <div className="pb-6">
          <Input
            type={'text'}
            placeholder={'Введите код из письма'}
            size={'default'}
            name={'token'}
            value={values.token}
            error={false}
            errorText={'Ошибка'}
            onChange={handleChange}
          />
        </div>
        <Button type="primary" size="medium" htmlType="submit">
          Сохранить
        </Button>
        {error && <p className="error form-error">{error}</p>}
      </form>
      <p className="text text_type_main-default text_color_inactive pt-20 pb-4">
        Вспомнили пароль?
        <Link className={styles.link} to="/login">
          Войти
        </Link>
      </p>
    </main>
  );
};

export default ResetPasswordPage;
