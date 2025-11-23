import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const data7Days = [
  { day: 'Mon', demand: 4000, supply: 2400 },
  { day: 'Tue', demand: 3000, supply: 1398 },
  { day: 'Wed', demand: 2000, supply: 9800 },
  { day: 'Thu', demand: 2780, supply: 3908 },
  { day: 'Fri', demand: 1890, supply: 4800 },
  { day: 'Sat', demand: 2390, supply: 3800 },
  { day: 'Sun', demand: 3490, supply: 4300 },
];

const data30Days = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1} Nov`,
  demand: Math.floor(Math.random() * 4000) + 2000,
  supply: Math.floor(Math.random() * 4000) + 1500,
}));

const TrendChart: React.FC = () => {
  const [range, setRange] = useState<'7d' | '30d'>('7d');

  const getData = () => {
    return range === '30d' ? data30Days : data7Days;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-100 shadow-lg rounded-lg">
          <p className="font-semibold text-slate-800 mb-1">{label}</p>
          <div className="space-y-1">
            <p className="text-xs text-primary font-medium">
              Demand: {payload[0].value}
            </p>
            <p className="text-xs text-blue-500 font-medium">
              Supply: {payload[1].value}
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full flex flex-col">
       <div className="flex justify-end mb-4 gap-2">
         <button 
           onClick={() => setRange('7d')}
           className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${range === '7d' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
         >
           Last 7 Days
         </button>
         <button 
           onClick={() => setRange('30d')}
           className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${range === '30d' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
         >
           Last 30 Days
         </button>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={getData()}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="demand" 
              name="Market Demand"
              stroke="#7c3aed" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff' }} 
              activeDot={{ r: 8 }} 
            />
            <Line 
              type="monotone" 
              dataKey="supply" 
              name="Supply Capacity"
              stroke="#3b82f6" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;