import React, { useState, useEffect } from 'react';
import { 
  Power, 
  Wind, 
  Droplet, 
  Activity, 
  Search, 
  Sliders, 
  AlertCircle, 
  Clock,
  ArrowRight,
  TrendingUp,
  Cpu,
  Thermometer,
  Fan
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import Header from './components/Header';
import MetricCard from './components/MetricCard';

// Custom Animated Fan Icon component (Realistic server chassis fan design)
const FanIconWrapper = ({ speed = 80, active = true, className }) => {
  // Speed is percentage (0-100). Calculate rotation duration.
  const duration = active && speed > 0 ? `${(100 / speed) * 0.5}s` : '0s';
  const displaySpeed = active ? speed : 0;

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Outer Square Fan Housing */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-slate-700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fan Frame */}
        <rect x="2" y="2" width="96" height="96" rx="10" fill="var(--input-bg)" stroke="var(--card-border)" strokeWidth="4" />
        
        {/* Mounting screw holes in 4 corners */}
        <circle cx="12" cy="12" r="4.5" fill="var(--bg-app)" stroke="var(--card-hover-border)" strokeWidth="1.5" />
        <circle cx="88" cy="12" r="4.5" fill="var(--bg-app)" stroke="var(--card-hover-border)" strokeWidth="1.5" />
        <circle cx="12" cy="88" r="4.5" fill="var(--bg-app)" stroke="var(--card-hover-border)" strokeWidth="1.5" />
        <circle cx="88" cy="88" r="4.5" fill="var(--bg-app)" stroke="var(--card-hover-border)" strokeWidth="1.5" />
        
        {/* Inner circular vent cutout */}
        <circle cx="50" cy="50" r="40" fill="var(--bg-app)" stroke="var(--card-border)" strokeWidth="3" />
        
        {/* Static fan grill lines */}
        <circle cx="50" cy="50" r="32" stroke="var(--card-border)" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3,3" />
        
        {/* Horizontal & Vertical structural brackets */}
        <line x1="50" y1="10" x2="50" y2="90" stroke="var(--card-border)" strokeWidth="1.5" strokeOpacity="0.4" />
        <line x1="10" y1="50" x2="90" y2="50" stroke="var(--card-border)" strokeWidth="1.5" strokeOpacity="0.4" />
      </svg>

      {/* Rotating Blades Container */}
      <div
        className={`absolute flex items-center justify-center ${active && speed > 0 ? 'animate-spin' : ''}`}
        style={{
          width: '74%',
          height: '74%',
          animationDuration: duration,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Dynamic green gradient that lights up when running */}
            <linearGradient id="blade-grad-running" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="60%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
            
            {/* Dark gray gradient when stopped */}
            <linearGradient id="blade-grad-stopped" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="60%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          {/* 7 curved blades */}
          <g transform="translate(50,50)">
            {[0, 51.4, 102.8, 154.2, 205.6, 257, 308.4].map((angle, index) => (
              <path
                key={index}
                d="M 0,0 C 8,-16 26,-24 35,-12 C 40,-4 32,14 12,9 Z"
                fill={displaySpeed > 0 ? "url(#blade-grad-running)" : "url(#blade-grad-stopped)"}
                transform={`rotate(${angle})`}
                stroke="var(--bg-app)"
                strokeWidth="0.5"
              />
            ))}

            {/* Center rotor hub */}
            <circle cx="0" cy="0" r="12" fill="var(--card-border)" stroke="var(--card-hover-border)" strokeWidth="2" />
            {/* Metallic highlight */}
            <circle cx="-3" cy="-3" r="3.5" fill="#f8fafc" opacity={displaySpeed > 0 ? "0.2" : "0.05"} />
          </g>
        </svg>
      </div>

      {/* Speed Indicator Dot */}
      {displaySpeed > 0 && (
        <span className="absolute bottom-1 right-1 flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
      )}
    </div>
  );
};

// Custom Tooltip Component for consistent styling
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-tooltip border border-panel p-2.5 rounded shadow-lg text-xs font-semibold">
        {label && <p className="text-slate-550 mb-1 font-mono">{label}</p>}
        {payload.map((item, index) => (
          <div key={index} className="flex items-center space-x-2 my-0.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color || item.fill }} />
            <span className="text-slate-400 dark:text-slate-500">{item.name}:</span>
            <span className="text-primary font-bold tabular-numbers">{item.value.toFixed(1)}{item.unit || ''}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function App() {
  const [unitOn, setUnitOn] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(true);

  // Sync theme to root class name
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDark]);
  
  // Real-time fluctuating telemetry state
  const [telemetry, setTelemetry] = useState({
    airInTemp: 77.8,
    airOutTemp: 62.2,
    rackInTemp: 72.4,
    ewt: 45.5,
    lwt: 54.1,
    fanSpeedCmd: 80,
    valveOpen: 65,
    capacity: 42.5,
    fans: [82.1, 81.8, 82.5, 80.2, 81.4, 82.0],
    waterFlow: 24.5,
    waterPressure: 45.2,
    valveCmd: 65.0,
    dpValue: 1.25,
    powerA: 'Normal',
    powerB: 'Normal'
  });

  // Rolling history for real-time scrolling charts (max 10 entries)
  const [historyData, setHistoryData] = useState([]);

  // Telemetry loop: Updates and records history
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      setTelemetry(prev => {
        let next;
        if (unitOn) {
          next = {
            ...prev,
            airInTemp: 76.5 + Math.random() * 1.5,
            airOutTemp: 61.2 + Math.random() * 1.2,
            rackInTemp: 71.5 + Math.random() * 1.0,
            ewt: 44.8 + Math.random() * 0.8,
            lwt: 53.2 + Math.random() * 1.2,
            fanSpeedCmd: 80,
            valveOpen: 63 + Math.random() * 2.5,
            capacity: 40.5 + Math.random() * 3.0,
            fans: prev.fans.map(() => 78.0 + Math.random() * 4.5),
            waterFlow: 23.5 + Math.random() * 1.5,
            waterPressure: 44.2 + Math.random() * 1.5,
            valveCmd: 65.0,
            dpValue: 1.15 + Math.random() * 0.15,
            powerA: 'Normal',
            powerB: 'Normal'
          };
        } else {
          // Off states
          next = {
            ...prev,
            airInTemp: prev.airInTemp < 74.0 ? prev.airInTemp + 0.1 : prev.airInTemp - 0.1,
            airOutTemp: prev.airOutTemp < 74.0 ? prev.airOutTemp + 0.3 : prev.airOutTemp - 0.1,
            rackInTemp: prev.rackInTemp < 74.0 ? prev.rackInTemp + 0.15 : prev.rackInTemp - 0.1,
            ewt: prev.ewt < 74.0 ? prev.ewt + 0.45 : prev.ewt - 0.1,
            lwt: prev.lwt < 74.0 ? prev.lwt + 0.35 : prev.lwt - 0.1,
            fanSpeedCmd: 0,
            valveOpen: 0,
            capacity: 0,
            fans: prev.fans.map(f => f > 0.5 ? f - 6.0 : 0),
            waterFlow: 0,
            waterPressure: 0,
            valveCmd: 0,
            dpValue: 0,
            powerA: 'OFF: Failure',
            powerB: 'OFF: Failure'
          };
        }

        // Add to history
        setHistoryData(prevHistory => {
          const updated = [
            ...prevHistory,
            {
              time: timeStr,
              airInTemp: next.airInTemp,
              airOutTemp: next.airOutTemp,
              rackInTemp: next.rackInTemp,
              ewt: next.ewt,
              lwt: next.lwt,
              waterFlow: next.waterFlow,
              capacity: next.capacity
            }
          ];
          if (updated.length > 10) updated.shift();
          return updated;
        });

        return next;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [unitOn]);

  // Full system SNMP registry configurations
  const snmpRegisters = [
    { code: 'EEPROM_UnitOnOff', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.12', variable: 'EEPROM_UnitOnOff', description: 'Unit On/Off', values: 'ON/OFF', factory: 'OFF', units: '-', access: 'Read/Write', current: unitOn ? 'ON' : 'OFF' },
    { code: 'SV_AirInTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.156', variable: 'SV_AirInTemp', description: 'Air In Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.airInTemp.toFixed(1) },
    { code: 'SV_AirOutTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.226', variable: 'SV_AirOutTemp', description: 'Air Out Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.airOutTemp.toFixed(1) },
    { code: 'SV_RoomTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.227', variable: 'SV_RoomTemp', description: 'Rack In Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.rackInTemp.toFixed(1) },
    { code: 'SV_EnterWaterTemperature', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.137', variable: 'SV_EnterWaterTemperature', description: 'EWT', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.ewt.toFixed(1) },
    { code: 'SV_LeavingWaterTemperature', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.139', variable: 'SV_LeavingWaterTemperature', description: 'LWT', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.lwt.toFixed(1) },
    { code: 'SV_FanSpeedCommand', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.172', variable: 'SV_FanSpeedCommand', description: 'Fan Speed Command', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fanSpeedCmd },
    { code: 'SV_ValveOpen', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.106', variable: 'SV_ValveOpen', description: 'Valve Open', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.valveOpen.toFixed(1) },
    { code: 'SV_Capacity', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.159', variable: 'SV_Capacity', description: 'Capacity', values: 'Actual', factory: 'Actual', units: 'kW', access: 'Read Only', current: telemetry.capacity.toFixed(1) },
    { code: 'SV_F1Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.100', variable: 'SV_F1Speed', description: 'F1 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[0].toFixed(1) },
    { code: 'SV_F2Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.101', variable: 'SV_F2Speed', description: 'F2 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[1].toFixed(1) },
    { code: 'SV_F3Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.102', variable: 'SV_F3Speed', description: 'F3 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[2].toFixed(1) },
    { code: 'SV_F4Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.103', variable: 'SV_F4Speed', description: 'F4 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[3].toFixed(1) },
    { code: 'SV_F5Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.104', variable: 'SV_F5Speed', description: 'F5 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[4].toFixed(1) },
    { code: 'SV_F6Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.105', variable: 'SV_F6Speed', description: 'F6 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[5].toFixed(1) },
    { code: 'SV_WaterFlow', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.138', variable: 'SV_WaterFlow', description: 'Water Flow', values: 'Actual', factory: 'Actual', units: 'Gpm', access: 'Read Only', current: telemetry.waterFlow.toFixed(1) },
    { code: 'SV_WaterPressure', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.140', variable: 'SV_WaterPressure', description: 'Water Pressure', values: 'Actual', factory: 'Actual', units: 'Psi', access: 'Read Only', current: telemetry.waterPressure.toFixed(1) },
    { code: 'SV_ValveCommand', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.155', variable: 'SV_ValveCommand', description: 'Valve Command', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.valveCmd },
    { code: 'SV_dPValue', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.229', variable: 'SV_dPValue', description: 'dP Value', values: 'Actual', factory: 'Actual', units: 'Wc', access: 'Read Only', current: telemetry.dpValue.toFixed(2) },
    { code: 'SV_PowerA', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.157', variable: 'SV_PowerA', description: 'Power A', values: 'Normal/Failure', factory: 'ON : Normal', units: '-', access: 'Read Only', current: telemetry.powerA },
    { code: 'SV_PowerB', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.158', variable: 'SV_PowerB', description: 'Power B', values: 'Normal/Failure', factory: 'ON : Normal', units: '-', access: 'Read Only', current: telemetry.powerB }
  ];

  // Filtering OID search
  const filteredRegisters = snmpRegisters.filter(reg => 
    reg.variable.toLowerCase().includes(searchQuery.toLowerCase()) || 
    reg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    reg.oid.includes(searchQuery)
  );

  // Dynamic Chart Theme Styles
  const chartColors = {
    grid: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.06)',
    axis: isDark ? '#475569' : '#94a3b8',
    radarGrid: isDark ? '#1e293b' : '#cbd5e1'
  };

  return (
    <div className="min-h-screen bg-app text-primary flex flex-col selection:bg-emerald-950 selection:text-emerald-300 transition-colors duration-200">
      
      {/* Corporate Header component */}
      <Header isDark={isDark} setIsDark={setIsDark} />

      {/* Main Container */}
      <main className="flex-grow py-6 px-8 max-w-full w-full space-y-6 relative z-10">
        
        {/* 1. Unit Main Switch Panel */}
        <div className="glass-card p-5 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setUnitOn(!unitOn)}
              className={`h-11 w-11 rounded-md flex items-center justify-center border transition-all duration-150 shadow-md cursor-pointer ${
                unitOn 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500' 
                  : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-750 text-slate-500 dark:text-slate-400 border-panel'
              }`}
            >
              <Power className="h-5 w-5" />
            </button>
            <div>
              <h2 className="text-sm font-bold text-primary flex items-center gap-2">
                Inova In-Row Chiller Controller (CDU-A1)
                <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold border ${
                  unitOn ? 'status-pill-success' : 'bg-panel text-slate-400 border-panel'
                }`}>
                  {unitOn ? 'ONLINE & TRANSMITTING' : 'UNIT SHUTDOWN'}
                </span>
              </h2>
              <p className="text-[10px] text-slate-400 dark:text-slate-550 font-semibold mt-0.5">
                SNMP Target: <code className="bg-panel px-1 py-0.5 rounded border border-panel text-[10px] font-bold text-slate-400">10.140.22.41</code>
              </p>
            </div>
          </div>

          {/* Quick status feed */}
          <div className="flex items-center space-x-5 text-xs bg-panel px-4 py-2.5 rounded-md border border-panel">
            <div className="border-r border-panel pr-5">
              <span className="text-[9px] font-bold text-slate-550 block uppercase tracking-wider">Dual Feed Input</span>
              <span className={`font-bold ${unitOn ? 'text-emerald-500' : 'text-slate-500'}`}>
                {unitOn ? 'Feeds A & B Active' : 'OFF'}
              </span>
            </div>
            <div className="border-r border-panel pr-5">
              <span className="text-[9px] font-bold text-slate-555 block uppercase tracking-wider">Valve Position</span>
              <span className="font-bold text-primary tabular-numbers">{telemetry.valveOpen.toFixed(0)}% Open</span>
            </div>
            <div>
              <span className="text-[9px] font-bold text-slate-555 block uppercase tracking-wider">Chiller Capacity</span>
              <span className="font-bold text-emerald-500 tabular-numbers">{telemetry.capacity.toFixed(1)} kW</span>
            </div>
          </div>
        </div>

        {/* 2. Top row: Telemetry Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <MetricCard title="Capacity" value={telemetry.capacity.toFixed(1)} unit="kW" icon={Activity} colorClass="bg-emerald-500">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span>OID: 1.3.6.1.4.1.63131.1.255.159</span>
              <span className="text-emerald-400 font-bold">{unitOn ? 'Active' : 'Offline'}</span>
            </div>
          </MetricCard>

          <MetricCard title="Rack In Temp" value={telemetry.rackInTemp.toFixed(1)} unit="°F" icon={Thermometer} colorClass="bg-sky-500">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span>OID: 1.3.6.1.4.1.63131.1.255.227</span>
              <span className={telemetry.rackInTemp > 74 ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                {unitOn ? 'Nominal' : 'Ambient'}
              </span>
            </div>
          </MetricCard>

          <MetricCard title="Water Flow" value={telemetry.waterFlow.toFixed(1)} unit="Gpm" icon={Droplet} colorClass="bg-blue-500">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span>OID: 1.3.6.1.4.1.63131.1.255.138</span>
              <span className="font-mono text-slate-400 font-bold">{telemetry.waterPressure.toFixed(0)} Psi Base</span>
            </div>
          </MetricCard>

          <MetricCard 
            title="Fan Speed Command" 
            value={telemetry.fanSpeedCmd.toString()} 
            unit="%" 
            icon={(props) => <FanIconWrapper {...props} speed={telemetry.fanSpeedCmd} active={unitOn} />} 
            colorClass="bg-amber-500"
          >
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span>OID: 1.3.6.1.4.1.63131.1.255.172</span>
              <span className={`font-bold ${unitOn && telemetry.fanSpeedCmd > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                {unitOn && telemetry.fanSpeedCmd > 0 ? 'Fans Active' : 'Stopped'}
              </span>
            </div>
          </MetricCard>

          <MetricCard title="dP Value" value={telemetry.dpValue.toFixed(2)} unit="Wc" icon={Sliders} colorClass="bg-indigo-500">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span>OID: 1.3.6.1.4.1.63131.1.255.229</span>
              <span className="text-slate-400 font-bold">dP Value</span>
            </div>
          </MetricCard>

          <MetricCard 
            title="Power Redundancy" 
            value={unitOn ? "Dual Feed" : "Offline"} 
            unit="" 
            icon={Cpu} 
            colorClass={unitOn ? "bg-emerald-500" : "bg-rose-500"}
          >
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mt-1.5 pt-1.5 border-t border-slate-800/40">
              <span className={telemetry.powerA === 'Normal' ? 'text-emerald-400' : 'text-rose-450'}>A: {telemetry.powerA}</span>
              <span className={telemetry.powerB === 'Normal' ? 'text-emerald-400' : 'text-rose-450'}>B: {telemetry.powerB}</span>
            </div>
          </MetricCard>
        </div>

        {/* 3. Core Loop Visualizers (Side-by-Side Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Loop A: Airflow & Heat Exchanger Diagram (Corporate List View) */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Wind className="h-4 w-4 text-emerald-450" />
                <h3 className="text-sm font-bold text-primary">Thermal Airflow Loop</h3>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
                Displays Air Intake vs Air Out temperatures passing through the cooling block core.
              </p>
            </div>

            <div className="bg-panel border border-panel rounded-md overflow-hidden divide-y divide-panel">
              <div className="flex items-center justify-between p-3.5">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Air In Temp (SV_AirInTemp)</span>
                  <span className="text-slate-500 font-mono text-[9px]">OID: 1.3.6.1.4.1.63131.1.255.156</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-bold text-primary tabular-numbers">{telemetry.airInTemp.toFixed(1)}</span>
                  <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Air Out Temp (SV_AirOutTemp)</span>
                  <span className="text-slate-505 font-mono text-[9px]">OID: 1.3.6.1.4.1.63131.1.255.226</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-bold text-sky-505 dark:text-sky-600 tabular-numbers">{telemetry.airOutTemp.toFixed(1)}</span>
                  <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Rack In Temp (SV_RoomTemp)</span>
                  <span className="text-slate-505 font-mono text-[9px]">OID: 1.3.6.1.4.1.63131.1.255.227</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-bold text-emerald-500 tabular-numbers">{telemetry.rackInTemp.toFixed(1)}</span>
                  <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
                </div>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-500 font-bold mt-4">
              Temperature drop delta (Air In - Air Out): <span className="text-emerald-500">{(telemetry.airInTemp - telemetry.airOutTemp).toFixed(1)}°F</span>
            </div>
          </div>

          {/* Loop B: Hydraulic Loop & Valve Statuses (Corporate List View) */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Droplet className="h-4 w-4 text-sky-455" />
                <h3 className="text-sm font-bold text-primary">Hydraulic Circulation loop</h3>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
                Displays enter/leaving water loops, pressure states, and valve command rates.
              </p>
            </div>

            <div className="bg-panel border border-panel rounded-md overflow-hidden divide-y divide-panel">
              <div className="flex justify-between items-center p-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase tracking-wider">EWT</span>
                  <span className="text-[9px] text-slate-505 font-mono">OID: 1.3.6.1.4.1.63131.1.255.137</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-bold text-sky-505 dark:text-sky-600 tabular-numbers">{telemetry.ewt.toFixed(1)}</span>
                  <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase tracking-wider">LWT</span>
                  <span className="text-[9px] text-slate-505 font-mono">OID: 1.3.6.1.4.1.63131.1.255.139</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-bold text-emerald-500 tabular-numbers">{telemetry.lwt.toFixed(1)}</span>
                  <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
                </div>
              </div>

              {/* Grid block for secondary hydraulic metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-panel bg-slate-900/5">
                <div className="p-3 text-center">
                  <span className="text-[9px] font-bold text-slate-550 block uppercase">Water Flow</span>
                  <span className="text-xs font-mono font-bold text-secondary tabular-numbers">{telemetry.waterFlow.toFixed(1)} Gpm</span>
                </div>
                <div className="p-3 text-center">
                  <span className="text-[9px] font-bold text-slate-550 block uppercase">Water Pressure</span>
                  <span className="text-xs font-mono font-bold text-secondary tabular-numbers">{telemetry.waterPressure.toFixed(1)} Psi</span>
                </div>
                <div className="p-3 text-center">
                  <span className="text-[9px] font-bold text-slate-550 block uppercase">dP Value</span>
                  <span className="text-xs font-mono font-bold text-secondary tabular-numbers">{telemetry.dpValue.toFixed(2)} Wc</span>
                </div>
                <div className="p-3 text-center">
                  <span className="text-[9px] font-bold text-slate-550 block uppercase">Valve Command</span>
                  <span className="text-xs font-mono font-bold text-secondary tabular-numbers">{telemetry.valveCmd.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-505 font-bold mt-4">
              Chilled Loop Heat Absorption Delta (LWT - EWT): <span className="text-sky-505 dark:text-sky-600">{(telemetry.lwt - telemetry.ewt).toFixed(1)}°F</span>
            </div>
          </div>

        </div>

        {/* 4. Fan Core Array status Board (Innovative Modular Diagnostic Cards) */}
        <div className="glass-card p-5 rounded-lg">
          <div className="flex justify-between items-center mb-5">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Sliders className="h-4 w-4 text-emerald-450" />
                <h3 className="text-sm font-bold text-primary">Cooling Fan Core Array</h3>
              </div>
              <p className="text-xs text-secondary">
                Modular diagnostics mapped to individual chassis fan extractors (OID: .100 to .105).
              </p>
            </div>
            <span className="text-xs text-secondary font-bold">Status: <strong className="text-emerald-500 font-extrabold">{unitOn ? '6 ACTIVE' : 'STOPPED'}</strong></span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {telemetry.fans.map((fan, idx) => {
              const displayRpm = unitOn && fan > 0 ? Math.round(fan * 48.5 + (idx * 3) + Math.random() * 5) : 0;
              const displayAmps = unitOn && fan > 0 ? (fan * 0.011 + (idx * 0.01)).toFixed(2) : "0.00";
              const vibration = unitOn && fan > 0 ? (0.012 + Math.random() * 0.008).toFixed(3) : "0.000";

              return (
                <div 
                  key={idx} 
                  className="bg-panel border border-panel rounded-xl p-4 flex flex-col items-center justify-between transition-all duration-300 relative group overflow-hidden shadow-xs hover:border-emerald-500/40 hover:shadow-md hover:scale-[1.02]"
                >
                  {/* Subtle airflow breathing gradient highlight */}
                  {unitOn && fan > 0 && (
                    <div 
                      className="absolute inset-0 bg-gradient-to-t from-emerald-500/[0.04] to-transparent pointer-events-none transition-all duration-300 opacity-60 group-hover:opacity-100" 
                    />
                  )}

                  <div className="w-full flex items-center justify-between text-[10px] text-muted font-bold mb-3 border-b border-panel pb-1.5 z-10">
                    <span className="text-secondary uppercase">FAN {idx + 1}</span>
                    <span className="font-mono text-[8px] opacity-75">.10{idx}</span>
                  </div>

                  <div className="relative mb-3 z-10">
                    {/* Glowing ring around the fan */}
                    <div className={`absolute -inset-1.5 rounded-xl blur-xs opacity-20 transition-all duration-300 group-hover:opacity-40 ${
                      unitOn && fan > 0 ? 'bg-emerald-500' : 'bg-transparent'
                    }`} />
                    
                    <FanIconWrapper 
                      speed={fan} 
                      active={unitOn} 
                      className="h-16 w-16 text-emerald-450 dark:text-emerald-600 relative z-10" 
                    />
                  </div>

                  <div className="text-center z-10 w-full">
                    <div className="text-sm font-extrabold text-primary tabular-numbers">
                      {fan.toFixed(1)}%
                    </div>
                    <div className="text-[9px] font-mono text-muted tabular-numbers mt-0.5">
                      {displayRpm} RPM
                    </div>
                  </div>

                  {/* Micro statistics */}
                  <div className="w-full grid grid-cols-2 gap-1 border-t border-panel mt-3 pt-2 text-[8px] text-muted font-bold font-mono z-10">
                    <div className="text-left border-r border-panel pr-1">
                      <span className="block opacity-60 text-[7px] uppercase">Current</span>
                      <span className="text-secondary tabular-numbers">{displayAmps}A</span>
                    </div>
                    <div className="text-right pl-1">
                      <span className="block opacity-60 text-[7px] uppercase">Vibr.</span>
                      <span className="text-secondary tabular-numbers">{vibration}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Real-time scrolling charts & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Line Chart 1: Air Temp */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-secondary uppercase mb-1">Air Temperatures</h4>
              <p className="text-[10px] text-muted mb-4">Scrolling graph of Air In Temp vs Air Out Temp.</p>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="time" stroke={chartColors.axis} fontSize={9} tickLine={false} />
                  <YAxis stroke={chartColors.axis} fontSize={9} tickLine={false} domain={[50, 90]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line name="Air In Temp" type="monotone" dataKey="airInTemp" stroke="#fbbf24" strokeWidth={1.5} dot={false} />
                  <Line name="Air Out Temp" type="monotone" dataKey="airOutTemp" stroke="#38bdf8" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line Chart 2: Water Loop Temps (EWT vs LWT) */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-secondary uppercase mb-1">Water Loop Temperatures</h4>
              <p className="text-[10px] text-muted mb-4">Scrolling graph of EWT vs LWT.</p>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="time" stroke={chartColors.axis} fontSize={9} tickLine={false} />
                  <YAxis stroke={chartColors.axis} fontSize={9} tickLine={false} domain={[40, 70]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line name="EWT" type="monotone" dataKey="ewt" stroke="#38bdf8" strokeWidth={1.5} dot={false} />
                  <Line name="LWT" type="monotone" dataKey="lwt" stroke="#10b981" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Doughnut Chart 3: Valve Position */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-secondary uppercase mb-1">Chiller Valve Opening</h4>
              <p className="text-[10px] text-muted mb-4">Valve Open percentage vs closed headroom (SV_ValveOpen).</p>
            </div>
            <div className="h-[200px] w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Valve Open', value: parseFloat(telemetry.valveOpen.toFixed(1)), color: '#10b981', unit: '%' },
                      { name: 'Valve Closed', value: parseFloat(Math.max(0, 100 - telemetry.valveOpen).toFixed(1)), color: isDark ? '#1e293b' : '#cbd5e1', unit: '%' }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    <Cell fill="#10b981" />
                    <Cell fill={isDark ? '#1e293b' : '#cbd5e1'} />
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Centered label inside Doughnut */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-primary tracking-tight tabular-numbers">
                  {telemetry.valveOpen.toFixed(0)}%
                </span>
                <span className="text-[8px] text-muted uppercase tracking-wider font-bold">Open</span>
              </div>
            </div>
          </div>

          {/* Radar Chart 4: Fan Array Speed Balance */}
          <div className="glass-card p-5 rounded-lg flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-secondary uppercase mb-1">Fan Speeds Balance</h4>
              <p className="text-[10px] text-muted mb-4">Radar mapping comparing real-time speeds of Fans 1-6.</p>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={telemetry.fans.map((f, i) => ({ subject: `F${i + 1}`, speed: parseFloat(f.toFixed(1)) }))}>
                  <PolarGrid stroke={chartColors.radarGrid} />
                  <PolarAngleAxis dataKey="subject" stroke={chartColors.axis} fontSize={9} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={chartColors.axis} tick={false} axisLine={false} />
                  <Radar name="Speed" dataKey="speed" stroke="#10b981" fill="#10b981" fillOpacity={0.25} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

           {/* 6. SNMP Registry Database */}
        <div className="glass-card p-5 rounded-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-panel gap-4 mb-6">
            <div>
              <h3 className="text-sm font-bold text-primary">SNMP Register database</h3>
              <p className="text-xs text-secondary">
                Full list of active SNMP variables, OIDs, and current telemetry registers.
              </p>
            </div>
            
            {/* Search OID */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-muted" />
              <input
                type="text"
                placeholder="Search parameter code or SNMP OID..."
                className="w-full pl-9 pr-4 py-1.5 bg-input rounded-md border border-panel text-xs text-primary focus:outline-none focus:border-emerald-500/50 transition-colors shadow-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-panel text-muted font-bold uppercase text-[9px] tracking-wider">
                  <th className="pb-3 pr-2">Variable</th>
                  <th className="pb-3 pr-2">Description</th>
                  <th className="pb-3 pr-2 font-mono">SNMP OID</th>
                  <th className="pb-3 pr-2">Data Type</th>
                  <th className="pb-3 pr-2 text-center">Factory Set</th>
                  <th className="pb-3 pr-2 text-center">Unit</th>
                  <th className="pb-3 pr-2 text-center">Access</th>
                  <th className="pb-3 text-right">Current Value</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegisters.map((reg, idx) => (
                  <tr key={idx} className="border-b border-panel/60 hover:bg-panel/20 odd:bg-panel/10 transition-colors text-secondary font-semibold">
                    <td className="py-2 text-primary">{reg.variable}</td>
                    <td className="py-2 text-secondary text-[11px]">{reg.description}</td>
                    <td className="py-2 font-mono text-emerald-500 text-[10px]">{reg.oid}</td>
                    <td className="py-2 text-muted text-[10px]">{reg.type}</td>
                    <td className="py-2 text-center text-secondary">{reg.factory}</td>
                    <td className="py-2 text-center font-bold text-primary">{reg.units}</td>
                    <td className="py-2 text-center text-muted text-[10px]">{reg.access}</td>
                    <td className="py-2 text-right text-primary font-mono font-bold">
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] tabular-numbers ${reg.variable === 'EEPROM_UnitOnOff'
                        ? reg.current === 'ON' ? 'status-pill-success' : 'bg-panel text-secondary border border-panel'
                        : reg.variable.includes('Temp')
                          ? 'status-pill-info'
                          : reg.variable.includes('Speed')
                            ? 'bg-emerald-950/20 text-emerald-450 border border-emerald-900/40'
                            : 'bg-panel text-secondary border border-panel'
                        }`}>
                        {reg.current} {reg.units !== '-' ? reg.units : ''}
                      </span>
                    </td>
                  </tr>
                ))}
                
                {filteredRegisters.length === 0 && (
                  <tr>
                    <td colSpan="8" className="py-6 text-center text-secondary font-semibold">
                      <AlertCircle className="h-5 w-5 text-muted mx-auto mb-2" />
                      No registers match search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center text-[10px] text-muted border-t border-panel pt-4 mt-4 font-semibold">
            <span>Total active registers: 21 rows</span>
          </div>
        </div>

      </main>

      <footer className="w-full mt-auto bg-footer text-muted text-xs py-8 border-t border-footer">
        <div className="max-w-full px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Inova Cooling Solutions. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 font-semibold">
            <a href="#" className="hover:text-primary transition-colors">SNMP Documentation</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Modbus Specs</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
