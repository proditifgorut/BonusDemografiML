import React from 'react';
import ReactECharts from 'echarts-for-react';
import { motion } from 'framer-motion';

const DemographicTrend: React.FC = () => {
  const years = ['2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'];
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      }
    },
    legend: {
      data: ['Usia Produktif', 'Usia Non-Produktif', 'Rasio Ketergantungan'],
      bottom: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: years,
      boundaryGap: false
    },
    yAxis: [
      {
        type: 'value',
        name: 'Jumlah (Juta)',
        position: 'left',
        axisLabel: {
          formatter: '{value}'
        }
      },
      {
        type: 'value',
        name: 'Rasio (%)',
        position: 'right',
        axisLabel: {
          formatter: '{value}%'
        }
      }
    ],
    series: [
      {
        name: 'Usia Produktif',
        type: 'line',
        data: [180.2, 181.8, 183.4, 184.5, 185.2, 185.4, 185.8, 186.1, 186.3, 186.4, 186.2],
        smooth: true,
        itemStyle: {
          color: '#10b981'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },
              { offset: 1, color: 'rgba(16, 185, 129, 0.05)' }
            ]
          }
        }
      },
      {
        name: 'Usia Non-Produktif',
        type: 'line',
        data: [92.5, 92.8, 93.2, 93.5, 93.8, 94.2, 94.6, 95.1, 95.7, 96.3, 97.0],
        smooth: true,
        itemStyle: {
          color: '#f59e0b'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(245, 158, 11, 0.3)' },
              { offset: 1, color: 'rgba(245, 158, 11, 0.05)' }
            ]
          }
        }
      },
      {
        name: 'Rasio Ketergantungan',
        type: 'line',
        yAxisIndex: 1,
        data: [51.3, 51.0, 50.7, 50.3, 49.9, 48.8, 49.2, 49.6, 50.1, 50.6, 51.3],
        smooth: true,
        itemStyle: {
          color: '#8b5cf6'
        },
        lineStyle: {
          width: 3,
          type: 'dashed'
        }
      }
    ]
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-4">Tren Demografi (2020-2030)</h2>
      <ReactECharts option={option} style={{ height: '400px' }} />
    </motion.div>
  );
};

export default DemographicTrend;
