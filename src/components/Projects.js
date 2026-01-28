import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: 't20-analysis',
      title: 'T20 World Cup Data Analysis',
      description: 'Comprehensive data analysis of T20 World Cup statistics using Python, Pandas, and data visualization libraries.',
      image: 'https://images.unsplash.com/photo-1748609664795-11546ad62000?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzY5NTEyNTg5fDA&ixlib=rb-4.1.0&q=85',
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      id: 'digital-mall',
      title: 'Digital Mall',
      description: 'Full-featured e-commerce platform with product management, shopping cart, and payment integration.',
      image: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3Njk1MTI1ODR8MA&ixlib=rb-4.1.0&q=85',
      gradient: 'from-cyan-500/20 to-blue-500/20',
    },
    {
      id: 'movie-management',
      title: 'Movie Management System',
      description: 'Django-based application for managing movie databases with user reviews and ratings.',
      image: 'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3Njk1MTI1ODR8MA&ixlib=rb-4.1.0&q=85',
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      id: 'one-shot-news',
      title: 'One-Shot News',
      description: 'Real-time news aggregation platform using web scraping and API integration.',
      image: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg',
      gradient: 'from-orange-500/20 to-red-500/20',
    },
    {
      id: 'blood-bank',
      title: 'Blood Bank Management System',
      description: 'Complete blood bank management solution with donor tracking and inventory management.',
      image: 'https://images.pexels.com/photos/14851415/pexels-photo-14851415.jpeg',
      gradient: 'from-violet-500/20 to-purple-500/20',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative group cursor-pointer"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <button className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 font-medium transition-colors group/btn">
                    <span>View Details</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
