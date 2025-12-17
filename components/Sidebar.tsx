import React from 'react';
import { LayoutDashboard, Users, BarChart3, PlusCircle, Sprout } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'collection', label: 'Agent Collection', icon: PlusCircle },
    { id: 'scoring', label: 'AI Scoring Engine', icon: Users },
    { id: 'impact', label: 'Impact & Reports', icon: BarChart3 },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen hidden md:flex fixed left-0 top-0 border-r border-slate-800">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-green-500 p-2 rounded-lg">
            <Sprout size={24} className="text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight">Kijiji Credit</span>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === item.id 
                ? 'bg-green-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="text-xs text-slate-500 mb-2">PILOT STATUS</div>
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-slate-300">System Online</span>
        </div>
      </div>
    </div>
  );
};
