import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { PERFORMANCE_DATA, WER_DATA, SATISFACTION_DATA } from '../constants';

export const MetricsCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      
      {/* Chart 1: Time Reduction */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h4 className="text-md font-bold text-slate-800 mb-4">Task Completion Time (Minutes)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PERFORMANCE_DATA} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="group" type="category" />
              <Tooltip cursor={{ fill: 'transparent' }} />
              <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Minutes" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-green-600 font-medium mt-2 text-center">41.8% Time Reduction Observed (p &lt; 0.01)</p>
      </div>

      {/* Chart 2: ASR Accuracy */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h4 className="text-md font-bold text-slate-800 mb-4">ASR Word Error Rate (Lower is Better)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WER_DATA}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ef4444" radius={[4, 4, 0, 0]} name="WER %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-slate-600 font-medium mt-2 text-center">Domain Adaptation (Fine-Tuning) reduced errors by ~46%.</p>
      </div>

      {/* Chart 3: Satisfaction (Radar) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
        <h4 className="text-md font-bold text-slate-800 mb-4">User Satisfaction (1-5 Scale)</h4>
         <div className="h-64 w-full flex justify-center">
            {/* Using a Bar chart for simplicity as Radar needs more data points to look good, 
                but data is provided as single points in constants. 
                Let's stick to Bar for clarity based on data structure provided. */}
            <ResponsiveContainer width="100%" height="100%">
             <BarChart data={SATISFACTION_DATA} barSize={60}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} name="Score" />
             </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};