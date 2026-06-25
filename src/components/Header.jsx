import React, { useState } from 'react';
import { Bell, User, Sun, Moon } from 'lucide-react';
import logo from '../assets/inova-logo.png';

export default function Header({ isDark, setIsDark }) {
  const [activeDummyTab, setActiveDummyTab] = useState('home');

  const menuItems = [
    { id: 'home', name: 'Home' },
    { id: 'solutions', name: 'Solutions' },
    { id: 'products', name: 'Products' },
    { id: 'technology', name: 'Technology' },
    { id: 'contact', name: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-header border-b border-panel px-8 flex items-center justify-between transition-colors duration-200">
      {/* Left side: Logo and Navigation */}
      <div className="flex items-center space-x-12">
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-2.5 cursor-pointer py-4" onClick={() => setActiveDummyTab('home')}>
          <div className={`transition-all duration-200 ${
            isDark 
              ? '' 
              : 'bg-[#090d16] px-3 py-1.5 rounded-lg border border-slate-800 shadow-sm'
          }`}>
            <img
              src={logo}
              alt="Inova Logo"
              className="h-6 w-auto object-contain transition-all"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          </div>
        </div>

        {/* Navigation Menu (Text-only with active bottom indicator) */}
        <nav className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => {
            const isActive = activeDummyTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveDummyTab(item.id)}
                className={`relative py-5 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${isActive
                    ? 'text-emerald-500 font-bold'
                    : 'text-secondary hover:text-primary'
                  }`}
              >
                <span>{item.name}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right side: Status and Actions */}
      <div className="flex items-center space-x-6">
        {/* System Health Status Badge */}
        <div className="hidden md:flex items-center space-x-2 text-xs font-semibold text-secondary">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>All Systems Operational</span>
        </div>

        {/* Theme Toggle Button */}
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-1.5 rounded-lg border border-panel hover:bg-panel transition-colors text-secondary hover:text-primary cursor-pointer flex items-center justify-center"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
        </button>

        {/* Notification Bell */}
        <button className="relative p-1.5 rounded-lg border border-panel hover:bg-panel transition-colors text-secondary hover:text-primary cursor-pointer">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 flex h-1.5 w-1.5">
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
          </span>
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3 border-l border-panel pl-6 py-1">
          <div className="flex flex-col text-right">
            <span className="text-xs font-bold text-primary">Siva B.</span>
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">DCIM Admin</span>
          </div>
          <button className="h-7 w-7 rounded-full bg-panel flex items-center justify-center border border-panel text-secondary hover:text-primary cursor-pointer transition-colors">
            <User className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
