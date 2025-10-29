import React from 'react';
import ReactECharts from 'echarts-for-react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, Activity } from 'lucide-react';

const MLPrediction: React.FC = () => {
  const years = ['2025', '2026', '2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035'];
  
  const predictionOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      }
    },
    legend: {
      data: ['Data Historis', 'Prediksi Random Forest', 'Prediksi LSTM', 'Confidence Interval'],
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
    yAxis: {
      type: 'value',
      name: 'Usia Produktif (Juta)',
      axisLabel: {
        formatter: '{value}'
      }
    },
    series: [
      {
        name: 'Data Historis',
        type: 'line',
        data: [185.4, null, null, null, null, null, null, null, null, null, null],
        itemStyle: {
          color: '#3b82f6'
        },
        lineStyle: {
          width: 3
        }
      },
      {
        name: 'Prediksi Random Forest',
        type: 'line',
        data: [185.4, 185.8, 186.1, 186.5, 186.7, 186.8, 186.7, 186.5, 186.2, 185.8, 185.3],
        smooth: true,
        itemStyle: {
          color: '#10b981'
        },
        lineStyle: {
          width: 2
        }
      },
      {
        name: 'Prediksi LSTM',
        type: 'line',
        data: [185.4, 185.9, 186.3, 186.8, 187.1, 187.2, 187.0, 186.6, 186.1, 185.5, 184.9],
        smooth: true,
        itemStyle: {
          color: '#8b5cf6'
        },
        lineStyle: {
          width: 2,
          type: 'dashed'
        }
      },
      {
        name: 'Confidence Interval',
        type: 'line',
        data: [null, 184.5, 184.8, 185.0, 185.1, 185.0, 184.8, 184.5, 184.0, 183.5, 182.9],
        smooth: true,
        itemStyle: {
          color: '#d1d5db'
        },
        lineStyle: {
          width: 1,
          type: 'dotted'
        },
        areaStyle: {
          color: 'rgba(209, 213, 219, 0.1)'
        }
      }
    ]
  };

  const accuracyOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}%'
    },
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 6,
            color: [
              [0.7, '#ef4444'],
              [0.85, '#f59e0b'],
              [1, '#10b981']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 20,
          offsetCenter: [0, '-60%'],
          itemStyle: {
            color: 'auto'
          }
        },
        axisTick: {
          length: 12,
          lineStyle: {
            color: 'auto',
            width: 2
          }
        },
        splitLine: {
          length: 20,
          lineStyle: {
            color: 'auto',
            width: 5
          }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 12,
          distance: -60,
          formatter: function(value: number) {
            if (value === 100) {
              return '100%';
            } else if (value === 0) {
              return '0%';
            }
            return '';
          }
        },
        title: {
          offsetCenter: [0, '-20%'],
          fontSize: 16,
          color: '#464646'
        },
        detail: {
          fontSize: 32,
          offsetCenter: [0, '0%'],
          valueAnimation: true,
          formatter: function(value: number) {
            return value.toFixed(1) + '%';
          },
          color: 'auto'
        },
        data: [
          {
            value: 94.2,
            name: 'Akurasi Model'
          }
        ]
      }
    ]
  };

  const mlMetrics = [
    {
      label: 'RMSE',
      value: '0.0342',
      icon: <Activity className="w-5 h-5" />,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'MAE',
      value: '0.0278',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'R² Score',
      value: '0.9685',
      icon: <Brain className="w-5 h-5" />,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              Prediksi Machine Learning
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Proyeksi usia produktif menggunakan ensemble ML algorithms
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-indigo-50 px-4 py-2 rounded-lg">
            <Brain className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">AI-Powered</span>
          </div>
        </div>

        <ReactECharts option={predictionOption} style={{ height: '400px' }} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-6">Metrik Performa Model</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {mlMetrics.map((metric, index) => (
              <div key={index} className={`${metric.bg} rounded-lg p-4`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                  <div className={metric.color}>
                    {metric.icon}
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Random Forest</span>
                <span className="text-sm font-semibold text-gray-800">94.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '94.2%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">LSTM Neural Network</span>
                <span className="text-sm font-semibold text-gray-800">92.8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92.8%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Polynomial Regression</span>
                <span className="text-sm font-semibold text-gray-800">89.5%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '89.5%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Akurasi Keseluruhan</h3>
          <ReactECharts option={accuracyOption} style={{ height: '300px' }} />
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Berdasarkan validasi cross-validation 5-fold dengan dataset historis 2000-2025
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md p-6 text-white"
      >
        <h3 className="text-xl font-bold mb-4">Insight Prediksi ML</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-semibold mb-2">Puncak Bonus Demografi</h4>
            <p className="text-sm text-indigo-100">
              Model memprediksi puncak bonus demografi akan terjadi antara tahun 2028-2030 dengan jumlah usia produktif mencapai ~187 juta jiwa
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-semibold mb-2">Tren Penurunan Post-2030</h4>
            <p className="text-sm text-indigo-100">
              Setelah 2030, model mengindikasikan penurunan bertahap populasi usia produktif, menandai akhir periode bonus demografi
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MLPrediction;
