import React, { useState, useEffect } from 'react';
import './Activities.css';

const SpeedMath = ({ onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(30); 
  const [isActive, setIsActive] = useState(false);
  const [score, setScore] = useState(0);
  const [currentProblem, setCurrentProblem] = useState({ q: '', a: 0 });
  const [userAnswer, setUserAnswer] = useState('');

  const generateProblem = () => {
    const ops = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const n1 = Math.floor(Math.random() * 20) + 1;
    const n2 = Math.floor(Math.random() * 20) + 1;
    let answer = 0;
    
    if(op === '+') answer = n1 + n2;
    else if (op === '-') answer = n1 - n2;
    else answer = n1 * n2;

    setCurrentProblem({ q: `${n1} ${op} ${n2}`, a: answer });
    setUserAnswer('');
  };

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      onComplete('SpeedMath', score);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, score, onComplete]);

  const startGame = () => {
    setIsActive(true);
    setScore(0);
    setTimeLeft(30);
    generateProblem();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (parseInt(userAnswer) === currentProblem.a) {
      setScore(s => s + 10);
    }
    generateProblem();
  };

  return (
    <div className="activity-card">
      <h3>⚡ Speed Match (30s)</h3>
      <p>Solve as many problems as possible!</p>
      
      <div className="timer-display" style={{ width: '100px', height: '100px' }}>
        <h1 style={{ fontSize: '2.5rem' }}>{timeLeft}s</h1>
      </div>

      {!isActive && timeLeft === 30 && (
        <button className="start-btn" onClick={startGame}>Start Challenge</button>
      )}

      {isActive && (
        <form onSubmit={handleSubmit}>
          <h4 style={{ fontSize: '2rem' }}>{currentProblem.q} = ?</h4>
          <input 
            type="number" 
            value={userAnswer}
            onChange={e => setUserAnswer(e.target.value)}
            style={{ padding: '0.8rem', fontSize: '1.2rem', width: '100%', boxSizing: 'border-box', marginBottom: '1rem', textAlign: 'center' }}
            autoFocus
          />
          <button type="submit" className="start-btn">Submit</button>
          <p style={{ marginTop: '1rem', fontWeight: 'bold', color: 'var(--primary)' }}>Score: {score}</p>
        </form>
      )}

      {timeLeft === 0 && (
        <div>
          <h4>Time's Up! You scored {score} points.</h4>
          <button className="start-btn" onClick={startGame}>Play Again</button>
        </div>
      )}
    </div>
  );
};

export default SpeedMath;
