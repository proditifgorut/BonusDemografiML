import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, TrendingUp, Target } from 'lucide-react';

interface BonusAnalysisProps {
  detailed?: boolean;
}

const BonusAnalysis: React.FC<BonusAnalysisProps> = ({ detailed = false }) => {
  const indicators = [
    {
      title: 'Rasio Ketergantungan',
      value: '48.8%',
      status: 'optimal',
      description: 'Rasio di bawah 50% mengindikasikan periode bonus demografi aktif',
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      title: 'Produktivitas Tenaga Kerja',
      value: '67.2%',
      status: 'good',
      description: 'Persentase usia produktif terhadap total populasi sangat baik',
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      title: 'Investasi SDM',
      value: 'Sedang',
      status: 'warning',
      description: 'Perlu peningkatan investasi dalam pendidikan dan kesehatan',
      icon: <AlertTriangle className="w-5 h-5" />
    },
    {
      title: 'Proyeksi Puncak Bonus',
      value: '2028-2030',
      status: 'info',
      description: 'Periode optimal untuk memaksimalkan bonus demografi',
      icon: <Target className="w-5 h-5" />
    }
  ];

  const recommendations = [
    'Tingkatkan kualitas pendidikan vokasi dan tinggi untuk meningkatkan skill tenaga kerja',
    'Perluas lapangan kerja formal dan produktif di berbagai sektor ekonomi',
    'Perkuat sistem kesehatan untuk menjaga produktivitas usia kerja',
    'Dorong investasi dalam teknologi dan inovasi untuk meningkatkan produktivitas',
    'Implementasi kebijakan family planning untuk menjaga stabilitas demografi'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
    >
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          Analisis Bonus Demografi
        </h2>
        <p className="text-sm md:text-base text-gray-600">
          Evaluasi kondisi dan peluang bonus demografi Indonesia
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {indicators.map((indicator, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`p-4 rounded-lg border-2 ${
              indicator.status === 'optimal' ? 'border-green-200 bg-green-50' :
              indicator.status === 'good' ? 'border-blue-200 bg-blue-50' :
              indicator.status === 'warning' ? 'border-orange-200 bg-orange-50' :
              'border-purple-200 bg-purple-50'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-800 text-sm md:text-base">{indicator.title}</h3>
              <div className={`${
                indicator.status === 'optimal' ? 'text-green-600' :
                indicator.status === 'good' ? 'text-blue-600' :
                indicator.status === 'warning' ? 'text-orange-600' :
                'text-purple-600'
              }`}>
                {indicator.icon}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-2">{indicator.value}</p>
            <p className="text-xs md:text-sm text-gray-600">{indicator.description}</p>
          </motion.div>
        ))}
      </div>

      {detailed && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Rekomendasi Strategis</h3>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 bg-indigo-50 rounded-lg"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-700 flex-1">{rec}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default BonusAnalysis;
