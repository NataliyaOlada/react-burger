import styles from './not-found-404.module.css';

const NotFound404 = () => {
  return (
    <div className={`${styles.container} text text_type_main-medium`}>
      <h1>404</h1>
      <p>Страница не найдена</p>
    </div>
  );
};

export default NotFound404;
