import React, { useState } from "react";
import "./Quiz.css"; 

const questions = [
  {
  question: "Which planet is known as the Red Planet?",
  options: ["Earth", "Mars", "Jupiter", "Saturn"],
  answer: "Mars",
},
{
  question: "How many legs does a spider have?",
  options: ["6", "8", "4", "10"],
  answer: "8",
},
  
  {
    question: "What is the capital of France?",
    options: ["Madrid", "Berlin", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "Who is the CEO of Tesla?",
    options: ["Jeff Bezos", "Elon Musk", "Bill Gates", "Sundar Pichai"],
    answer: "Elon Musk",
  },
];

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);

  const handleOptionClick = (option) => {
    setSelected(option);
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelected("");
    setCurrent(current + 1);
  };

  return (
    <div className="quiz-container">
      {current < questions.length ? (
        <div>
          <h2>{questions[current].question}</h2>
          <ul>
            {questions[current].options.map((option, index) => (
              <li
                key={index}
                onClick={() => handleOptionClick(option)}
                className={`option ${
                  selected === option
                    ? option === questions[current].answer
                      ? "correct"
                      : "wrong"
                    : ""
                }`}
              >
                {option}
              </li>
            ))}
          </ul>
          {selected && (
            <button onClick={handleNext} className="next-btn">
              Next
            </button>
          )}
        </div>
      ) : (
        <h2 className="score">Quiz Finished! Your score: {score}</h2>
      )}
    </div>
  );
};

export default Quiz;
