import { useEffect, useState } from 'react';
import Description from '../Description/Description';
import Options from '../Options/Options';
import Feedback from '../Feedback/Feedback';
import Notification from '../Notification/Notification';

const App = () => {
  const [count, setCount] = useState(() => {
    const feedbackSaved = localStorage.getItem('feedback');

    const feedbackBase = {
      good: 0,
      neutral: 0,
      bad: 0,
    };

    if (feedbackSaved !== null) {
      try {
        return JSON.parse(feedbackSaved);
      } catch {
        return feedbackBase;
      }
    }

    return feedbackBase;
  });

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(count));
  }, [count]);

  const updateFeedback = (feedbackType) => {
    setCount((prevCount) => ({
      ...prevCount,
      [feedbackType]: prevCount[feedbackType] + 1,
    }));
  };

  const totalFeedback = count.good + count.neutral + count.bad;

  const positiveFeedback = Math.round((count.good / totalFeedback) * 100);

  const updateReset = () => {
    setCount({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };
  return (
    <div>
      <Description />
      <Options
        onUpdate={updateFeedback}
        onReset={updateReset}
        totalFeedback={totalFeedback}
      />
      {totalFeedback > 0 ? (
        <Feedback
          valueGood={count.good}
          valueNeutral={count.neutral}
          valueBad={count.bad}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
};

export default App;
