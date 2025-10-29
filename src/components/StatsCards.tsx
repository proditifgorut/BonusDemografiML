import React from 'react';
import { Users, TrendingUp, Target, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const StatsCards: React.FC = () => {
  const stats: StatCard[] = [
    {
      title: 'Total Penduduk',
      value: '275.8 Juta',
      change: '+1.2% dari 2024',
      icon: <Users className="w-6 h-6" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Usia Produktif',
      value: '185.4 Juta',
      change: '67.2% populasi',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Rasio Ketergantungan',
      value: '48.8%',
      change: 'Menurun 2.1%',
      icon: <Target className="w-6 h-6" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Periode Bonus',
      value: '2020-2045',
      change: '20 tahun tersisa',
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-100"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
              {stat.icon}
            </div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">{stat.title}</h3>
          <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
          <p className="text-xs md:text-sm text-gray-500">{stat.change}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
