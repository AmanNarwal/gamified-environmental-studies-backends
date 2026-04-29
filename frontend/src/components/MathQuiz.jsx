import React, { useState } from 'react';
import './Activities.css';

const MathQuiz = ({ onComplete }) => {
  const [score, setScore] = useState(0);
  const [step, setStep] = useState(0);

  const questions = [
    { q: 'What is 15 * 6?', options: ['80', '90', '100', '110'], answer: '90' },
    { q: 'Solve: 144 / 12', options: ['12', '14', '16', '10'], answer: '12' },
    { q: 'Add: 345 + 155', options: ['400', '490', '500', '510'], answer: '500' },
    { q: 'Subtract: 1000 - 345', options: ['655', '755', '645', '745'], answer: '655' },
    { q: 'Calculate: 8 * 12', options: ['86', '96', '76', '106'], answer: '96' }
  ];

  const handleAnswer = (option) => {
    let currentScore = score;
    if (option === questions[step].answer) {
      currentScore += 20;
      setScore(currentScore);
    }
    
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setTimeout(() => onComplete('MathQuiz', currentScore), 100);
    }
  };

  return (
    <div className="activity-card">
      <h3>🧠 Math Quiz Challenge</h3>
      <p>Question {step + 1} of {questions.length}</p>
      <h4>{questions[step].q}</h4>
      <div className="quiz-options">
        {questions[step].options.map(opt => (
          <button key={opt} onClick={() => handleAnswer(opt)} className="quiz-btn">{opt}</button>
        ))}
      </div>
    </div>
  );
};

export default MathQuiz;
