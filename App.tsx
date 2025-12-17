import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { AgentCollection } from './components/AgentCollection';
import { ScoringEngine } from './components/ScoringEngine';
import { ImpactDashboard } from './components/ImpactDashboard';
import { SMEData, LoanStatus } from './types';

// Mock Initial Data
const initialSMEs: SMEData[] = [
  {
    id: '1',
    name: 'Baraka Farms',
    location: 'Moshi',
    businessType: 'Farmer',
    yearsInBusiness: 4,
    monthlyRevenue: 250,
    inventoryValue: 1200,
    utilityPaymentHistory: 'Consistent',
    cropYieldLastSeason: 1500,
    satelliteVegetationIndex: 'High',
    hasSupplierReceipts: true,
    groupSavingsBalance: 300,
    loanStatus: LoanStatus.APPROVED,
    requestedAmount: 200,
    riskScore: 85,
    riskLevel: 'Low',
    aiReasoning: 'Strong repayment history coupled with high vegetation index suggests reliable cash flow.'
  },
  {
    id: '2',
    name: 'Kibo Supplies',
    location: 'Arusha',
    businessType: 'Retailer',
    yearsInBusiness: 1,
    monthlyRevenue: 100,
    inventoryValue: 300,
    utilityPaymentHistory: 'Missed',
    hasSupplierReceipts: false,
    groupSavingsBalance: 50,
    loanStatus: LoanStatus.PENDING,
    requestedAmount: 500,
    // No Score yet
  }
];

const App: React.FC = () => {
  const [currentView, setView] = useState('dashboard');
  const [smes, setSmes] = useState<SMEData[]>(initialSMEs);

  const addSME = (sme: SMEData) => {
    setSmes(prev => [sme, ...prev]);
    // Auto switch to scoring view to show the user where their data went
    setView('scoring');
  };

  const updateSME = (id: string, updates: Partial<SMEData>) => {
    setSmes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  // View Routing
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <ImpactDashboard smes={smes} />;
      case 'impact':
        return <ImpactDashboard smes={smes} />;
      case 'collection':
        return <AgentCollection onAddSME={addSME} />;
      case 'scoring':
        return <ScoringEngine smes={smes} updateSME={updateSME} />;
      default:
        return <ImpactDashboard smes={smes} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 md:ml-64 relative">
        {/* Header for Mobile only */}
        <div className="md:hidden bg-slate-900 text-white p-4 sticky top-0 z-40 flex items-center justify-between shadow-md">
            <span className="font-bold text-lg">Kijiji Credit</span>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        </div>

        {renderView()}
      </main>

      <MobileNav currentView={currentView} setView={setView} />
    </div>
  );
};

export default App;
