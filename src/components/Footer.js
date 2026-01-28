import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-purple-500/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-2 text-gray-400"
          >
            <span>Made with</span>
            <Heart className="w-4 h-4 text-purple-500 fill-purple-500" />
            <span>by Krish Kapadiya</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-4"
          >
            <a
              href="https://github.com/kapadiya12"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-purple-500/10 hover:bg-purple-500/20 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5 text-purple-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/krish-kapadiya-b0a48a335"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg transition-colors"
            >
              <Linkedin className="w-5 h-5 text-cyan-400" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm"
          >
            © {new Date().getFullYear()} All rights reserved
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
