import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, Code, Database, Palette } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectsData = {
    't20-analysis': {
      title: 'T20 World Cup Data Analysis',
      image: 'https://images.unsplash.com/photo-1748609664795-11546ad62000?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzY5NTEyNTg5fDA&ixlib=rb-4.1.0&q=85',
      overview: 'A comprehensive data analysis project focused on T20 World Cup cricket statistics. The project involves collecting, processing, and visualizing cricket data to derive meaningful insights about team performances, player statistics, and match outcomes.',
      problem: 'Cricket enthusiasts and analysts need a way to understand complex match statistics and player performances across T20 World Cup tournaments. Raw data is difficult to interpret without proper visualization and analysis.',
      features: [
        'Data collection from multiple cricket databases',
        'Statistical analysis of player performances',
        'Team comparison and ranking systems',
        'Interactive data visualizations',
        'Match outcome prediction models',
        'Historical trend analysis',
      ],
      techStack: {
        frontend: ['Python', 'Matplotlib', 'Seaborn', 'Plotly'],
        backend: ['Pandas', 'NumPy', 'Scikit-learn'],
        database: ['CSV Files', 'JSON Data'],
      },
      learnings: [
        'Advanced data manipulation with Pandas',
        'Creating insightful visualizations',
        'Statistical analysis techniques',
        'Data cleaning and preprocessing',
        'Working with large datasets',
      ],
    },
    'digital-mall': {
      title: 'Digital Mall',
      image: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3Njk1MTI1ODR8MA&ixlib=rb-4.1.0&q=85',
      overview: 'A full-featured e-commerce platform that enables users to browse products, manage shopping carts, and complete purchases. The application includes both customer-facing features and admin management capabilities.',
      problem: 'Small businesses need an affordable, easy-to-manage online presence to sell their products. Traditional e-commerce solutions are often complex and expensive.',
      features: [
        'Product catalog with search and filters',
        'Shopping cart functionality',
        'User authentication and profiles',
        'Order management system',
        'Payment gateway integration',
        'Admin dashboard for inventory',
        'Order tracking and history',
      ],
      techStack: {
        frontend: ['React', 'Tailwind CSS', 'JavaScript'],
        backend: ['Django', 'Python', 'REST API'],
        database: ['PostgreSQL', 'MongoDB'],
      },
      learnings: [
        'Full-stack web development',
        'Payment gateway integration',
        'User authentication and authorization',
        'RESTful API design',
        'Database schema design',
      ],
    },
    'movie-management': {
      title: 'Movie Management System',
      image: 'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3Njk1MTI1ODR8MA&ixlib=rb-4.1.0&q=85',
      overview: 'A Django-based web application for managing movie databases, allowing users to add, edit, and review movies. Features include user ratings, reviews, and personalized movie recommendations.',
      problem: 'Movie enthusiasts need a centralized platform to catalog, rate, and review movies while discovering new content based on their preferences.',
      features: [
        'Movie database with detailed information',
        'User reviews and ratings system',
        'Search and filter functionality',
        'Personalized recommendations',
        'User watchlist management',
        'Admin panel for content moderation',
      ],
      techStack: {
        frontend: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        backend: ['Django', 'Python'],
        database: ['MySQL'],
      },
      learnings: [
        'Django framework architecture',
        'User-generated content management',
        'Rating and review systems',
        'Recommendation algorithms',
        'Database relationships and queries',
      ],
    },
    'one-shot-news': {
      title: 'One-Shot News',
      image: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg',
      overview: 'A real-time news aggregation platform that collects news from multiple sources using web scraping and API integration. Provides users with a unified interface to access news from various categories.',
      problem: 'Users waste time visiting multiple news websites to stay updated. There\'s a need for a centralized platform that aggregates news from various sources in real-time.',
      features: [
        'Real-time news aggregation',
        'Multiple category support',
        'Web scraping from news sources',
        'API integration with news providers',
        'Search and filter options',
        'Bookmark and save articles',
        'Responsive design for mobile',
      ],
      techStack: {
        frontend: ['React', 'CSS'],
        backend: ['Node.js', 'Express.js', 'BeautifulSoup'],
        database: ['MongoDB'],
      },
      learnings: [
        'Web scraping techniques',
        'API integration best practices',
        'Real-time data updates',
        'Content aggregation strategies',
        'Handling asynchronous operations',
      ],
    },
    'blood-bank': {
      title: 'Blood Bank Management System',
      image: 'https://images.pexels.com/photos/14851415/pexels-photo-14851415.jpeg',
      overview: 'A comprehensive blood bank management solution that handles donor registration, blood inventory tracking, and request management. The system facilitates efficient blood donation and distribution processes.',
      problem: 'Blood banks struggle with manual record-keeping, inventory management, and matching donors with recipients efficiently. An automated system is needed to streamline these critical operations.',
      features: [
        'Donor registration and management',
        'Blood inventory tracking by type',
        'Blood request and allocation',
        'Donor eligibility verification',
        'Appointment scheduling',
        'Emergency blood request alerts',
        'Comprehensive reporting system',
      ],
      techStack: {
        frontend: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        backend: ['Django', 'Python'],
        database: ['MySQL'],
      },
      learnings: [
        'Healthcare application development',
        'Complex data relationships',
        'Inventory management systems',
        'User role management',
        'Critical system reliability',
      ],
    },
  };

  const project = projectsData[id];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:from-purple-600 hover:to-cyan-600 transition-all"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </motion.button>

        {/* Project Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text"
        >
          {project.title}
        </motion.h1>

        {/* Project Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden mb-12 group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <img
            src={project.image}
            alt={project.title}
            className="relative w-full h-64 md:h-96 object-cover rounded-2xl"
          />
        </motion.div>

        {/* Project Overview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Project Overview</h2>
          <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
            <p className="text-gray-300 leading-relaxed text-lg">{project.overview}</p>
          </div>
        </motion.section>

        {/* Problem Statement */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Problem Statement</h2>
          <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
            <p className="text-gray-300 leading-relaxed text-lg">{project.problem}</p>
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Features</h2>
          <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mt-2"></span>
                  <span className="text-gray-300 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Palette className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold text-white">Frontend</h3>
              </div>
              <ul className="space-y-2">
                {project.techStack.frontend.map((tech, index) => (
                  <li key={index} className="text-gray-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Code className="w-6 h-6 text-cyan-400" />
                <h3 className="text-xl font-semibold text-white">Backend</h3>
              </div>
              <ul className="space-y-2">
                {project.techStack.backend.map((tech, index) => (
                  <li key={index} className="text-gray-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Database className="w-6 h-6 text-green-400" />
                <h3 className="text-xl font-semibold text-white">Database</h3>
              </div>
              <ul className="space-y-2">
                {project.techStack.database.map((tech, index) => (
                  <li key={index} className="text-gray-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* What I Learned */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">What I Learned</h2>
          <div className="bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6">
            <ul className="space-y-3">
              {project.learnings.map((learning, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mt-2"></span>
                  <span className="text-gray-300 text-lg">{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* GitHub Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center"
        >
          <a
            href="https://github.com/kapadiya12"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-cyan-600 transition-all duration-300"
          >
            <Github className="w-6 h-6" />
            <span>View on GitHub</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
