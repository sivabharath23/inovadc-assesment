import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function MetricCard({ title, value, change, isPositive, unit, icon: Icon, colorClass, children }) {
  return (
    <div className="glass-card p-5 rounded-2xl relative overflow-hidden group">
      {/* Background radial highlight */}
      <div className={`absolute -right-10 -top-10 w-28 h-28 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300 ${colorClass}`} />
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider">{title}</p>
          <div className="flex items-baseline mt-1 space-x-1">
            <span className="text-3xl font-extrabold text-primary tracking-tight">{value}</span>
            {unit && <span className="text-secondary text-sm font-semibold">{unit}</span>}
          </div>
        </div>
        <div className="p-2.5 rounded-xl border border-panel bg-panel text-secondary flex items-center justify-center">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        {change && (
          <div className="flex items-center space-x-1">
            {isPositive ? (
              <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                {change}
              </span>
            ) : (
              <span className="flex items-center text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
                <ArrowDownRight className="h-3 w-3 mr-0.5" />
                {change}
              </span>
            )}
            <span className="text-[10px] text-muted font-medium">vs last hour</span>
          </div>
        )}
        
        {/* If custom children are passed, render them */}
        {children && <div className="w-full mt-2">{children}</div>}
      </div>
    </div>
  );
}

// Special PUE Gauge Component
export function PueGauge({ value }) {
  const min = 1.0;
  const max = 2.0;
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);

  let statusColor = "status-pill-success";
  let statusText = "Excellent";

  if (value > 1.5) {
    statusColor = "status-pill-danger";
    statusText = "Poor";
  } else if (value > 1.25) {
    statusColor = "status-pill-warning";
    statusText = "Warning";
  }

  return (
    <div className="flex items-center justify-between w-full border-t border-panel pt-3 mt-1">
      <div className="relative w-16 h-10 flex items-center justify-center overflow-hidden">
        {/* Semi-circular gauge */}
        <svg className="w-16 h-16 transform -rotate-180 absolute -top-3" viewBox="0 0 100 100">
          {/* Gauge track */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="var(--panel-border)"
            strokeWidth="10"
            strokeDasharray="125 250"
          />
          {/* Gauge fill */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="url(#pueGradient)"
            strokeWidth="10"
            strokeDasharray="125 250"
            strokeDashoffset={125 - (percentage * 125)}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="pueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="60%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>
        </svg>
        <span className="text-[11px] font-bold text-secondary relative top-2">PUE</span>
      </div>
      
      <div className="text-right">
        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColor}`}>
          {statusText}
        </span>
        <p className="text-[10px] text-muted mt-1 font-semibold">Target: 1.20</p>
      </div>
    </div>
  );
}
