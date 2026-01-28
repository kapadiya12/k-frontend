import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, TrendingUp } from 'lucide-react';

const Education = () => {
  const semesters = [
    { sem: 'Sem 1', spi: 7.54 },
    { sem: 'Sem 2', spi: 7.89 },
    { sem: 'Sem 3', spi: 8.67 },
    { sem: 'Sem 4', spi: 8.89 },
  ];

  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 md:p-10">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl">
                  <GraduationCap className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">B.E Computer Engineering</h3>
                  <p className="text-purple-400 font-medium">LJ Institute of Technology</p>
                </div>
              </div>
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 font-medium rounded-full border border-purple-500/30">
                2023 - 2027
              </span>
            </div>

            <div className="flex items-center space-x-2 mb-6 text-cyan-400">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Academic Progress</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {semesters.map((semester, index) => (
                <motion.div
                  key={semester.sem}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-xl p-4 text-center"
                >
                  <p className="text-gray-400 text-sm mb-2">{semester.sem}</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
                    {semester.spi}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">SPI</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
