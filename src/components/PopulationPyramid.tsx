import React from 'react';
import ReactECharts from 'echarts-for-react';
import { motion } from 'framer-motion';

const PopulationPyramid: React.FC = () => {
  const ageGroups = ['0-4', '5-9', '10-14', '15-19', '20-24', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', '65-69', '70-74', '75+'];
  
  const maleData = [-8.5, -8.2, -7.9, -8.7, -9.2, -8.9, -8.4, -7.8, -7.2, -6.5, -5.8, -4.9, -3.8, -2.9, -2.1, -1.8];
  const femaleData = [8.1, 7.8, 7.5, 8.3, 8.8, 8.5, 8.0, 7.4, 6.8, 6.2, 5.5, 4.7, 3.7, 2.8, 2.2, 2.0];

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params: any) {
        const male = Math.abs(params[0].value);
        const female = params[1].value;
        return `${params[0].name}<br/>Laki-laki: ${male.toFixed(1)} Juta<br/>Perempuan: ${female.toFixed(1)} Juta`;
      }
    },
    grid: {
      left: '10%',
      right: '10%',
      bottom: '10%',
      top: '5%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        formatter: function(value: number) {
          return Math.abs(value) + ' Jt';
        }
      },
      splitLine: {
        lineStyle: {
          color: '#f0f0f0'
        }
      }
    },
    yAxis: {
      type: 'category',
      data: ageGroups,
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      }
    },
    series: [
      {
        name: 'Laki-laki',
        type: 'bar',
        stack: 'total',
        data: maleData,
        itemStyle: {
          color: '#3b82f6',
          borderRadius: [4, 0, 0, 4]
        }
      },
      {
        name: 'Perempuan',
        type: 'bar',
        stack: 'total',
        data: femaleData,
        itemStyle: {
          color: '#ec4899',
          borderRadius: [0, 4, 4, 0]
        }
      }
    ]
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Piramida Penduduk 2025</h2>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-gray-600">Laki-laki</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-pink-500 rounded"></div>
            <span className="text-gray-600">Perempuan</span>
          </div>
        </div>
      </div>
      <ReactECharts option={option} style={{ height: '400px' }} />
    </motion.div>
  );
};

export default PopulationPyramid;
