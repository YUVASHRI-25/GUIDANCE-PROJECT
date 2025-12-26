import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, BarChart3, Palette, Shield, Cpu, ArrowRight } from 'lucide-react';

export default function JobRole({ studentData, setStudentData }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(studentData.jobRole || '');

  const jobRoles = [
    {
      id: 'software-developer',
      title: 'Software Developer',
      description: 'Build web, mobile, and desktop applications',
      icon: Code
    },
    {
      id: 'data-analyst',
      title: 'Data Analyst',
      description: 'Analyze data and drive business insights',
      icon: BarChart3
    },
    {
      id: 'ui-ux-designer',
      title: 'UI/UX Designer',
      description: 'Create beautiful and intuitive user experiences',
      icon: Palette
    },
    {
      id: 'cybersecurity-engineer',
      title: 'Cybersecurity Engineer',
      description: 'Protect systems and data from threats',
      icon: Shield
    },
    {
      id: 'ai-ml-engineer',
      title: 'AI / ML Engineer',
      description: 'Build intelligent systems using machine learning',
      icon: Cpu
    }
  ];

  const handleNext = () => {
    if (selected) {
      setStudentData({ ...studentData, jobRole: selected });
      navigate('/skill-level');
    }
  };

  return (
    <div className="page-container min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Choose Your Desired Job Role</h1>
          <p className="text-gray-600 text-lg">Select the career path that interests you most</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {jobRoles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => setSelected(role.id)}
                className={`card text-left transition-all duration-300 cursor-pointer ${
                  selected === role.id
                    ? 'ring-2 ring-primary bg-purple-50 transform scale-105'
                    : 'hover:shadow-2xl'
                }`}
              >
                <Icon size={40} className={`mb-3 ${selected === role.id ? 'text-primary' : 'text-gray-400'}`} />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.title}</h3>
                <p className="text-sm text-gray-600">{role.description}</p>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/academic-year')}
            className="btn-secondary"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!selected}
            className={`flex items-center gap-2 ${
              selected ? 'btn-primary' : 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
            }`}
          >
            Next
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
