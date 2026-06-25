import React, { useState } from 'react';
import { Server, Fan, Thermometer, ShieldAlert, Cpu, HardDrive } from 'lucide-react';

export default function RackVisualizer() {
  const [selectedRack, setSelectedRack] = useState('Rack-A04');
  const [viewMode, setViewMode] = useState('thermal'); // 'thermal', 'capacity', 'power'

  // Mock rack grid data (2 Rows of 6 Racks)
  const racksData = {
    'Rack-A01': { id: 'Rack-A01', space: 42, used: 38, temp: 20.5, power: 4.8, status: 'normal', zone: 'Row A' },
    'Rack-A02': { id: 'Rack-A02', space: 42, used: 40, temp: 22.1, power: 5.2, status: 'normal', zone: 'Row A' },
    'Rack-A03': { id: 'Rack-A03', space: 42, used: 32, temp: 25.4, power: 6.1, status: 'warning', zone: 'Row A' },
    'Rack-A04': { id: 'Rack-A04', space: 42, used: 36, temp: 27.8, power: 7.4, status: 'critical', zone: 'Row A' }, // Selected
    'Rack-A05': { id: 'Rack-A05', space: 42, used: 24, temp: 19.8, power: 3.2, status: 'normal', zone: 'Row A' },
    'Rack-A06': { id: 'Rack-A06', space: 42, used: 15, temp: 18.5, power: 1.8, status: 'normal', zone: 'Row A' },
    'Rack-B01': { id: 'Rack-B01', space: 42, used: 42, temp: 23.0, power: 5.8, status: 'normal', zone: 'Row B' },
    'Rack-B02': { id: 'Rack-B02', space: 42, used: 39, temp: 24.5, power: 5.5, status: 'normal', zone: 'Row B' },
    'Rack-B03': { id: 'Rack-B03', space: 42, used: 30, temp: 21.2, power: 4.2, status: 'normal', zone: 'Row B' },
    'Rack-B04': { id: 'Rack-B04', space: 42, used: 35, temp: 20.8, power: 4.9, status: 'normal', zone: 'Row B' },
    'Rack-B05': { id: 'Rack-B05', space: 42, used: 28, temp: 22.4, power: 3.9, status: 'normal', zone: 'Row B' },
    'Rack-B06': { id: 'Rack-B06', space: 42, used: 41, temp: 26.2, power: 6.8, status: 'warning', zone: 'Row B' },
  };

  // Mock server inventory details for the selected rack
  const rackInventories = {
    'Rack-A04': [
      { u: '40-42', name: 'Patch Panel B-24', type: 'network', status: 'online', power: 0.1 },
      { u: '38-39', name: 'Inova core switch v3', type: 'network', status: 'online', power: 0.8 },
      { u: '34-37', name: 'Blade Chassis A (16x Blades)', type: 'compute', status: 'critical', power: 3.2, error: 'Fan Failure in Bay 2' },
      { u: '30-33', name: 'Database Node 01 (DL380)', type: 'compute', status: 'online', power: 1.1 },
      { u: '26-29', name: 'Kubernetes Cluster Srv 05', type: 'compute', status: 'online', power: 0.9 },
      { u: '22-25', name: 'SAN Controller Core-A', type: 'storage', status: 'online', power: 0.7 },
      { u: '18-21', name: 'Storage Shelf A1 (24x SAS SSD)', type: 'storage', status: 'online', power: 0.5 },
      { u: '1-17', name: 'Empty U-Space', type: 'empty', status: 'offline', power: 0 },
    ],
    'Rack-A03': [
      { u: '38-42', name: 'Fiber Distribution Panel', type: 'network', status: 'online', power: 0.1 },
      { u: '35-37', name: 'Application Server Node 12', type: 'compute', status: 'online', power: 1.2 },
      { u: '30-34', name: 'VMware ESXi Host 04', type: 'compute', status: 'warning', power: 1.8, error: 'Memory ECC degradation warning' },
      { u: '24-29', name: 'High-Density Compute Cluster', type: 'compute', status: 'online', power: 2.5 },
      { u: '1-23', name: 'Empty U-Space', type: 'empty', status: 'offline', power: 0 },
    ]
  };

  const getInventory = (rackId) => {
    return rackInventories[rackId] || [
      { u: '40-42', name: 'Fiber Patch Panel', type: 'network', status: 'online', power: 0.1 },
      { u: '36-39', name: 'Core Router AR-900', type: 'network', status: 'online', power: 0.9 },
      { u: '30-35', name: 'Hypervisor Host (AMD EPYC)', type: 'compute', status: 'online', power: 1.4 },
      { u: '24-29', name: 'Storage Array (120TB)', type: 'storage', status: 'online', power: 0.8 },
      { u: '1-23', name: 'Empty U-Space', type: 'empty', status: 'offline', power: 0 },
    ];
  };

  // Helper to color-code racks based on selected view mode (Adapted for Light Theme)
  const getRackColor = (rack) => {
    const isSelected = selectedRack === rack.id;
    const border = isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200/80';

    if (viewMode === 'thermal') {
      if (rack.temp >= 27) return `bg-red-50 text-red-700 border-red-300 shadow-sm hover:bg-red-100/50 ${border}`;
      if (rack.temp >= 24) return `bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100/50 ${border}`;
      return `bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/50 ${border}`;
    }

    if (viewMode === 'capacity') {
      const utilPercent = (rack.used / rack.space) * 100;
      if (utilPercent >= 90) return `bg-purple-50 text-purple-700 border-purple-300 hover:bg-purple-100/50 ${border}`;
      if (utilPercent >= 70) return `bg-sky-50 text-sky-700 border-sky-300 hover:bg-sky-100/50 ${border}`;
      return `bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100/50 ${border}`;
    }

    if (viewMode === 'power') {
      if (rack.power >= 6.5) return `bg-orange-50 text-orange-700 border-orange-300 hover:bg-orange-100/50 ${border}`;
      if (rack.power >= 4.5) return `bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100/50 ${border}`;
      return `bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100/50 ${border}`;
    }
  };

  const currentRack = racksData[selectedRack];
  const currentInventory = getInventory(selectedRack);

  return (
    <div className="glass-card p-6 rounded-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <div className="flex items-center space-x-2.5 mb-2">
            <Server className="h-5 w-5 text-emerald-500" />
            <h3 className="text-md font-bold text-slate-800">Row Layout & Hotspot Visualizer</h3>
          </div>
          <p className="text-xs text-slate-500">
            Interactive heat maps and capacity views for rows A & B. Click any rack unit to view elevations.
          </p>
        </div>

        {/* View Mode Toggles */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
          <button
            onClick={() => setViewMode('thermal')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'thermal'
                ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Thermal Map
          </button>
          <button
            onClick={() => setViewMode('capacity')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'capacity'
                ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Space Capacity
          </button>
          <button
            onClick={() => setViewMode('power')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'power'
                ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Power Load
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left side: Interactive Rack Map Grid */}
        <div className="lg:col-span-2 space-y-6">
          {/* Row A */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-600 px-1">
              <span>ROW A (Hot Aisle Cooling)</span>
              <span className="text-[10px] text-emerald-600 font-bold">Intake Temp Target: 21°C</span>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3.5">
              {Object.values(racksData)
                .filter((r) => r.zone === 'Row A')
                .map((rack) => (
                  <button
                    key={rack.id}
                    onClick={() => setSelectedRack(rack.id)}
                    className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer aspect-square ${getRackColor(
                      rack
                    )}`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-800">{rack.id}</span>
                    <div className="my-2 flex flex-col justify-end flex-grow">
                      {viewMode === 'thermal' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">{rack.temp.toFixed(1)}</span>
                          <span className="text-[10px] font-bold ml-0.5">°C</span>
                        </div>
                      )}
                      {viewMode === 'capacity' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">
                            {Math.round((rack.used / rack.space) * 100)}
                          </span>
                          <span className="text-[10px] font-bold ml-0.5">%</span>
                        </div>
                      )}
                      {viewMode === 'power' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">{rack.power.toFixed(1)}</span>
                          <span className="text-[10px] font-bold ml-0.5">kW</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Status Dot */}
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                        {viewMode}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          rack.status === 'critical'
                            ? 'bg-rose-500 animate-ping'
                            : rack.status === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                  </button>
                ))}
            </div>
          </div>

          {/* Row B */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-600 px-1">
              <span>ROW B (Containment Cooling)</span>
              <span className="text-[10px] text-emerald-600 font-bold">In-Row Chiller Active</span>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3.5">
              {Object.values(racksData)
                .filter((r) => r.zone === 'Row B')
                .map((rack) => (
                  <button
                    key={rack.id}
                    onClick={() => setSelectedRack(rack.id)}
                    className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer aspect-square ${getRackColor(
                      rack
                    )}`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-800">{rack.id}</span>
                    <div className="my-2 flex flex-col justify-end flex-grow">
                      {viewMode === 'thermal' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">{rack.temp.toFixed(1)}</span>
                          <span className="text-[10px] font-bold ml-0.5">°C</span>
                        </div>
                      )}
                      {viewMode === 'capacity' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">
                            {Math.round((rack.used / rack.space) * 100)}
                          </span>
                          <span className="text-[10px] font-bold ml-0.5">%</span>
                        </div>
                      )}
                      {viewMode === 'power' && (
                        <div>
                          <span className="text-xl font-extrabold tracking-tight">{rack.power.toFixed(1)}</span>
                          <span className="text-[10px] font-bold ml-0.5">kW</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                        {viewMode}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          rack.status === 'critical'
                            ? 'bg-rose-500 animate-ping'
                            : rack.status === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                  </button>
                ))}
            </div>
          </div>

          {/* Grid Legend */}
          <div className="flex items-center space-x-6 text-[10px] bg-slate-50 p-3 rounded-xl border border-slate-200/60">
            <span className="font-bold text-slate-500">Legend:</span>
            {viewMode === 'thermal' && (
              <>
                <span className="flex items-center text-emerald-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-emerald-50 border border-emerald-300 mr-1.5" />
                  Cool (&lt;24°C)
                </span>
                <span className="flex items-center text-amber-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-amber-50 border border-amber-300 mr-1.5" />
                  Warm (24°C - 27°C)
                </span>
                <span className="flex items-center text-rose-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-red-50 border border-red-300 mr-1.5" />
                  Hot (&gt;27°C)
                </span>
              </>
            )}
            {viewMode === 'capacity' && (
              <>
                <span className="flex items-center text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-md bg-slate-50 border border-slate-200 mr-1.5" />
                  Standard (&lt;70%)
                </span>
                <span className="flex items-center text-sky-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-sky-50 border border-sky-300 mr-1.5" />
                  High Util. (70% - 90%)
                </span>
                <span className="flex items-center text-purple-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-purple-50 border border-purple-300 mr-1.5" />
                  Max Capacity (&gt;90%)
                </span>
              </>
            )}
            {viewMode === 'power' && (
              <>
                <span className="flex items-center text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-md bg-slate-50 border border-slate-200 mr-1.5" />
                  Low Load (&lt;4.5 kW)
                </span>
                <span className="flex items-center text-amber-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-amber-50 border border-amber-300 mr-1.5" />
                  Medium Load (4.5 - 6.5 kW)
                </span>
                <span className="flex items-center text-orange-700">
                  <span className="w-2.5 h-2.5 rounded-md bg-orange-50 border border-orange-300 mr-1.5" />
                  High Load (&gt;6.5 kW)
                </span>
              </>
            )}
          </div>
        </div>

        {/* Right side: Detailed Selected Rack Inventory Drawer */}
        <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200/65 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
              <div>
                <h4 className="text-sm font-bold text-slate-800">{currentRack.id} Elevation</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{currentRack.zone} • standard 42U Server Cabinet</p>
              </div>
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  currentRack.status === 'critical'
                    ? 'text-rose-700 bg-rose-50 border-rose-200/50 pulse-glow'
                    : currentRack.status === 'warning'
                    ? 'text-amber-700 bg-amber-50 border-amber-200'
                    : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                }`}
              >
                {currentRack.status.toUpperCase()}
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="bg-white p-2 rounded-xl border border-slate-100 text-center shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Space</span>
                <span className="text-xs font-bold text-slate-800">
                  {currentRack.used}/{currentRack.space} U
                </span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-100 text-center shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Thermal</span>
                <span className={`text-xs font-bold ${currentRack.temp >= 27 ? 'text-rose-600' : 'text-cyan-600'}`}>
                  {currentRack.temp.toFixed(1)}°C
                </span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-100 text-center shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Power Draw</span>
                <span className="text-xs font-bold text-amber-600">{currentRack.power.toFixed(1)} kW</span>
              </div>
            </div>

            {/* Cabinet Diagram Layout */}
            <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
              {currentInventory.map((item, index) => {
                let badgeColor = 'bg-white text-slate-400 border-slate-100 hover:bg-slate-50';
                if (item.type === 'compute') {
                  badgeColor = item.status === 'critical' 
                    ? 'bg-rose-50 text-rose-800 border-rose-200/60 pulse-glow' 
                    : 'bg-emerald-50/50 text-emerald-800 border-emerald-200/40';
                }
                if (item.type === 'network') badgeColor = 'bg-sky-50/50 text-sky-800 border-sky-200/40';
                if (item.type === 'storage') badgeColor = 'bg-amber-50/50 text-amber-800 border-amber-200/40';

                return (
                  <div
                    key={index}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${badgeColor}`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className="text-[9px] font-bold text-slate-500 font-mono w-7 bg-white px-1 py-0.5 rounded text-center border border-slate-200/60 shadow-xs">
                        U {item.u}
                      </span>
                      <div>
                        <span className="font-bold text-slate-800 block truncate max-w-[120px]">{item.name}</span>
                        {item.error && <span className="text-[9px] text-rose-600 font-semibold block">{item.error}</span>}
                      </div>
                    </div>
                    
                    <div className="text-right flex-shrink-0">
                      {item.type !== 'empty' ? (
                        <>
                          <span className="text-[9px] font-mono text-slate-500 block font-semibold">{item.power} kW</span>
                          <span className={`text-[8px] font-extrabold uppercase ${item.status === 'online' ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {item.status}
                          </span>
                        </>
                      ) : (
                        <span className="text-[9px] font-bold text-slate-350">Available</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
            <span>Rack Serial: IN-CAB-A04-X</span>
            <button className="text-emerald-600 font-bold hover:underline hover:text-emerald-700">Remote console &rarr;</button>
          </div>
        </div>

      </div>
    </div>
  );
}
