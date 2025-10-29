import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import PopulationPyramid from './components/PopulationPyramid';
import DemographicTrend from './components/DemographicTrend';
import MLPrediction from './components/MLPrediction';
import BonusAnalysis from './components/BonusAnalysis';
import DataInput from './components/DataInput';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analysis' | 'prediction'>('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Analisa Bonus Demografi
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Menggunakan Algoritma Machine Learning untuk Prediksi dan Analisis Tren Demografis
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6 bg-white p-2 rounded-lg shadow-sm">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 min-w-[120px] px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex-1 min-w-[120px] px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === 'analysis'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Analisis
            </button>
            <button
              onClick={() => setActiveTab('prediction')}
              className={`flex-1 min-w-[120px] px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === 'prediction'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Prediksi ML
            </button>
          </div>

          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <StatsCards />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PopulationPyramid />
                <DemographicTrend />
              </div>
              <BonusAnalysis />
            </motion.div>
          )}

          {activeTab === 'analysis' && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <BonusAnalysis detailed />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PopulationPyramid />
                <DemographicTrend />
              </div>
            </motion.div>
          )}

          {activeTab === 'prediction' && (
            <motion.div
              key="prediction"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <DataInput />
              <MLPrediction />
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default App;
