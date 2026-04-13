import css from './Options.module.css';

const Options = ({ onUpdate, totalFeedback, onReset }) => {
  return (
    <div className={css.options__container}>
      <button
        className={css.options__button}
        onClick={() => onUpdate('good')}
      >
        Good
      </button>
      <button
        className={css.options__button}
        onClick={() => onUpdate('neutral')}
      >
        Neutral
      </button>
      <button className={css.options__button} onClick={() => onUpdate('bad')}>
        Bad
      </button>
      {totalFeedback > 0 && (
        <button className={css.options__button} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
};

export default Options;
