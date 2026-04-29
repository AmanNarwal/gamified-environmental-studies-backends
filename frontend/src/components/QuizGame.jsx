import React, { useState, useEffect } from 'react';
import './Activities.css';

const QuizGame = ({ subject, classLevel, onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isReview, setIsReview] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  useEffect(() => {
    // Generate questions based on subject and classLevel
    // Ensuring minimum 8 questions
    const generateQuestions = (sub, cls) => {
      let qList = [];
      const baseNum = cls * 2; // Increase difficulty with class
      
      if (sub === 'Mathematics') {
        for (let i = 0; i < 8; i++) {
            const a = Math.floor(Math.random() * baseNum * 2) + 1;
            const b = Math.floor(Math.random() * baseNum * 2) + 1;
            const isAdd = Math.random() > 0.5;
            const ans = isAdd ? a + b : Math.max(a, b) - Math.min(a, b);
            const text = isAdd ? `${a} + ${b}` : `${Math.max(a, b)} - ${Math.min(a, b)}`;
            
            qList.push({
                q: `What is ${text}?`,
                answer: ans.toString(),
                options: [ans.toString(), (ans + 2).toString(), (ans - 1).toString(), (ans + 5).toString()].sort(() => Math.random() - 0.5)
            });
        }
      } else if (sub === 'Science') {
        const scienceDB = {
            5: [
                { q: 'What force keeps us on Earth?', options: ['Gravity', 'Friction', 'Magnetism', 'Tension'], answer: 'Gravity' },
                { q: 'What gas do plants need?', options: ['CO2', 'Oxygen', 'Nitrogen', 'Helium'], answer: 'CO2' },
                { q: 'Which planet is closest to sun?', options: ['Mercury', 'Venus', 'Earth', 'Mars'], answer: 'Mercury' },
                { q: 'What is H2O?', options: ['Water', 'Salt', 'Air', 'Fire'], answer: 'Water' },
                { q: 'How many senses do humans have?', options: ['5', '4', '6', '7'], answer: '5' },
                { q: 'What part of plant does photosynthesis?', options: ['Leaves', 'Roots', 'Stem', 'Flower'], answer: 'Leaves' },
                { q: 'What is boiling point of water (C)?', options: ['100', '50', '90', '120'], answer: '100' },
                { q: 'Is sun a star or planet?', options: ['Star', 'Planet', 'Asteroid', 'Comet'], answer: 'Star' }
            ],
            6: [
                { q: 'What is the powerhouse of the cell?', options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Vacuole'], answer: 'Mitochondria' },
                { q: 'What kind of energy is light?', options: ['Electromagnetic', 'Kinetic', 'Potential', 'Thermal'], answer: 'Electromagnetic' },
                { q: 'How many bones in human body?', options: ['206', '205', '208', '201'], answer: '206' },
                { q: 'What causes tides?', options: ['Moon', 'Sun', 'Wind', 'Earthquakes'], answer: 'Moon' },
                { q: 'What is the chemical symbol for Iron?', options: ['Fe', 'Ir', 'In', 'I'], answer: 'Fe' },
                { q: 'Name the largest planet.', options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], answer: 'Jupiter' },
                { q: 'What gas do humans need to breathe?', options: ['Oxygen', 'CO2', 'Nitrogen', 'Hydrogen'], answer: 'Oxygen' },
                { q: 'What is speed of light (approx)?', options: ['300,000 km/s', '150,000 km/s', '400,000 km/s', '500,000 km/s'], answer: '300,000 km/s' }
            ],
            7: [
                { q: 'Name a Noble Gas.', options: ['Helium', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 'Helium' },
                { q: 'What does DNA stand for?', options: ['Deoxyribonucleic acid', 'Ribonucleic acid', 'Deoxyribose', 'Dinucleic acid'], answer: 'Deoxyribonucleic acid' },
                { q: 'Who proposed theory of relativity?', options: ['Einstein', 'Newton', 'Galileo', 'Bohr'], answer: 'Einstein' },
                { q: 'What is the control center of the cell?', options: ['Nucleus', 'Mitochondria', 'Membrane', 'Cytoplasm'], answer: 'Nucleus' },
                { q: 'Chemical formula of salt?', options: ['NaCl', 'KCl', 'HCl', 'NaOH'], answer: 'NaCl' },
                { q: 'What is photosynthesis equation? (inputs)', options: ['CO2+Water+Light', 'O2+Water+Light', 'CO2+Soil+Light', 'O2+Soil'], answer: 'CO2+Water+Light' },
                { q: 'What part of brain controls balance?', options: ['Cerebellum', 'Cerebrum', 'Brainstem', 'Medulla'], answer: 'Cerebellum' },
                { q: 'Which blood cells fight infection?', options: ['White', 'Red', 'Platelets', 'Plasma'], answer: 'White' }
            ],
            8: [
                { q: 'What is Newton\'s first law?', options: ['Inertia', 'Action/Reaction', 'F=ma', 'Thermodynamics'], answer: 'Inertia' },
                { q: 'Atomic number of Carbon?', options: ['6', '12', '14', '8'], answer: '6' },
                { q: 'Difference between mass and weight?', options: ['Weight depends on gravity', 'Mass depends on gravity', 'They are same', 'Volume matters'], answer: 'Weight depends on gravity' },
                { q: 'What is meiosis?', options: ['Cell division', 'Cell death', 'Cell mutation', 'Cell growth'], answer: 'Cell division' },
                { q: 'Explain greenhouse effect.', options: ['Trapping heat', 'Reflecting light', 'Cooling earth', 'Creating ozone'], answer: 'Trapping heat' },
                { q: 'What are protons charged as?', options: ['Positive', 'Negative', 'Neutral', 'Variable'], answer: 'Positive' },
                { q: 'Symbol for Gold?', options: ['Au', 'Ag', 'Gd', 'Go'], answer: 'Au' },
                { q: 'Who discovered penicillin?', options: ['Fleming', 'Pasteur', 'Curie', 'Jenner'], answer: 'Fleming' }
            ]
        };
        const qs = scienceDB[cls] || scienceDB[5];
        qList = qs.map(qObj => ({
            ...qObj,
            options: [...qObj.options].sort(() => Math.random() - 0.5)
        }));
      } else {
        const gkDB = {
            5: [
                { q: 'Capital of India?', options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'], answer: 'New Delhi' },
                { q: 'National animal of India?', options: ['Tiger', 'Lion', 'Elephant', 'Leopard'], answer: 'Tiger' },
                { q: 'How many continents?', options: ['7', '6', '8', '5'], answer: '7' },
                { q: 'Who is the father of the nation?', options: ['Mahatma Gandhi', 'Nehru', 'Bose', 'Patel'], answer: 'Mahatma Gandhi' },
                { q: 'Smallest continent?', options: ['Australia', 'Europe', 'Antarctica', 'South America'], answer: 'Australia' },
                { q: 'Largest ocean?', options: ['Pacific', 'Atlantic', 'Indian', 'Arctic'], answer: 'Pacific' },
                { q: 'National bird?', options: ['Peacock', 'Parrot', 'Pigeon', 'Crow'], answer: 'Peacock' },
                { q: 'Total states in India?', options: ['28', '29', '27', '26'], answer: '28' }
            ],
            6: [
                { q: 'Who wrote Mahabharata?', options: ['Vyasa', 'Valmiki', 'Tulsidas', 'Kalidasa'], answer: 'Vyasa' },
                { q: 'Highest mountain peak?', options: ['Mt Everest', 'K2', 'Kangchenjunga', 'Makalu'], answer: 'Mt Everest' },
                { q: 'Largest desert?', options: ['Sahara', 'Thar', 'Gobi', 'Kalahari'], answer: 'Sahara' },
                { q: 'Currency of Japan?', options: ['Yen', 'Yuan', 'Won', 'Ringgit'], answer: 'Yen' },
                { q: 'Capital of Australia?', options: ['Canberra', 'Sydney', 'Melbourne', 'Perth'], answer: 'Canberra' },
                { q: 'First prime minister of India?', options: ['Jawaharlal Nehru', 'Lal Bahadur Shastri', 'Indira Gandhi', 'Morarji Desai'], answer: 'Jawaharlal Nehru' },
                { q: 'National flower?', options: ['Lotus', 'Rose', 'Jasmine', 'Lily'], answer: 'Lotus' },
                { q: 'Number of days in leap year?', options: ['366', '365', '364', '367'], answer: '366' }
            ],
            7: [
                { q: 'Longest river?', options: ['Nile', 'Amazon', 'Yangtze', 'Mississippi'], answer: 'Nile' },
                { q: 'First woman in space?', options: ['Valentina Tereshkova', 'Sally Ride', 'Kalpana Chawla', 'Mae Jemison'], answer: 'Valentina Tereshkova' },
                { q: 'Capital of Canada?', options: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], answer: 'Ottawa' },
                { q: 'Who painted Mona Lisa?', options: ['Da Vinci', 'Picasso', 'Van Gogh', 'Michelangelo'], answer: 'Da Vinci' },
                { q: 'Largest island?', options: ['Greenland', 'New Guinea', 'Borneo', 'Madagascar'], answer: 'Greenland' },
                { q: 'Smallest state in India?', options: ['Goa', 'Sikkim', 'Tripura', 'Mizoram'], answer: 'Goa' },
                { q: 'First president of India?', options: ['Dr Rajendra Prasad', 'Radhakrishnan', 'Zakir Husain', 'VV Giri'], answer: 'Dr Rajendra Prasad' },
                { q: 'National sport of India?', options: ['Hockey', 'Cricket', 'Kabaddi', 'Football'], answer: 'Hockey' }
            ],
            8: [
                { q: 'UN Headquarters location?', options: ['New York', 'Geneva', 'Paris', 'London'], answer: 'New York' },
                { q: 'Author of Harry Potter?', options: ['J.K. Rowling', 'Tolkien', 'George RR Martin', 'Stephen King'], answer: 'J.K. Rowling' },
                { q: 'Largest democracy?', options: ['India', 'USA', 'Brazil', 'Indonesia'], answer: 'India' },
                { q: 'Currency of UK?', options: ['Pound', 'Euro', 'Dollar', 'Franc'], answer: 'Pound' },
                { q: 'First person on moon?', options: ['Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'], answer: 'Neil Armstrong' },
                { q: 'Capital of Brazil?', options: ['Brasilia', 'Rio', 'Sao Paulo', 'Salvador'], answer: 'Brasilia' },
                { q: 'Statue of Liberty location?', options: ['New York', 'Washington', 'Boston', 'Chicago'], answer: 'New York' },
                { q: 'Iron man of India?', options: ['Sardar Patel', 'Bose', 'Bhagat Singh', 'Tilak'], answer: 'Sardar Patel' }
            ]
        };
        const qs = gkDB[cls] || gkDB[5];
        qList = qs.map(qObj => ({
            ...qObj,
            options: [...qObj.options].sort(() => Math.random() - 0.5)
        }));
      }
      return qList;
    };

    setQuestions(generateQuestions(subject, classLevel));
  }, [subject, classLevel]);

  const handleAnswer = (option) => {
    const isCorrect = option === questions[step].answer;
    let newScore = score;
    if (isCorrect) {
      newScore = score + (parseInt(classLevel) * 5); // score scales with class
      setScore(newScore);
    }
    
    setUserAnswers(prev => [...prev, {
        q: questions[step].q,
        selected: option,
        correct: questions[step].answer,
        isCorrect: isCorrect
    }]);

    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setIsReview(true);
    }
  };

  const submitScore = () => {
    onComplete(`${subject} Class ${classLevel}`, score);
  };

  if (questions.length === 0) return <div>Loading...</div>;

  if (isReview) {
      return (
          <div className="activity-card" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', background: '#f9f9f9', borderRadius: '10px' }}>
              <h2>Quiz Complete!</h2>
              <h3>Your Score (Class {classLevel} {subject}): {score} Points</h3>
              <div style={{ marginTop: '1rem', maxHeight: '400px', overflowY: 'auto', textAlign: 'left', background: '#fff', padding: '1rem', borderRadius: '5px' }}>
                  {userAnswers.map((ans, idx) => (
                      <div key={idx} style={{ padding: '0.8rem 0', borderBottom: '1px solid #eee' }}>
                          <p style={{ margin: '0 0 5px 0' }}><strong>Q{idx + 1}: {ans.q}</strong></p>
                          <p style={{ margin: 0, color: ans.isCorrect ? 'green' : 'red' }}>
                              Your Answer: {ans.selected} {ans.isCorrect ? '✅' : '❌'}
                          </p>
                          {!ans.isCorrect && (
                              <p style={{ margin: 0, color: 'green', fontSize: '0.9em' }}>Correct Answer: {ans.correct}</p>
                          )}
                      </div>
                  ))}
              </div>
              <button onClick={submitScore} className="cta-button" style={{ marginTop: '2rem', background: 'var(--primary)', padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer', border: 'none', borderRadius: '5px', color: 'black' }}>
                  Submit Score!
              </button>
          </div>
      );
  }

  return (
    <div className="activity-card" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto', background: '#f9f9f9', borderRadius: '10px' }}>
      <h3>{subject} Quiz (Class {classLevel})</h3>
      <p>Question {step + 1} of {questions.length}</p>
      <h4 style={{ margin: '1rem 0', minHeight: '3rem' }}>{questions[step].q}</h4>
      <div className="quiz-options" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {questions[step].options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(opt)} className="quiz-btn" style={{ padding: '1rem', cursor: 'pointer', background: '#e0e0e0', border: 'none', borderRadius: '5px' }}>
            {opt}
          </button>
        ))}
      </div>
      <div style={{ marginTop: '2rem' }}>
        <p>Current Score: {score}</p>
      </div>
    </div>
  );
};

export default QuizGame;