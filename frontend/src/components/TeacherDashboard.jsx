import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, BarChart3, Mail, User } from 'lucide-react';
import './Activities.css';

export default function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_URL}/activities/teacher/students`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students', err);
      if (err.response && err.response.status === 403) {
        alert("Access Denied. You do not have Teacher privileges.");
      }
    }
  };

  return (
    <div style={{ marginTop: '2rem', maxWidth: '1000px', margin: '2rem auto' }}>
      <div style={{ background: '#10b981', color: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px' }}>
          <Users size={40} />
        </div>
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ margin: 0, fontSize: '2rem' }}>Teacher Administration</h2>
          <p style={{ margin: 0, opacity: 0.9 }}>Monitor student progression, total points, and completed modules below.</p>
        </div>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} /> Student Name</div></th>
              <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16} /> Email</div></th>
              <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BarChart3 size={16} /> Total Points</div></th>
              <th>Completed Activities</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s._id}>
                <td style={{ fontWeight: '500' }}>{s.name}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{s.email}</td>
                <td>
                  <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.4rem 0.8rem', borderRadius: '999px', fontWeight: '700' }}>
                    {s.totalPoints} pts
                  </span>
                </td>
                <td>
                  <ul style={{ listStyleType: 'none', margin: 0, padding: 0 }}>
                    {s.completedActivities.length > 0 
                        ? s.completedActivities.map((act, i) => (
                            <li key={i} style={{ fontSize: '0.9rem', marginBottom: '0.2rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f3f4f6', paddingBottom: '0.2rem' }}>
                              <span>{act.activity}</span>
                              <span style={{ fontWeight: '600', color: '#10b981' }}>{act.score}</span>
                            </li>
                          ))
                        : <span style={{ color: '#9ca3af', fontStyle: 'italic', fontSize: '0.9rem' }}>No activities logged yet</span>
                    }
                  </ul>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr><td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No students found in the database.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
