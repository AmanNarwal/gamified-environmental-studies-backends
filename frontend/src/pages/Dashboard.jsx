import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentDashboard from '../components/StudentDashboard';
import TeacherDashboard from '../components/TeacherDashboard';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  const loadUserData = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      navigate('/auth');
      return;
    }

    setUserData(JSON.parse(user));
  };

  useEffect(() => {
    loadUserData();
  }, [navigate]);

  if (!userData) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem', textAlign: 'center', background: '#f4f6f8', minHeight: '80vh' }}>
      <h1>Welcome back, {userData.name}!</h1>
      <p style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '20px', background: userData.role === 'teacher' ? '#ff9800' : '#2196f3', color: 'white', textTransform: 'capitalize', fontWeight: 'bold' }}>
        Role: {userData.role || 'Student'}
      </p>
      
      {userData.role !== 'teacher' && (
        <p style={{ fontSize: '1.2rem' }}>Total MathPoints: <strong>{userData.points || 0}</strong> 🏆</p>
      )}

      {userData.role === 'teacher' ? (
        <TeacherDashboard />
      ) : (
        <StudentDashboard userData={userData} onScoreUpdate={loadUserData} />
      )}
    </div>
  );
};

export default Dashboard;
