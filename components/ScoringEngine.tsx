import React, { useState } from 'react';
import { SMEData, LoanStatus } from '../types';
import { analyzeSMERisk } from '../services/geminiService';
import { AlertCircle, CheckCircle2, XCircle, BrainCircuit, Loader2, ArrowRight } from 'lucide-react';

interface ScoringEngineProps {
  smes: SMEData[];
  updateSME: (id: string, updates: Partial<SMEData>) => void;
}

export const ScoringEngine: React.FC<ScoringEngineProps> = ({ smes, updateSME }) => {
  const [analyzingIds, setAnalyzingIds] = useState<Set<string>>(new Set());

  const handleRunAnalysis = async (sme: SMEData) => {
    setAnalyzingIds(prev => new Set(prev).add(sme.id));
    
    try {
      const result = await analyzeSMERisk(sme);
      
      updateSME(sme.id, {
        riskScore: result.score,
        riskLevel: result.riskLevel,
        aiReasoning: result.reasoning,
        loanStatus: result.recommendation === 'Approve' ? LoanStatus.APPROVED : 
                   result.recommendation === 'Reject' ? LoanStatus.REJECTED : LoanStatus.PENDING
      });
    } catch (err) {
      console.error("Analysis failed", err);
    } finally {
      setAnalyzingIds(prev => {
        const next = new Set(prev);
        next.delete(sme.id);
        return next;
      });
    }
  };

  const getScoreColor = (score?: number) => {
    if (score === undefined) return 'bg-gray-100 text-gray-400';
    if (score >= 75) return 'bg-green-100 text-green-700 border-green-200';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };

  return (
    <div className="p-4 md:p-8 space-y-6 pb-24">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Scoring Engine</h1>
            <p className="text-gray-500">Logistic Regression Simulation via Gemini 2.5</p>
        </div>
      </div>

      <div className="grid gap-4">
        {smes.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-400">No data collected yet. Use the Agent App to add SMEs.</p>
            </div>
        ) : (
            smes.map((sme) => (
            <div key={sme.id} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg text-gray-900">{sme.name}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                            sme.businessType === 'Farmer' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                            {sme.businessType}
                        </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                        <div>
                            <span className="block text-xs text-gray-400">Inventory</span>
                            ${sme.inventoryValue.toLocaleString()}
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400">Yield (Last)</span>
                            {sme.cropYieldLastSeason} kg
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400">Group Savings</span>
                            ${sme.groupSavingsBalance}
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400">Loan Request</span>
                            ${sme.requestedAmount}
                        </div>
                    </div>

                    {sme.aiReasoning && (
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm text-slate-700 flex gap-2 items-start">
                            <BrainCircuit className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                            <p>{sme.aiReasoning}</p>
                        </div>
                    )}
                </div>

                <div className="flex flex-col items-center justify-center min-w-[200px] border-t md:border-t-0 md:border-l md:pl-6 pt-4 md:pt-0">
                    {sme.riskScore !== undefined ? (
                        <div className="text-center w-full">
                            <div className={`text-3xl font-bold mb-1 ${
                                sme.riskScore >= 75 ? 'text-green-600' : sme.riskScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                                {sme.riskScore}
                                <span className="text-sm text-gray-400 font-normal">/100</span>
                            </div>
                            <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${getScoreColor(sme.riskScore)}`}>
                                {sme.riskLevel} Risk
                            </div>
                            
                            {sme.loanStatus === LoanStatus.APPROVED && (
                                <button className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-green-700">
                                    Disburse Funds <ArrowRight size={16} />
                                </button>
                            )}
                             {sme.loanStatus === LoanStatus.REJECTED && (
                                <div className="w-full py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                                    <XCircle size={16} /> Auto-Rejected
                                </div>
                            )}
                        </div>
                    ) : (
                        <button 
                            onClick={() => handleRunAnalysis(sme)}
                            disabled={analyzingIds.has(sme.id)}
                            className="w-full h-full min-h-[120px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {analyzingIds.has(sme.id) ? (
                                <>
                                    <Loader2 className="animate-spin mb-2" />
                                    <span className="text-sm font-semibold">Running Model...</span>
                                </>
                            ) : (
                                <>
                                    <BrainCircuit className="mb-2" />
                                    <span className="font-bold">Score Profile</span>
                                    <span className="text-xs opacity-70">Analyze Alternative Data</span>
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
};
