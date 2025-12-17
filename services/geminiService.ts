import { GoogleGenAI, Type } from "@google/genai";
import { SMEData, RiskAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSMERisk = async (sme: SMEData): Promise<RiskAnalysisResult> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are an expert AI credit risk model tailored for East African SME financing. 
    Analyze the following alternative data points for a loan applicant. 
    
    Data:
    - Business Type: ${sme.businessType}
    - Years Operation: ${sme.yearsInBusiness}
    - Monthly Revenue: $${sme.monthlyRevenue}
    - Inventory Value: $${sme.inventoryValue}
    - Utility Payment History: ${sme.utilityPaymentHistory}
    - Group Savings: $${sme.groupSavingsBalance}
    - Supplier Receipts Available: ${sme.hasSupplierReceipts}
    - Satellite Veg Index: ${sme.satelliteVegetationIndex || 'N/A'}
    - Crop Yield (Last Season): ${sme.cropYieldLastSeason || 0} kg

    Your goal is to predict repayment risk based on stability, cash flow proxies (inventory/yield), and social collateral (group savings).
    Return a risk score (0-100, where 100 is safest), a risk level, a loan recommendation, and a concise reasoning.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER, description: "Credit score from 0 to 100" },
            riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            recommendation: { type: Type.STRING, enum: ["Approve", "Reject", "Manual Review"] },
            reasoning: { type: Type.STRING, description: "Explanation of the risk assessment" },
          },
          required: ["score", "riskLevel", "recommendation", "reasoning"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as RiskAnalysisResult;
    }
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Error calling Gemini:", error);
    // Fallback for demo purposes if API fails
    return {
      score: 50,
      riskLevel: "Medium",
      recommendation: "Manual Review",
      reasoning: "AI Service currently unavailable. Defaulting to manual review."
    };
  }
};
