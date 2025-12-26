import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, ArrowRight } from 'lucide-react';

export default function AcademicYear({ studentData, setStudentData }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(studentData.academicYear || '');

  const options = [
    {
      id: '1st-year',
      title: '1st Year Student',
      description: 'Just starting your journey',
      icon: BookOpen
    },
    {
      id: '2nd-4th-year',
      title: '2nd – 4th Year Student',
      description: 'Already building skills',
      icon: GraduationCap
    }
  ];

  const handleContinue = () => {
    if (selected) {
      setStudentData({ ...studentData, academicYear: selected });
      navigate('/job-role');
    }
  };

  return (
    <div className="page-container min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Tell Us About Your Current Academic Year</h1>
          <p className="text-gray-600 text-lg">This helps us create a roadmap tailored to your experience level</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {options.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                onClick={() => setSelected(option.id)}
                className={`card text-left transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                  selected === option.id
                    ? 'ring-2 ring-primary bg-purple-50'
                    : 'hover:shadow-2xl'
                }`}
              >
                <Icon size={48} className={`mb-4 ${selected === option.id ? 'text-primary' : 'text-gray-400'}`} />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-gray-600">{option.description}</p>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/login')}
            className="btn-secondary"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            disabled={!selected}
            className={`flex items-center gap-2 ${
              selected ? 'btn-primary' : 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
            }`}
          >
            Continue
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
