import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-cyan-500"></div>

          {/* Experience Card */}
          <div className="relative ml-20 group">
            {/* Timeline dot */}
            <div className="absolute -left-[52px] top-6 w-4 h-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full ring-4 ring-[#0a0a0f] group-hover:scale-125 transition-transform duration-300"></div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-[#0f0f1a]/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 md:p-8 hover:border-purple-500/40 transition-all duration-300">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg">
                      <Briefcase className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        Trainee Software Engineer
                      </h3>
                      <p className="text-purple-400 font-medium">Brightforce Technologies</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>Current</span>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Currently working as a Trainee Software Engineer, gaining hands-on experience in real-world software development, backend systems, APIs, and full-stack development.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
