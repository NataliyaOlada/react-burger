import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { useFormWithValidation } from '@components/hooks/use-form-with-validation.js';
import { register } from '@services/user/actions.js';
import { selectError, selectIsLoading } from '@services/user/slice.js';
import { validators } from '@utils/validators.js';

import styles from './register-page.module.css';

const RegisterPage = () => {
  const dispatch = useDispatch();

  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  const { values, handleChange, errors, isValid } = useFormWithValidation({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      return;
    }
    dispatch(register(values));
  };

  return (
    <main className={styles.main}>
      <h1 className={`${styles.title} text text_type_main-medium pb-6`}>Регистрация</h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className="pb-6">
          <Input
            type={'text'}
            placeholder={'Имя'}
            name={'name'}
            size={'default'}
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
            value={values.password}
            errorText={
              !errors.password && values.password ? validators.password.message : ''
            }
            onChange={handleChange}
          />
        </div>
        <Button
          type="primary"
          size="medium"
          htmlType="submit"
          disabled={!isValid || isLoading}
        >
          Зарегистрироваться
        </Button>
        {error && <p className="error form-error">{error}</p>}
      </form>
      <p className="text text_type_main-default text_color_inactive pt-20 pb-4">
        Уже зарегистрированы?
        <Link className={styles.link} to="/login">
          Войти
        </Link>
      </p>
    </main>
  );
};

export default RegisterPage;
