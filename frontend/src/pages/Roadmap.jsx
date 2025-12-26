import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, BookmarkPlus, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import axios from 'axios';

export default function Roadmap({ studentData }) {
  const navigate = useNavigate();
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedSteps, setExpandedSteps] = useState({});

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        // Replace with actual API call when backend is ready
        // const response = await axios.post('/api/roadmap/generate', studentData);
        
        // Mock roadmap data for now
        const mockRoadmap = {
          title: `Your ${getRoleTitle(studentData.jobRole)} Roadmap`,
          subtitle: `For ${getYearTitle(studentData.academicYear)} | ${getLevelTitle(studentData.skillLevel)} Level`,
          steps: [
            {
              id: 1,
              title: 'Fundamentals',
              description: 'Master the core concepts and foundational knowledge',
              duration: '3-4 weeks',
              tasks: [
                'Complete online course on fundamentals',
                'Read industry-standard books',
                'Join community forums',
                'Practice daily coding/skills'
              ],
              status: 'current'
            },
            {
              id: 2,
              title: 'Tools & Technologies',
              description: 'Learn the essential tools and frameworks for this role',
              duration: '4-6 weeks',
              tasks: [
                'Set up development environment',
                'Master primary tools/languages',
                'Complete tutorial projects',
                'Explore documentation'
              ],
              status: 'locked'
            },
            {
              id: 3,
              title: 'Projects',
              description: 'Build real-world projects to strengthen your portfolio',
              duration: '6-8 weeks',
              tasks: [
                'Build 2-3 beginner projects',
                'Contribute to open source',
                'Create portfolio website',
                'Document your work'
              ],
              status: 'locked'
            },
            {
              id: 4,
              title: 'Internships & Certifications',
              description: 'Gain real-world experience and industry credentials',
              duration: '3-6 months',
              tasks: [
                'Apply for internships',
                'Complete relevant certifications',
                'Network with professionals',
                'Build work experience'
              ],
              status: 'locked'
            },
            {
              id: 5,
              title: 'Interview Preparation',
              description: 'Prepare for technical and HR interviews',
              duration: '4-6 weeks',
              tasks: [
                'Practice interview questions',
                'Solve coding challenges',
                'Mock interviews',
                'Prepare portfolio presentation'
              ],
              status: 'locked'
            }
          ]
        };

        setRoadmapData(mockRoadmap);
        // Initialize expanded state
        setExpandedSteps({ 1: true });
      } catch (error) {
        console.error('Error fetching roadmap:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmap();
  }, [studentData]);

  const getRoleTitle = (role) => {
    const roles = {
      'software-developer': 'Software Developer',
      'data-analyst': 'Data Analyst',
      'ui-ux-designer': 'UI/UX Designer',
      'cybersecurity-engineer': 'Cybersecurity Engineer',
      'ai-ml-engineer': 'AI / ML Engineer'
    };
    return roles[role] || role;
  };

  const getYearTitle = (year) => {
    return year === '1st-year' ? '1st Year' : '2nd-4th Year';
  };

  const getLevelTitle = (level) => {
    return level.charAt(0).toUpperCase() + level.slice(1);
  };

  const toggleStep = (stepId) => {
    setExpandedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  if (loading) {
    return (
      <div className="page-container flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your personalized roadmap...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{roadmapData?.title}</h1>
          <p className="text-lg text-gray-600 mb-8">{roadmapData?.subtitle}</p>

          <div className="flex flex-wrap gap-4 mb-8">
            <button className="flex items-center gap-2 btn-primary">
              <BookmarkPlus size={20} />
              Save Roadmap
            </button>
            <button className="flex items-center gap-2 btn-secondary">
              <Download size={20} />
              Download as PDF
            </button>
            <button className="flex items-center gap-2 btn-secondary">
              <BarChart3 size={20} />
              Track Progress
            </button>
          </div>
        </div>

        <div className="space-y-6 mb-12">
          {roadmapData?.steps.map((step, index) => (
            <div
              key={step.id}
              className={`rounded-xl overflow-hidden transition-all ${
                step.status === 'locked'
                  ? 'bg-gray-100 opacity-60'
                  : 'bg-white shadow-lg hover:shadow-xl'
              }`}
            >
              <button
                onClick={() => !expandedSteps[step.id] && toggleStep(step.id)}
                disabled={step.status === 'locked'}
                className={`w-full p-6 flex items-start gap-4 ${
                  step.status === 'locked' ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-gray-50'
                }`}
              >
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    step.status === 'current'
                      ? 'bg-primary text-white'
                      : step.status === 'locked'
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-green-500 text-white'
                  }`}>
                    {index + 1}
                  </div>
                </div>

                <div className="flex-1 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                  {step.duration && (
                    <p className="text-sm text-primary font-semibold mt-2">⏱️ {step.duration}</p>
                  )}
                </div>

                {step.status !== 'locked' && (
                  <div className="flex-shrink-0">
                    {expandedSteps[step.id] ? (
                      <ChevronUp size={24} className="text-primary" />
                    ) : (
                      <ChevronDown size={24} className="text-gray-400" />
                    )}
                  </div>
                )}

                {step.status === 'locked' && (
                  <div className="flex-shrink-0 text-gray-400">🔒</div>
                )}
              </button>

              {expandedSteps[step.id] && step.status !== 'locked' && (
                <div className="border-t border-gray-200 bg-gray-50 px-6 py-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Key Activities:</h4>
                  <ul className="space-y-3">
                    {step.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          className="mt-1 w-5 h-5 text-primary rounded cursor-pointer"
                        />
                        <span className="text-gray-700">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Pro Tips</h3>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• Spend 1-2 hours daily on learning and practice</li>
            <li>• Build projects to strengthen your portfolio</li>
            <li>• Network with professionals in your field</li>
            <li>• Review and adjust your roadmap every quarter</li>
          </ul>
        </div>

        <div className="flex justify-between gap-4">
          <button
            onClick={() => navigate('/skill-level')}
            className="btn-secondary"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
