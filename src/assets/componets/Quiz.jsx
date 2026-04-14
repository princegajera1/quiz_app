import React, { useState } from "react";
import { data } from "./data.js";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index]);
  const [score, setScore] = useState(0);

  const checkAns = (ans) => {
    if (question.ans === ans) {
      setScore(score + 1);
    }

    const nextIndex = index + 1;

    if (nextIndex < data.length) {
      setIndex(nextIndex);
      setQuestion(data[nextIndex]);
    } else {
      alert(`Quiz Finished! Your Score: ${score + (question.ans === ans ? 1 : 0)}`);
    }
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <h2>
        {index + 1}. {question.question}
      </h2>

      <ul>
        <li onClick={() => checkAns(1)}>{question.option1}</li>
        <li onClick={() => checkAns(2)}>{question.option2}</li>
        <li onClick={() => checkAns(3)}>{question.option3}</li>
        <li onClick={() => checkAns(4)}>{question.option4}</li>
      </ul>

      <h3>Score: {score}</h3>
    </div>
  );
};

export default Quiz;