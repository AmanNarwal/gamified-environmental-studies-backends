import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MathQuiz from './MathQuiz';
import SpeedMath from './SpeedMath';
import QuizGame from './QuizGame';

export default function StudentDashboard({ userData, onScoreUpdate }) {
  const [activities, setActivities] = useState([]);
  const [activeGame, setActiveGame] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [activeSubject, setActiveSubject] = useState(null);
  const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    try {
      const res = await axios.get(`${API_URL}/activities/my-scores`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setActivities(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGameComplete = async (activityName, score) => {
    try {
      const resp = await axios.post(`${API_URL}/activities/submit`, 
        { activityName, score },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      
      // Update local storage with new user data showing fresh points!
      if (resp.data.user) {
        localStorage.setItem('user', JSON.stringify(resp.data.user));
      }

      alert(`Activity ${activityName} Completed! You scored ${score} pts.`);
      fetchScores();
      setActiveGame(null);
      // Trigger a re-render for Dashboard to update points
      onScoreUpdate();
    } catch (err) {
      console.error("Error saving score", err);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Available Educational Activities</h2>

      {!selectedClass ? (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Please Select Your Class</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {[5, 6, 7, 8].map(cls => (
              <button key={cls} onClick={() => setSelectedClass(cls)} className="cta-button" style={{ background: 'var(--primary)', color: 'black'}}>Class {cls}</button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Showing Games for Class {selectedClass}</h3>
          <button onClick={() => setSelectedClass(null)} className="cta-button" style={{ background: '#d32f2f', marginBottom: '1rem', color: 'black' }}>Change Class</button>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => { setActiveGame('QuizGame'); setActiveSubject('Mathematics'); }} className="cta-button" style={{ background: '#008CBA' }}>Play Mathematics</button>
            <button onClick={() => { setActiveGame('QuizGame'); setActiveSubject('Science'); }} className="cta-button" style={{ background: '#4CAF50' }}>Play Science</button>
            <button onClick={() => { setActiveGame('QuizGame'); setActiveSubject('General Knowledge'); }} className="cta-button" style={{ background: '#FF9800' }}>Play GK</button>
            <button onClick={() => { setActiveGame(null); setActiveSubject(null); }} className="cta-button" style={{ background: '#d32f2f' }}>Back to Summaries</button>
          </div>
        </div>
      )}

      <div style={{ minHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {activeGame === 'QuizGame' && activeSubject && <QuizGame classLevel={selectedClass} subject={activeSubject} onComplete={(name, s) => handleGameComplete(name, s)} />}

        {!activeGame && (
          <div style={{ width: '100%', maxWidth: '600px' }}>
            <h3>Your Completed Activities</h3>
            {activities.length === 0 ? <p>You haven't completed any activities yet!</p> : (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '1rem' }}>
                <thead>
                  <tr style={{ background: '#eee' }}>
                    <th style={{ padding: '0.8rem' }}>Activity Name</th>
                    <th style={{ padding: '0.8rem' }}>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map(a => (
                    <tr key={a._id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '0.8rem' }}>{a.activityName}</td>
                      <td style={{ padding: '0.8rem' }}>{a.score} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
