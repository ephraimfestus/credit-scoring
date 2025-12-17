import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from 'recharts';
import { SMEData, LoanStatus } from '../types';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

interface ImpactDashboardProps {
  smes: SMEData[];
}

export const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ smes }) => {
  // Calculated Metrics
  const totalDisbursed = smes
    .filter(s => s.loanStatus === LoanStatus.APPROVED || s.loanStatus === LoanStatus.REPAID)
    .reduce((acc, curr) => acc + curr.requestedAmount, 0);

  const activeLoans = smes.filter(s => s.loanStatus === LoanStatus.APPROVED).length;
  const avgScore = smes.filter(s => s.riskScore).reduce((acc, curr) => acc + (curr.riskScore || 0), 0) / (smes.filter(s => s.riskScore).length || 1);
  
  // Mock Data for charts (combining real aggregate with historical simulation)
  const repaymentData = [
    { month: 'Jan', rate: 88 },
    { month: 'Feb', rate: 91 },
    { month: 'Mar', rate: 89 },
    { month: 'Apr', rate: 94 },
    { month: 'May', rate: 92 },
    { month: 'Jun', rate: 96 },
  ];

  const yieldData = [
    { group: 'Control', yield: 800 },
    { group: 'Kijiji Pilot', yield: 1150 },
  ];

  const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
      <p className="text-xs text-green-600 font-medium flex items-center gap-1">
        <TrendingUp size={12} /> {sub}
      </p>
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">Investor Dashboard</h1>
            <p className="text-gray-500">Live Impact Metrics • Series A Readiness</p>
        </div>
        <div className="hidden md:block bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium border border-blue-100">
            Export Report (PDF)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Disbursed" value={`$${totalDisbursed.toLocaleString()}`} sub="+12% this week" icon={DollarSign} color="bg-blue-500" />
        <StatCard title="Active Loans" value={activeLoans} sub="50 Pilot Users Target" icon={Activity} color="bg-purple-500" />
        <StatCard title="Avg. Repayment" value="96.4%" sub="Above 90% Target" icon={TrendingUp} color="bg-green-500" />
        <StatCard title="Avg. Risk Score" value={Math.round(avgScore) || '-'} sub="Portfolio Health: Good" icon={Users} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Repayment Rate Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Repayment Rate Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={repaymentData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[80, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="rate" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yield Improvement Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Impact: Yield Improvement (kg/acre)</h3>
          <p className="text-sm text-gray-500 mb-6">Comparison of Kijiji-financed farmers vs. regional average.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldData} barSize={60}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="group" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 14, fontWeight: 500}} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="yield" radius={[8, 8, 0, 0]}>
                  {yieldData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 1 ? '#16a34a' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Activity Table (Mock) */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Recent Transactions</h3>
            <span className="text-xs text-blue-600 font-medium cursor-pointer">View All</span>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
                <tr>
                    <th className="px-6 py-3 font-medium">SME / Farmer</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Date</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                <tr>
                    <td className="px-6 py-3 text-gray-900 font-medium">Mama Safi Retail</td>
                    <td className="px-6 py-3 text-green-600">Repayment Received</td>
                    <td className="px-6 py-3">$45.00</td>
                    <td className="px-6 py-3 text-gray-400">Today, 10:23 AM</td>
                </tr>
                <tr>
                    <td className="px-6 py-3 text-gray-900 font-medium">John K. (Maize)</td>
                    <td className="px-6 py-3 text-blue-600">Input Disbursed</td>
                    <td className="px-6 py-3">$150.00</td>
                    <td className="px-6 py-3 text-gray-400">Yesterday</td>
                </tr>
                <tr>
                    <td className="px-6 py-3 text-gray-900 font-medium">Arusha Coop Grp</td>
                    <td className="px-6 py-3 text-green-600">Bulk Repayment</td>
                    <td className="px-6 py-3">$420.00</td>
                    <td className="px-6 py-3 text-gray-400">Yesterday</td>
                </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
};
