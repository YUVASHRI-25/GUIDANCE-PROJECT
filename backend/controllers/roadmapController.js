const roadmapTemplates = {
  'software-developer': {
    'beginner': {
      fundamentals: ['Programming basics', 'Data structures', 'Algorithms'],
      tools: ['Git', 'VS Code', 'HTML/CSS/JavaScript'],
      projects: ['Todo App', 'Portfolio Website', 'Calculator'],
      certifications: ['JavaScript Basics', 'Git & GitHub'],
      interview: ['Common DSA questions', 'Behavioral interview prep']
    },
    'intermediate': {
      fundamentals: ['OOP principles', 'Design patterns', 'System design basics'],
      tools: ['React/Vue', 'Node.js', 'Databases', 'REST APIs'],
      projects: ['E-commerce app', 'Chat application', 'Weather app with API'],
      certifications: ['React certification', 'Backend development basics'],
      interview: ['LeetCode medium problems', 'System design intro']
    },
    'advanced': {
      fundamentals: ['Advanced design patterns', 'Microservices', 'Cloud architecture'],
      tools: ['Docker', 'Kubernetes', 'AWS/GCP', 'Advanced frameworks'],
      projects: ['Scalable SaaS app', 'Microservices architecture', 'Real-time collaboration tool'],
      certifications: ['AWS Solutions Architect', 'System design course'],
      interview: ['LeetCode hard problems', 'System design deep dive']
    }
  },
  'data-analyst': {
    'beginner': {
      fundamentals: ['Statistics basics', 'Excel functions', 'Data literacy'],
      tools: ['Excel', 'SQL basics', 'Python pandas'],
      projects: ['Analyze public datasets', 'Excel dashboards', 'Basic SQL queries'],
      certifications: ['Google Data Analytics Basics', 'SQL fundamentals'],
      interview: ['SQL interview questions', 'Statistical concepts']
    },
    'intermediate': {
      fundamentals: ['Advanced statistics', 'Probability', 'A/B testing'],
      tools: ['Python (pandas, numpy)', 'Tableau', 'SQL advanced', 'Excel advanced'],
      projects: ['Create business insights dashboards', 'Predictive analysis', 'Data cleaning projects'],
      certifications: ['Advanced Tableau', 'Python for data analysis'],
      interview: ['Case study analysis', 'SQL complex queries']
    },
    'advanced': {
      fundamentals: ['Advanced analytics', 'Machine learning basics', 'Big data'],
      tools: ['Python (scikit-learn)', 'Power BI', 'Spark', 'Advanced SQL'],
      projects: ['ML-based analytics', 'Data engineering pipeline', 'Real-time dashboards'],
      certifications: ['Advanced data science', 'Big data analytics'],
      interview: ['ML interview questions', 'Complex data scenarios']
    }
  },
  'ui-ux-designer': {
    'beginner': {
      fundamentals: ['Design principles', 'Color theory', 'Typography basics'],
      tools: ['Figma basics', 'Adobe XD intro', 'Sketch basics'],
      projects: ['Personal portfolio', 'Website redesign', 'Mobile app mockup'],
      certifications: ['UX Design fundamentals', 'Figma beginner'],
      interview: ['Design thinking', 'Portfolio presentation']
    },
    'intermediate': {
      fundamentals: ['User research', 'Wireframing', 'Prototyping'],
      tools: ['Figma advanced', 'Adobe Creative Suite', 'InVision'],
      projects: ['Redesign existing app', 'User research project', 'Interactive prototype'],
      certifications: ['UX Research', 'Interaction Design'],
      interview: ['Case study presentation', 'Design process questions']
    },
    'advanced': {
      fundamentals: ['Advanced UX research', 'Accessibility', 'Design systems'],
      tools: ['Design systems', 'Figma design systems', 'Advanced prototyping'],
      projects: ['Complete design system', 'Large-scale app redesign', 'Research-driven project'],
      certifications: ['Advanced UX', 'Design systems'],
      interview: ['Complex design problems', 'Leadership experience']
    }
  },
  'cybersecurity-engineer': {
    'beginner': {
      fundamentals: ['Network basics', 'Security fundamentals', 'Cryptography intro'],
      tools: ['Linux basics', 'Networking tools', 'Kali Linux intro'],
      projects: ['Set up secure network', 'Encryption projects', 'Security audit'],
      certifications: ['CompTIA Security+', 'Ethical Hacking basics'],
      interview: ['Security concepts', 'Vulnerability basics']
    },
    'intermediate': {
      fundamentals: ['Penetration testing', 'Security protocols', 'Incident response'],
      tools: ['Burp Suite', 'Metasploit', 'Wireshark', 'Advanced Linux'],
      projects: ['Pentest simulation', 'Security audit report', 'Malware analysis'],
      certifications: ['CEH (Certified Ethical Hacker)', 'Offensive Security'],
      interview: ['Pentest scenarios', 'Security architecture']
    },
    'advanced': {
      fundamentals: ['Advanced threat analysis', 'Cloud security', 'Security architecture'],
      tools: ['Advanced penetration testing', 'SIEM tools', 'Cloud security tools'],
      projects: ['Enterprise security audit', 'Threat modeling', 'Security infrastructure'],
      certifications: ['OSCP', 'Advanced security certifications'],
      interview: ['Complex security scenarios', 'Enterprise security']
    }
  },
  'ai-ml-engineer': {
    'beginner': {
      fundamentals: ['Linear algebra', 'Statistics', 'Python for ML'],
      tools: ['Python', 'TensorFlow basics', 'Jupyter Notebook'],
      projects: ['Iris classification', 'Predictive model', 'Data analysis project'],
      certifications: ['Machine Learning basics', 'Python for AI/ML'],
      interview: ['ML concepts', 'Simple model questions']
    },
    'intermediate': {
      fundamentals: ['Neural networks', 'Advanced statistics', 'Feature engineering'],
      tools: ['PyTorch', 'Scikit-learn', 'Keras', 'NLP libraries'],
      projects: ['Image classification', 'NLP sentiment analysis', 'Recommendation system'],
      certifications: ['Machine learning specialization', 'Deep learning'],
      interview: ['Model architecture questions', 'ML optimization']
    },
    'advanced': {
      fundamentals: ['Deep learning', 'Reinforcement learning', 'Advanced NLP'],
      tools: ['Advanced PyTorch', 'TensorFlow advanced', 'Transformers'],
      projects: ['Large language models', 'Computer vision project', 'Production ML system'],
      certifications: ['Advanced deep learning', 'ML engineering specialization'],
      interview: ['Complex ML systems', 'Research-level questions']
    }
  }
};

export const generateRoadmap = (req, res) => {
  try {
    const { academicYear, jobRole, skillLevel } = req.body;

    // Validate input
    if (!jobRole || !skillLevel) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Get template
    const template = roadmapTemplates[jobRole]?.[skillLevel];
    
    if (!template) {
      return res.status(400).json({ message: 'Invalid job role or skill level' });
    }

    const roadmap = {
      title: `Your ${jobRole.replace('-', ' ')} Roadmap`,
      academicYear,
      jobRole,
      skillLevel,
      steps: [
        {
          id: 1,
          title: 'Fundamentals',
          description: 'Master the core concepts',
          duration: '3-4 weeks',
          tasks: template.fundamentals || [],
          status: 'current'
        },
        {
          id: 2,
          title: 'Tools & Technologies',
          description: 'Learn essential tools',
          duration: '4-6 weeks',
          tasks: template.tools || [],
          status: 'locked'
        },
        {
          id: 3,
          title: 'Projects',
          description: 'Build real-world projects',
          duration: '6-8 weeks',
          tasks: template.projects || [],
          status: 'locked'
        },
        {
          id: 4,
          title: 'Internships & Certifications',
          description: 'Gain real-world experience',
          duration: '3-6 months',
          tasks: template.certifications || [],
          status: 'locked'
        },
        {
          id: 5,
          title: 'Interview Preparation',
          description: 'Prepare for job interviews',
          duration: '4-6 weeks',
          tasks: template.interview || [],
          status: 'locked'
        }
      ]
    };

    res.json({
      message: 'Roadmap generated successfully',
      roadmap
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating roadmap', error: error.message });
  }
};

export const getRoadmap = (req, res) => {
  try {
    // TODO: Fetch saved roadmap from database
    res.json({ message: 'Roadmap retrieved' });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching roadmap', error: error.message });
  }
};

export const saveRoadmap = (req, res) => {
  try {
    const { roadmap } = req.body;

    // TODO: Save roadmap to database
    res.json({
      message: 'Roadmap saved successfully',
      id: Date.now()
    });
  } catch (error) {
    res.status(500).json({ message: 'Error saving roadmap', error: error.message });
  }
};
