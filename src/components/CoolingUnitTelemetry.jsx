import React, { useState, useEffect } from 'react';
import { 
  Power, 
  Wind, 
  Droplet, 
  Activity, 
  Database, 
  Search, 
  Sliders, 
  Check, 
  AlertCircle 
} from 'lucide-react';

export default function CoolingUnitTelemetry() {
  const [unitOn, setUnitOn] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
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

  // Simulated live telemetry loop
  useEffect(() => {
    const timer = setInterval(() => {
      if (unitOn) {
        // Fluctuating values when ON
        setTelemetry(prev => ({
          ...prev,
          airInTemp: 77.0 + Math.random() * 1.5,
          airOutTemp: 61.5 + Math.random() * 1.2,
          rackInTemp: 71.8 + Math.random() * 1.0,
          ewt: 45.0 + Math.random() * 0.8,
          lwt: 53.5 + Math.random() * 1.0,
          fanSpeedCmd: 80,
          valveOpen: 64 + Math.random() * 2,
          capacity: 41.5 + Math.random() * 2.0,
          fans: prev.fans.map(() => 80.0 + Math.random() * 3.5),
          waterFlow: 24.0 + Math.random() * 1.0,
          waterPressure: 44.5 + Math.random() * 1.2,
          valveCmd: 65.0,
          dpValue: 1.20 + Math.random() * 0.1,
          powerA: 'Normal',
          powerB: 'Normal'
        }));
      } else {
        // Drift to ambient room state when OFF
        setTelemetry(prev => ({
          ...prev,
          airInTemp: prev.airInTemp < 74.0 ? prev.airInTemp + 0.1 : prev.airInTemp - 0.1,
          airOutTemp: prev.airOutTemp < 74.0 ? prev.airOutTemp + 0.3 : prev.airOutTemp - 0.1,
          rackInTemp: prev.rackInTemp < 74.0 ? prev.rackInTemp + 0.1 : prev.rackInTemp - 0.1,
          ewt: prev.ewt < 74.0 ? prev.ewt + 0.4 : prev.ewt - 0.1,
          lwt: prev.lwt < 74.0 ? prev.lwt + 0.3 : prev.lwt - 0.1,
          fanSpeedCmd: 0,
          valveOpen: 0,
          capacity: 0,
          fans: prev.fans.map(f => f > 0.5 ? f - 5.0 : 0),
          waterFlow: 0,
          waterPressure: 0,
          valveCmd: 0,
          dpValue: 0,
          powerA: 'OFF: Failure',
          powerB: 'OFF: Failure'
        }));
      }
    }, 1500);

    return () => clearInterval(timer);
  }, [unitOn]);

  // Full Register sheet data straight from inova.xlsx
  const snmpRegisters = [
    { code: 'EEPROM_UnitOnOff', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.12', variable: 'EEPROM_UnitOnOff', description: 'Unit On/Off', values: 'ON/OFF', factory: 'OFF', units: '-', access: 'Read/Write', current: unitOn ? 'ON' : 'OFF' },
    { code: 'SV_AirInTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.156', variable: 'SV_AirInTemp', description: 'Air In Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.airInTemp.toFixed(1) },
    { code: 'SV_AirOutTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.226', variable: 'SV_AirOutTemp', description: 'Air Out Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.airOutTemp.toFixed(1) },
    { code: 'SV_RoomTemp', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.227', variable: 'SV_RoomTemp', description: 'Rack In Temp', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.rackInTemp.toFixed(1) },
    { code: 'SV_EnterWaterTemperature', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.137', variable: 'SV_EnterWaterTemperature', description: 'EWT (Enter Water Temperature)', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.ewt.toFixed(1) },
    { code: 'SV_LeavingWaterTemperature', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.139', variable: 'SV_LeavingWaterTemperature', description: 'LWT (Leaving Water Temperature)', values: 'Actual', factory: 'Actual', units: '°F', access: 'Read Only', current: telemetry.lwt.toFixed(1) },
    { code: 'SV_FanSpeedCommand', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.172', variable: 'SV_FanSpeedCommand', description: 'Fan Speed Command', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fanSpeedCmd },
    { code: 'SV_ValveOpen', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.106', variable: 'SV_ValveOpen', description: 'Valve Open', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.valveOpen.toFixed(1) },
    { code: 'SV_Capacity', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.159', variable: 'SV_Capacity', description: 'Cooling Capacity', values: 'Actual', factory: 'Actual', units: 'kW', access: 'Read Only', current: telemetry.capacity.toFixed(1) },
    { code: 'SV_F1Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.100', variable: 'SV_F1Speed', description: 'Fan 1 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[0].toFixed(1) },
    { code: 'SV_F2Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.101', variable: 'SV_F2Speed', description: 'Fan 2 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[1].toFixed(1) },
    { code: 'SV_F3Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.102', variable: 'SV_F3Speed', description: 'Fan 3 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[2].toFixed(1) },
    { code: 'SV_F4Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.103', variable: 'SV_F4Speed', description: 'Fan 4 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[3].toFixed(1) },
    { code: 'SV_F5Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.104', variable: 'SV_F5Speed', description: 'Fan 5 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[4].toFixed(1) },
    { code: 'SV_F6Speed', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.105', variable: 'SV_F6Speed', description: 'Fan 6 Speed', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.fans[5].toFixed(1) },
    { code: 'SV_WaterFlow', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.138', variable: 'SV_WaterFlow', description: 'Water Flow', values: 'Actual', factory: 'Actual', units: 'Gpm', access: 'Read Only', current: telemetry.waterFlow.toFixed(1) },
    { code: 'SV_WaterPressure', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.140', variable: 'SV_WaterPressure', description: 'Water Pressure', values: 'Actual', factory: 'Actual', units: 'Psi', access: 'Read Only', current: telemetry.waterPressure.toFixed(1) },
    { code: 'SV_ValveCommand', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.155', variable: 'SV_ValveCommand', description: 'Valve command', values: 'Actual', factory: 'Actual', units: '%', access: 'Read Only', current: telemetry.valveCmd },
    { code: 'SV_dPValue', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.229', variable: 'SV_dPValue', description: 'dP Value (Diff Pressure)', values: 'Actual', factory: 'Actual', units: 'Wc', access: 'Read Only', current: telemetry.dpValue.toFixed(2) },
    { code: 'SV_PowerA', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.157', variable: 'SV_PowerA', description: 'Power Input A Feed', values: 'Normal/Failure', factory: 'ON : Normal', units: '-', access: 'Read Only', current: telemetry.powerA },
    { code: 'SV_PowerB', type: 'Integer32', oid: '1.3.6.1.4.1.63131.1.255.158', variable: 'SV_PowerB', description: 'Power Input B Feed', values: 'Normal/Failure', factory: 'ON : Normal', units: '-', access: 'Read Only', current: telemetry.powerB }
  ];

  // Filtering register search
  const filteredRegisters = snmpRegisters.filter(reg => 
    reg.variable.toLowerCase().includes(searchQuery.toLowerCase()) || 
    reg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    reg.oid.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      
      {/* 1. Header Control Block */}
      <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          {/* Circular ON/OFF Button */}
          <button 
            onClick={() => setUnitOn(!unitOn)}
            className={`h-14 w-14 rounded-full flex items-center justify-center border transition-all duration-300 shadow-md ${
              unitOn 
                ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-400/20 pulse-glow' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border-slate-350'
            }`}
          >
            <Power className="h-6 w-6" />
          </button>
          
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              Inova In-Row cooling Unit (CDU-A1)
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${
                unitOn ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
              }`}>
                {unitOn ? 'ACTIVE & ONLINE' : 'SHUTDOWN / SYSTEM OFF'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-semibold">
              SNMP Registry active • Target Address: <code className="bg-slate-100 px-1 py-0.5 rounded border text-[11px] font-bold text-slate-700">10.140.22.41</code>
            </p>
          </div>
        </div>

        {/* Diagnostic Quick Status Cards */}
        <div className="flex items-center space-x-6 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200/60">
          <div className="text-center border-r border-slate-200 pr-5">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Power Inputs</span>
            <span className={`text-xs font-bold ${unitOn ? 'text-emerald-600' : 'text-slate-400'}`}>
              {unitOn ? 'Dual Feeds OK' : 'No load'}
            </span>
          </div>
          <div className="text-center border-r border-slate-200 pr-5">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Chiller Valve</span>
            <span className="text-xs font-extrabold text-slate-800">{telemetry.valveOpen.toFixed(0)}% Open</span>
          </div>
          <div className="text-center">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Active Capacity</span>
            <span className="text-xs font-extrabold text-emerald-600">{telemetry.capacity.toFixed(1)} kW</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Graphical Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Graphic Card 1: Airflow Loops */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <Wind className="h-5 w-5 text-emerald-500" />
              <h4 className="text-sm font-bold text-slate-800">Thermal Loop Telemetry</h4>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Air Intake to Chiller Fan Core exhaust cycle profiles.
            </p>
          </div>

          {/* Graphical air loop representation */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/50 space-y-4">
            <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100 shadow-xs">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Air In Temperature (SV_AirInTemp)</span>
                <span className="text-xs font-semibold text-slate-500 font-mono text-[10px]">OID: 1.3.6.1.4.1.63131.1.255.156</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-slate-800">{telemetry.airInTemp.toFixed(1)}</span>
                <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100 shadow-xs">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Air Out Temperature (SV_AirOutTemp)</span>
                <span className="text-xs font-semibold text-slate-500 font-mono text-[10px]">OID: 1.3.6.1.4.1.63131.1.255.226</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-sky-600">{telemetry.airOutTemp.toFixed(1)}</span>
                <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100 shadow-xs">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Rack In Temperature (SV_RoomTemp)</span>
                <span className="text-xs font-semibold text-slate-500 font-mono text-[10px]">OID: 1.3.6.1.4.1.63131.1.255.227</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-emerald-600">{telemetry.rackInTemp.toFixed(1)}</span>
                <span className="text-xs font-bold text-slate-500 ml-0.5">°F</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-semibold mt-4 text-center">
            Heat Exchanger Core Temperature drop: <strong className="text-emerald-600">{(telemetry.airInTemp - telemetry.airOutTemp).toFixed(1)}°F</strong>
          </div>
        </div>

        {/* Graphic Card 2: Hydraulic Loops (Enter/Leaving Water & Valves) */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <Droplet className="h-5 w-5 text-sky-500" />
              <h4 className="text-sm font-bold text-slate-800">Hydraulic loop Telemetry</h4>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Entering/Leaving chilled water temperature loop metrics.
            </p>
          </div>

          {/* Hydraulic pipe diagram */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/50 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Enter Water (EWT)</span>
                <strong className="text-sky-600 text-md font-extrabold">{telemetry.ewt.toFixed(1)}°F</strong>
              </div>
              <div className="text-center font-bold text-slate-400 font-mono text-[9px] flex-grow px-2">
                <div className="h-0.5 bg-sky-200 w-full relative">
                  <div className={`h-1.5 w-1.5 rounded-full bg-sky-500 absolute -top-0.5 ${unitOn ? 'animate-ping' : ''}`} style={{ left: '50%' }} />
                </div>
                <span>Chilled Loop</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Leaving Water (LWT)</span>
                <strong className="text-emerald-700 text-md font-extrabold">{telemetry.lwt.toFixed(1)}°F</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Water Flow</span>
                <span className="text-xs font-mono font-bold text-slate-800">{telemetry.waterFlow.toFixed(1)} Gpm</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Pressure</span>
                <span className="text-xs font-mono font-bold text-slate-800">{telemetry.waterPressure.toFixed(1)} Psi</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">dP Value</span>
                <span className="text-xs font-mono font-bold text-slate-800">{telemetry.dpValue.toFixed(2)} Wc</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Valve cmd</span>
                <span className="text-xs font-mono font-bold text-slate-800">{telemetry.valveCmd.toFixed(0)}%</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-semibold mt-4 text-center">
            Heat Absorption Delta (ΔT): <strong className="text-sky-600">{(telemetry.lwt - telemetry.ewt).toFixed(1)}°F</strong>
          </div>
        </div>

        {/* Graphic Card 3: 6-Fan Array status */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <Sliders className="h-5 w-5 text-amber-500" />
              <h4 className="text-sm font-bold text-slate-800">Fan Speeds telemetry</h4>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Individual cooling fan speed statuses (SV_F1Speed - SV_F6Speed).
            </p>
          </div>

          {/* 6 Fans Grid */}
          <div className="grid grid-cols-3 gap-3">
            {telemetry.fans.map((fan, index) => (
              <div key={index} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50 flex flex-col items-center justify-between text-center relative overflow-hidden group">
                <span className="text-[8px] font-bold text-slate-400 uppercase">Fan {index+1}</span>
                <div className="my-2 relative flex items-center justify-center">
                  <Wind className={`h-8 w-8 text-emerald-500 transition-transform ${
                    unitOn ? 'animate-spin' : ''
                  }`} style={{ animationDuration: fan > 0 ? `${100 - fan}ms` : '0s' }} />
                  <span className="absolute text-[8px] font-extrabold text-slate-700">{fan.toFixed(0)}%</span>
                </div>
                <span className="text-[8px] font-mono text-slate-400">OID: .10{index}</span>
              </div>
            ))}
          </div>

          <div className="text-[10px] text-slate-400 font-semibold mt-4 text-center">
            Overall Fan Speed Command: <strong className="text-emerald-600">{telemetry.fanSpeedCmd}%</strong>
          </div>
        </div>

      </div>

      {/* 3. Searchable SNMP register table */}
      <div className="glass-card p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-200 gap-4 mb-6">
          <div>
            <h4 className="text-md font-bold text-slate-800">Excel Registry map (SNMP/Modbus OIDs)</h4>
            <p className="text-xs text-slate-500">
              List of registers mapped from `inova.xlsx` sheet `Sheet1` containing active telemetry indices.
            </p>
          </div>
          
          {/* Register Search Bar */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search variable or OID..."
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors shadow-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Registers Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                <th className="pb-3 pr-2">Variable Code</th>
                <th className="pb-3 pr-2">Description</th>
                <th className="pb-3 pr-2 font-mono">SNMP OID</th>
                <th className="pb-3 pr-2">Data Type</th>
                <th className="pb-3 pr-2 text-center">Factory value</th>
                <th className="pb-3 pr-2 text-center">Unit</th>
                <th className="pb-3 pr-2 text-center">Access</th>
                <th className="pb-3 text-right">Current Value</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegisters.map((reg, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors text-slate-700 font-semibold">
                  <td className="py-2.5 text-slate-900">{reg.variable}</td>
                  <td className="py-2.5 text-slate-500">{reg.description}</td>
                  <td className="py-2.5 font-mono text-emerald-600 text-[10px]">{reg.oid}</td>
                  <td className="py-2.5 text-slate-400 text-[10px]">{reg.type}</td>
                  <td className="py-2.5 text-center text-slate-500">{reg.factory}</td>
                  <td className="py-2.5 text-center font-bold text-slate-700">{reg.units}</td>
                  <td className="py-2.5 text-center text-slate-500 text-[10px]">{reg.access}</td>
                  <td className="py-2.5 text-right text-slate-900 font-mono font-bold">
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] ${
                      reg.variable === 'EEPROM_UnitOnOff'
                        ? reg.current === 'ON' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                        : reg.variable.includes('Temp')
                        ? 'bg-sky-50 text-sky-700'
                        : reg.variable.includes('Speed')
                        ? 'bg-emerald-50/50 text-emerald-700'
                        : 'bg-slate-50 text-slate-700'
                    }`}>
                      {reg.current} {reg.units !== '-' ? reg.units : ''}
                    </span>
                  </td>
                </tr>
              ))}
              
              {filteredRegisters.length === 0 && (
                <tr>
                  <td colSpan="8" className="py-6 text-center text-slate-400 font-semibold">
                    <AlertCircle className="h-5 w-5 text-slate-300 mx-auto mb-2" />
                    No registers match your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 pt-4 mt-4 font-semibold">
          <span>Total catalog mapping: 21 active SNMP registers</span>
          <span>Source file: <code className="bg-slate-100 text-slate-600 px-1 py-0.5 rounded">inova.xlsx</code></span>
        </div>
      </div>

    </div>
  );
}
