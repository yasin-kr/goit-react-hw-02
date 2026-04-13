import css from './Description.module.css';
const Description = () => {
  return (
    <div className={css.description__container}>
      <h1 className={css.description__header}>Sip Happens Café</h1>
      <p className={css.description__paragraph}>
        Please leave your feedback about our service by selecting one of the
        options below.
      </p>
    </div>
  );
};

export default Description;
