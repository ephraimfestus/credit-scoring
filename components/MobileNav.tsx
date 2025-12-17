import React from 'react';
import { LayoutDashboard, Users, BarChart3, PlusCircle } from 'lucide-react';

interface MobileNavProps {
  currentView: string;
  setView: (view: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard },
    { id: 'collection', icon: PlusCircle },
    { id: 'scoring', icon: Users },
    { id: 'impact', icon: BarChart3 },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 shadow-lg">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id)}
          className={`p-3 rounded-xl ${
            currentView === item.id 
              ? 'bg-green-100 text-green-700' 
              : 'text-gray-400'
          }`}
        >
          <item.icon size={24} />
        </button>
      ))}
    </div>
  );
};
