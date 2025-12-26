import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page-container flex items-center justify-center min-h-screen px-4">
      <div className="max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="bg-primary p-6 rounded-full">
            <GraduationCap size={64} className="text-white" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Your Personalized <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Career Roadmap</span> Starts Here
        </h1>

        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          Get step-by-step guidance tailored to your academic year, desired role, and current skill level. 
          Begin your journey to a successful career today.
        </p>

        <button
          onClick={() => navigate('/login')}
          className="btn-primary text-lg flex items-center justify-center gap-3 mx-auto group"
        >
          Get Started
          <ArrowRight size={24} className="group-hover:translate-x-2 transition" />
        </button>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <div className="text-primary text-3xl font-bold">📚</div>
            <h3 className="font-semibold text-gray-900">Personalized Paths</h3>
            <p className="text-gray-600 text-sm">Roadmaps tailored to your specific goals</p>
          </div>
          <div className="space-y-3">
            <div className="text-secondary text-3xl font-bold">🎯</div>
            <h3 className="font-semibold text-gray-900">Clear Milestones</h3>
            <p className="text-gray-600 text-sm">Track progress with actionable steps</p>
          </div>
          <div className="space-y-3">
            <div className="text-accent text-3xl font-bold">🚀</div>
            <h3 className="font-semibold text-gray-900">Career Ready</h3>
            <p className="text-gray-600 text-sm">Prepare for internships and jobs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
