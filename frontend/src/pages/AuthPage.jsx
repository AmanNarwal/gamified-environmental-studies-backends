import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, GraduationCap } from 'lucide-react';
import './AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

  const toggleAuthMode = () => setIsLogin(!isLogin);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (role) => {
    setFormData({ ...formData, role });
  };

  const handleAuthSuccess = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/dashboard');
  };

  const onGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post(`${API_URL}/auth/google`, {
        token: credentialResponse.credential,
        role: !isLogin ? formData.role : undefined,
      });
      handleAuthSuccess(res.data.token, res.data.user);
    } catch (error) {
      console.error('Google Auth Failed', error);
      alert(error.response?.data?.message || 'Failed to authenticate via Google.');
    }
  };

  const onGoogleError = () => {
    console.log('Login Failed');
    alert('Failed to automatically authenticate with Google.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    
    try {
      const payload = isLogin 
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await axios.post(`${API_URL}${endpoint}`, payload);
      handleAuthSuccess(res.data.token, res.data.user);
    } catch (error) {
      console.error('Auth Error:', error);
      alert(error.response?.data?.message || 'An error occurred during authentication.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? 'Welcome Back 👋' : 'Join MathAcademy 🧮'}</h2>
        <p className="subtitle">
          {isLogin ? 'Please enter your account details to sign in.' : 'Create an account to start your master calculation journey.'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <>
              <div className="role-selection">
                <div 
                  className={`role-card ${formData.role === 'student' ? 'selected' : ''}`}
                  onClick={() => handleRoleChange('student')}
                >
                  <User size={18} /> Student
                </div>
                <div 
                  className={`role-card ${formData.role === 'teacher' ? 'selected' : ''}`}
                  onClick={() => handleRoleChange('teacher')}
                >
                  <GraduationCap size={18} /> Teacher
                </div>
              </div>
              <input 
                type="text" 
                name="name" 
                placeholder="Full Name" 
                onChange={handleInputChange} 
                required 
              />
            </>
          )}
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            onChange={handleInputChange} 
            required 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            onChange={handleInputChange} 
            required 
          />
          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Log In to Account' : 'Create Account'}
          </button>
        </form>

        <div className="sso-container">
          <div className="divider">
            <span>or continue with</span>
          </div>
          <div className="google-btn-wrapper">
            <GoogleLogin onSuccess={onGoogleSuccess} onError={onGoogleError} shape="pill" size="large" width="100%" />
          </div>
        </div>

        <p className="toggle-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <span onClick={toggleAuthMode} className="toggle-link">
            {isLogin ? 'Sign up for free' : 'Log in here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
