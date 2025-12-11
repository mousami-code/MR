// ClauseGuard Types - Multi-Model AI Contract Analysis

export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';

export type ClauseCategory = 
  | 'auto-renewal'
  | 'termination'
  | 'liability'
  | 'indemnification'
  | 'intellectual-property'
  | 'confidentiality'
  | 'payment-terms'
  | 'penalty'
  | 'non-compete'
  | 'jurisdiction'
  | 'force-majeure'
  | 'data-privacy'
  | 'warranty'
  | 'limitation-of-liability'
  | 'assignment'
  | 'other';

export interface RiskyClause {
  id: string;
  text: string;
  category: ClauseCategory;
  riskLevel: RiskLevel;
  explanation: string;
  businessImpact: string;
  counterProposal: string;
  pageNumber?: number;
  lineStart?: number;
  lineEnd?: number;
}

export interface ContractAnalysis {
  id: string;
  fileName: string;
  uploadedAt: Date;
  analyzedAt: Date;
  overallRiskScore: number; // 0-100
  riskLevel: RiskLevel;
  summary: string;
  clauses: RiskyClause[];
  renewalDate?: Date;
  expirationDate?: Date;
  parties: string[];
  contractType: string;
  totalPages: number;
  modelUsed: AIModel;
}

export interface Contract {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: 'pdf' | 'docx' | 'doc';
  uploadedAt: Date;
  content: string;
  analysis?: ContractAnalysis;
  status: 'uploading' | 'processing' | 'analyzed' | 'error';
  error?: string;
}

// AI Model Configuration - Cline Compatible
export type AIModel = 
  | 'claude-3-5-sonnet-20241022'
  | 'claude-3-opus-20240229'
  | 'gpt-4-turbo'
  | 'gpt-4o'
  | 'gemini-1.5-pro'
  | 'gemini-2.0-flash'
  | 'qwen-coder';

export type AIProvider = 'anthropic' | 'openai' | 'google' | 'qwen';

export interface AIConfig {
  provider: AIProvider;
  model: AIModel;
  apiKey: string;
}

export interface AnalysisProgress {
  stage: 'extracting' | 'analyzing' | 'generating' | 'complete';
  progress: number; // 0-100
  message: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalContracts: number;
  highRiskContracts: number;
  upcomingRenewals: number;
  clausesReviewed: number;
  averageRiskScore: number;
}

// Renewal Alert
export interface RenewalAlert {
  contractId: string;
  contractName: string;
  renewalDate: Date;
  daysUntilRenewal: number;
  autoRenewal: boolean;
  riskLevel: RiskLevel;
}

