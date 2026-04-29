import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Award, Brain, Target, ShieldCheck, Gamepad2, ArrowRight } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/dashboard'); 
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white py-24 flex-grow flex items-center justify-center text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Empowering the next generation with <span className="text-yellow-300">Math & Calculation Games</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-emerald-50 max-w-2xl mx-auto leading-relaxed">
            A fun, immersive, and gamified platform tailored for students in 5th to 9th grade. Discover the magic of learning mathematics.
          </p>
          <button 
            className="flex items-center gap-2 mx-auto bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            onClick={() => navigate('/auth')}
          >
            Get Started Free <ArrowRight size={20} />
          </button>
        </div>
      </header>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Why learn with MathAcademy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <Gamepad2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Gamified Learning</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Dive into interactive mini-games and calculation quizzes that make mastering math entertaining and memorable.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="bg-yellow-100 w-16 h-16 rounded-2xl flex items-center justify-center text-yellow-600 mb-6 group-hover:scale-110 transition-transform">
                <Award size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Earn MathPoints</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Complete challenges like Speed Math to collect points, unlock badges, and rise up the classroom leaderboards.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Teacher Controls</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Dedicated admin dashboards allow educators to effortlessly track student progress, analyze statistics, and guide the curriculum.</p>
            </div>

          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12 text-center mt-auto">
        <div className="flex flex-col items-center justify-center gap-4">
          <Leaf size={36} className="text-emerald-500 opacity-80" />
          <p>© 2026 MathAcademy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
