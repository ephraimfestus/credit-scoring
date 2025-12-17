export enum LoanStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
  REPAID = 'Repaid',
  DEFAULTED = 'Defaulted',
}

export interface SMEData {
  id: string;
  name: string;
  location: string;
  businessType: 'Farmer' | 'Retailer' | 'Service';
  yearsInBusiness: number;
  // Alternative Data Points
  monthlyRevenue: number;
  inventoryValue: number;
  utilityPaymentHistory: 'Consistent' | 'Irregular' | 'Missed';
  cropYieldLastSeason?: number; // In kg
  satelliteVegetationIndex?: 'High' | 'Medium' | 'Low'; // NDVI proxy
  hasSupplierReceipts: boolean;
  groupSavingsBalance: number;
  
  // System State
  riskScore?: number;
  riskLevel?: 'Low' | 'Medium' | 'High';
  aiReasoning?: string;
  loanStatus: LoanStatus;
  requestedAmount: number;
}

export interface RiskAnalysisResult {
  score: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendation: 'Approve' | 'Reject' | 'Manual Review';
  reasoning: string;
}
