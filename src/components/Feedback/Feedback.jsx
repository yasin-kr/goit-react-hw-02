import css from './Feedback.module.css';

const Feedback = ({
  valueGood,
  valueNeutral,
  valueBad,
  totalFeedback,
  positiveFeedback,
}) => {
  return (
    <div className={css.feedback__container}>
      <p className={css.feedback__item}>Good: {valueGood}</p>
      <p className={css.feedback__item}>Neutral: {valueNeutral}</p>
      <p className={css.feedback__item}>Bad: {valueBad}</p>
      <p className={css.feedback__item}>Total: {totalFeedback}</p>
      <p className={css.feedback__item}>Positive: {positiveFeedback}%</p>
    </div>
  );
};

export default Feedback;
