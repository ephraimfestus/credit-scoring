import React, { useState } from 'react';
import { Camera, MapPin, Upload, CheckCircle } from 'lucide-react';
import { SMEData, LoanStatus } from '../types';

interface AgentCollectionProps {
  onAddSME: (sme: SMEData) => void;
}

export const AgentCollection: React.FC<AgentCollectionProps> = ({ onAddSME }) => {
  const [formData, setFormData] = useState<Partial<SMEData>>({
    businessType: 'Farmer',
    utilityPaymentHistory: 'Consistent',
    hasSupplierReceipts: false,
    satelliteVegetationIndex: 'Medium',
    riskScore: undefined
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSME: SMEData = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || 'Unknown',
      location: formData.location || 'Tanzania, Arusha',
      businessType: formData.businessType || 'Farmer',
      yearsInBusiness: Number(formData.yearsInBusiness) || 1,
      monthlyRevenue: Number(formData.monthlyRevenue) || 0,
      inventoryValue: Number(formData.inventoryValue) || 0,
      utilityPaymentHistory: formData.utilityPaymentHistory || 'Irregular',
      cropYieldLastSeason: Number(formData.cropYieldLastSeason) || 0,
      satelliteVegetationIndex: formData.satelliteVegetationIndex || 'Low',
      hasSupplierReceipts: Boolean(formData.hasSupplierReceipts),
      groupSavingsBalance: Number(formData.groupSavingsBalance) || 0,
      loanStatus: LoanStatus.PENDING,
      requestedAmount: Number(formData.requestedAmount) || 0,
    };
    
    onAddSME(newSME);
    setSubmitted(true);
    setTimeout(() => {
        setSubmitted(false);
        setFormData({ businessType: 'Farmer', utilityPaymentHistory: 'Consistent', satelliteVegetationIndex: 'Medium' });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  if (submitted) {
    return (
        <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="text-green-600" size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Data Uploaded!</h2>
            <p className="text-gray-500 mt-2">The SME profile has been securely sent to the cloud for AI analysis.</p>
        </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 pb-24">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-green-600 p-6 text-white">
          <h2 className="text-xl font-bold">New SME Profile</h2>
          <p className="opacity-90 text-sm">Agent: Arusha Sector Team • ID: #AG-882</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-semibold border-b pb-2">Business Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Owner Name</label>
                    <input name="name" onChange={handleChange} required type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" placeholder="e.g. John Doe" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                    <select name="businessType" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none">
                        <option value="Farmer">Farmer (Maize/Coffee)</option>
                        <option value="Retailer">Duka Retailer</option>
                        <option value="Service">Service Provider</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Years Operating</label>
                    <input name="yearsInBusiness" type="number" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="e.g. 5" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location (GPS)</label>
                    <div className="flex gap-2">
                        <input name="location" type="text" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="Arusha District" />
                        <button type="button" className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200">
                            <MapPin size={20} className="text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>
          </div>

          {/* Financials & Alt Data */}
          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-semibold border-b pb-2">Alternative Data Points</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Est. Monthly Revenue (TZS)</label>
                    <input name="monthlyRevenue" type="number" onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="0.00" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Input Loan Request (USD)</label>
                    <input name="requestedAmount" type="number" onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="e.g. 150" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Inventory Value (Est.)</label>
                    <input name="inventoryValue" type="number" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="0.00" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Season Yield (kg)</label>
                    <input name="cropYieldLastSeason" type="number" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="e.g. 1200" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Utility Payments (Power/Water)</label>
                    <select name="utilityPaymentHistory" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none">
                        <option value="Consistent">Consistent (High Trust)</option>
                        <option value="Irregular">Irregular</option>
                        <option value="Missed">Frequent Misses</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Group Savings (SACCO)</label>
                    <input name="groupSavingsBalance" type="number" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none" placeholder="Balance in TZS" />
                </div>
            </div>
          </div>

          {/* Evidence Upload */}
          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-semibold border-b pb-2">Digital Verification</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 cursor-pointer transition">
                    <Camera className="mb-2" />
                    <span className="text-xs text-center">Capture Inventory</span>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 cursor-pointer transition">
                    <Upload className="mb-2" />
                    <span className="text-xs text-center">Upload Logs/Receipts</span>
                </div>
             </div>
             
             <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <input name="hasSupplierReceipts" type="checkbox" onChange={handleChange} className="w-5 h-5 text-green-600 rounded focus:ring-green-500" />
                <label className="text-sm text-blue-900">I have verified physical supplier receipts.</label>
             </div>
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all active:scale-[0.98]">
            Submit to Scoring Engine
          </button>
        </form>
      </div>
    </div>
  );
};
