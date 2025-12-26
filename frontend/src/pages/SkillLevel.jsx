import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight } from 'lucide-react';

export default function SkillLevel({ studentData, setStudentData }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(studentData.skillLevel || '');

  const skillLevels = [
    {
      id: 'beginner',
      title: 'Beginner',
      description: 'Just starting, little or no prior experience',
      color: 'from-blue-400 to-blue-600',
      progress: 20
    },
    {
      id: 'intermediate',
      title: 'Intermediate',
      description: 'Basic knowledge and some hands-on practice',
      color: 'from-green-400 to-green-600',
      progress: 60
    },
    {
      id: 'advanced',
      title: 'Advanced',
      description: 'Strong fundamentals with real-world experience',
      color: 'from-orange-400 to-red-600',
      progress: 100
    }
  ];

  const handleGenerateRoadmap = () => {
    if (selected) {
      setStudentData({ ...studentData, skillLevel: selected });
      navigate('/roadmap');
    }
  };

  return (
    <div className="page-container min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Select Your Current Skill Level</h1>
          <p className="text-gray-600 text-lg">This determines the depth and difficulty of your roadmap</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {skillLevels.map((level) => (
            <button
              key={level.id}
              onClick={() => setSelected(level.id)}
              className={`card text-left transition-all duration-300 cursor-pointer ${
                selected === level.id
                  ? 'ring-2 ring-primary transform scale-105'
                  : 'hover:shadow-2xl'
              }`}
            >
              <div className={`bg-gradient-to-r ${level.color} h-1 rounded-full mb-6`} />

              <Zap size={40} className={`mb-3 ${
                selected === level.id ? 'text-primary' : 'text-gray-400'
              }`} />

              <h3 className="text-xl font-bold text-gray-900 mb-2">{level.title}</h3>
              <p className="text-gray-600 mb-6 text-sm">{level.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Expertise</span>
                  <span>{level.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${level.color} h-2 rounded-full transition-all`}
                    style={{ width: `${level.progress}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/job-role')}
            className="btn-secondary"
          >
            Back
          </button>
          <button
            onClick={handleGenerateRoadmap}
            disabled={!selected}
            className={`flex items-center gap-2 text-lg ${
              selected ? 'btn-primary' : 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
            }`}
          >
            Generate Roadmap
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
