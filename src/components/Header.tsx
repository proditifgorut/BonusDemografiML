import React from 'react';
import { Brain, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg"
    >
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <Brain className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold">Bonus Demografi ML</h1>
              <p className="text-xs md:text-sm text-indigo-100">Analisis & Prediksi Cerdas</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-white/20 px-3 py-2 rounded-lg backdrop-blur-sm">
            <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-xs md:text-sm font-medium">Indonesia 2025</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
