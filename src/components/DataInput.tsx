import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, Info } from 'lucide-react';

const DataInput: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [populationSize, setPopulationSize] = useState('275800000');
  const [workingAge, setWorkingAge] = useState('185400000');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
    >
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          Input Data Demografis
        </h2>
        <p className="text-sm md:text-base text-gray-600">
          Masukkan data untuk analisis dan prediksi machine learning
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tahun Analisis
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          >
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            <option value="2028">2028</option>
            <option value="2029">2029</option>
            <option value="2030">2030</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Populasi
          </label>
          <input
            type="number"
            value={populationSize}
            onChange={(e) => setPopulationSize(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            placeholder="275800000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Usia Produktif (15-64 tahun)
          </label>
          <input
            type="number"
            value={workingAge}
            onChange={(e) => setWorkingAge(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            placeholder="185400000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tingkat Partisipasi Kerja (%)
          </label>
          <input
            type="number"
            step="0.1"
            defaultValue="69.5"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            placeholder="69.5"
          />
        </div>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-6 hover:border-indigo-400 transition-all cursor-pointer">
        <div className="text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Upload Dataset (Opsional)</h3>
          <p className="text-sm text-gray-500 mb-4">
            Format: CSV, Excel (maksimal 10MB)
          </p>
          <button className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all">
            <FileSpreadsheet className="w-4 h-4 mr-2" />
            Pilih File
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-semibold mb-1">Informasi Algoritma ML</p>
          <p>Sistem menggunakan kombinasi algoritma Random Forest, LSTM, dan Polynomial Regression untuk prediksi tren demografi dengan akurasi hingga 94.2%</p>
        </div>
      </div>
    </motion.div>
  );
};

export default DataInput;
