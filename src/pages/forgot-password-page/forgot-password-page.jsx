import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { useFormWithValidation } from '@components/hooks/use-form-with-validation.js';
import { passwordReset } from '@services/user/actions.js';
import { selectError } from '@services/user/slice.js';

import styles from './forgot-password-page.module.css';

const ForgotPasswordPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const error = useSelector(selectError);

  const passwordResetRequested = localStorage.getItem('passwordResetRequested');

  const { values, handleChange } = useFormWithValidation({
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(passwordReset(values));
    console.log('passwordResetRequested', passwordResetRequested);
    if (passwordResetRequested === 'true') {
      navigate('/reset-password');
    }
  };

  return (
    <main className={styles.main}>
      <h1 className={`${styles.title} text text_type_main-medium pb-6`}>
        Восстановление пароля
      </h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className="pb-6">
          <EmailInput
            placeholder={'Укажите e-mail'}
            size="default"
            name={'email'}
            value={values.email}
            onChange={handleChange}
          />
        </div>
        <Button type="primary" size="medium" htmlType="submit">
          Восстановить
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

export default ForgotPasswordPage;
