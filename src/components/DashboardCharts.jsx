import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  BarChart,
  Bar
} from 'recharts';
import { Database, TrendingUp, Cpu, Thermometer, Box } from 'lucide-react';

// Custom Tooltip Component for Light Theme
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 border border-slate-200/80 p-3 rounded-xl shadow-xl backdrop-blur-md">
        {label && <p className="text-xs font-bold text-slate-500 mb-1.5">{label}</p>}
        {payload.map((item, index) => (
          <div key={index} className="flex items-center space-x-2 text-xs font-semibold my-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color || item.fill }} />
            <span className="text-slate-600">{item.name}:</span>
            <span className="text-slate-900 font-extrabold">{item.value.toLocaleString()}{item.unit || ''}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardCharts() {
  // 1. Doughnut Chart Data (Power Allocation) - Using Inova Green
  const powerDistributionData = [
    { name: 'IT Equipment', value: 295, percentage: 70, color: '#10b981' }, // Emerald Green
    { name: 'Cooling Systems', value: 76, percentage: 18, color: '#0ea5e9' }, // Sky Blue
    { name: 'Power Distribution Losses', value: 34, percentage: 8, color: '#f59e0b' }, // Amber
    { name: 'Lighting & Ancillary', value: 17, percentage: 4, color: '#94a3b8' } // Slate
  ];

  // 2. Line Chart Data (24h Temperature & Load Trends)
  const environmentalTrendsData = [
    { time: '00:00', avgTemp: 21.1, coolingLoad: 72, pue: 1.23 },
    { time: '02:00', avgTemp: 21.0, coolingLoad: 70, pue: 1.22 },
    { time: '04:00', avgTemp: 20.8, coolingLoad: 68, pue: 1.21 },
    { time: '06:00', avgTemp: 21.2, coolingLoad: 71, pue: 1.23 },
    { time: '08:00', avgTemp: 21.5, coolingLoad: 75, pue: 1.24 },
    { time: '10:00', avgTemp: 22.0, coolingLoad: 80, pue: 1.26 },
    { time: '12:00', avgTemp: 22.4, coolingLoad: 84, pue: 1.28 },
    { time: '14:00', avgTemp: 22.6, coolingLoad: 86, pue: 1.29 },
    { time: '16:00', avgTemp: 22.3, coolingLoad: 83, pue: 1.27 },
    { time: '18:00', avgTemp: 21.8, coolingLoad: 79, pue: 1.25 },
    { time: '20:00', avgTemp: 21.4, coolingLoad: 75, pue: 1.24 },
    { time: '22:00', avgTemp: 21.2, coolingLoad: 73, pue: 1.23 }
  ];

  // 3. Bar Chart Data (Zone Capacity Utilization)
  const zoneCapacityData = [
    { zone: 'Zone A', space: 82, power: 74, cooling: 80 },
    { zone: 'Zone B', space: 95, power: 88, cooling: 90 },
    { zone: 'Zone C', space: 60, power: 55, cooling: 65 },
    { zone: 'Zone D', space: 42, power: 38, cooling: 45 },
    { zone: 'Zone E', space: 78, power: 82, cooling: 76 }
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      
      {/* 1. Doughnut Chart Card (Power Distribution) */}
      <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2.5 mb-2">
            <Cpu className="h-5 w-5 text-emerald-500" />
            <h3 className="text-md font-bold text-slate-800">Power Distribution Breakdown</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Real-time power budget allocation across data center components (Total: 422 kW).
          </p>
        </div>
        
        <div className="h-[220px] w-full flex items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={powerDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {powerDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Centered label inside Doughnut */}
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">422</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Total kW</span>
          </div>
        </div>

        {/* Legend listing */}
        <div className="grid grid-cols-2 gap-2 mt-6 border-t border-slate-100 pt-4">
          {powerDistributionData.map((item, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-slate-500 font-medium truncate">{item.name}</span>
              <span className="text-slate-800 font-extrabold ml-auto">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Line Chart Card (Thermal & Efficiency Trends) */}
      <div className="glass-card p-6 rounded-2xl xl:col-span-2 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2.5">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <h3 className="text-md font-bold text-slate-800">Efficiency & Thermal Trends</h3>
            </div>
            <div className="flex items-center space-x-4 text-xs font-bold">
              <span className="flex items-center text-sky-500">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 mr-1.5" />
                Temp (°C)
              </span>
              <span className="flex items-center text-emerald-600">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5" />
                Cooling Load (%)
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Correlated 24-hour analysis comparing average rack temperature vs utility cooling load.
          </p>
        </div>

        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={environmentalTrendsData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.05)" />
              <XAxis 
                dataKey="time" 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false}
                domain={[15, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                name="Avg Temp" 
                type="monotone" 
                dataKey="avgTemp" 
                stroke="#0ea5e9" 
                strokeWidth={2.5}
                dot={{ r: 0 }}
                activeDot={{ r: 6, stroke: '#0ea5e9', strokeWidth: 2, fill: '#ffffff' }}
                unit="°C"
              />
              <Line 
                name="Cooling Load" 
                type="monotone" 
                dataKey="coolingLoad" 
                stroke="#10b981" 
                strokeWidth={2.5}
                dot={{ r: 0 }}
                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2, fill: '#ffffff' }}
                unit="%"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 pt-4 mt-4 font-semibold">
          <span>Target Rack Range: 18°C - 27°C (ASHRAE Standards)</span>
          <span className="text-emerald-600 font-bold">Peak efficiency: 04:00 AM (PUE 1.21)</span>
        </div>
      </div>

      {/* 3. Bar Chart Card (Zone Capacity Utilization) */}
      <div className="glass-card p-6 rounded-2xl xl:col-span-3 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2.5">
              <Box className="h-5 w-5 text-amber-500" />
              <h3 className="text-md font-bold text-slate-800">Zone Capacity Utilization</h3>
            </div>
            <div className="flex items-center space-x-4 text-xs font-bold">
              <span className="flex items-center text-emerald-600">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5" />
                U-Space (%)
              </span>
              <span className="flex items-center text-amber-500">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-1.5" />
                Power (%)
              </span>
              <span className="flex items-center text-sky-500">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 mr-1.5" />
                Cooling (%)
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Comparative analysis of space, power supply, and heat-rejection levels across facility layout zones.
          </p>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zoneCapacityData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.05)" />
              <XAxis 
                dataKey="zone" 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
                unit="%"
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar name="U-Space" dataKey="space" fill="#10b981" radius={[4, 4, 0, 0]} unit="%" />
              <Bar name="Power" dataKey="power" fill="#f59e0b" radius={[4, 4, 0, 0]} unit="%" />
              <Bar name="Cooling" dataKey="cooling" fill="#0ea5e9" radius={[4, 4, 0, 0]} unit="%" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 pt-4 mt-4 font-semibold">
          <span className="text-rose-600 font-bold">⚠️ Alert: Zone B Space Utilization is near critical threshold (95%)</span>
          <span>Last layout sweep: Today, 16:30</span>
        </div>
      </div>

    </div>
  );
}
