import React, { useState } from "react";
import { data } from "../../data.js";

const Quiz = () => {
  let [index, setIndex] = useState(0);
  let question = data[index];

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      <h2>
        {index + 1}. {question.question}
      </h2>

      <ul>
        <li>{question.option1}</li>
        <li>{question.option2}</li>
        <li>{question.option3}</li>
        <li>{question.option4}</li>
      </ul>

      <button
        onClick={() => {
          if (index < data.length - 1) {
            setIndex(index + 1);
          }
        }}
      >
        Next
      </button>

      <div className="index">
        {index + 1} of {data.length} questions
      </div>
    </div>
  );
};

export default Quiz;
