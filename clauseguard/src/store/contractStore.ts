import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Contract, ContractAnalysis, AIConfig, AIModel } from '@/types';

interface ContractState {
  contracts: Contract[];
  currentContract: Contract | null;
  aiConfig: AIConfig;
  isAnalyzing: boolean;
  analysisProgress: number;
  analysisStage: string;
  
  // Actions
  addContract: (contract: Contract) => void;
  updateContract: (id: string, updates: Partial<Contract>) => void;
  removeContract: (id: string) => void;
  setCurrentContract: (contract: Contract | null) => void;
  setAnalysis: (id: string, analysis: ContractAnalysis) => void;
  setAIConfig: (config: Partial<AIConfig>) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  setProgress: (progress: number, stage: string) => void;
  clearAll: () => void;
}

const defaultAIConfig: AIConfig = {
  provider: 'anthropic',
  model: 'claude-3-5-sonnet-20241022',
  apiKey: '',
};

export const useContractStore = create<ContractState>()(
  persist(
    (set, get) => ({
      contracts: [],
      currentContract: null,
      aiConfig: defaultAIConfig,
      isAnalyzing: false,
      analysisProgress: 0,
      analysisStage: '',

      addContract: (contract) =>
        set((state) => ({
          contracts: [...state.contracts, contract],
        })),

      updateContract: (id, updates) =>
        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
          currentContract:
            state.currentContract?.id === id
              ? { ...state.currentContract, ...updates }
              : state.currentContract,
        })),

      removeContract: (id) =>
        set((state) => ({
          contracts: state.contracts.filter((c) => c.id !== id),
          currentContract:
            state.currentContract?.id === id ? null : state.currentContract,
        })),

      setCurrentContract: (contract) =>
        set({ currentContract: contract }),

      setAnalysis: (id, analysis) =>
        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id ? { ...c, analysis, status: 'analyzed' as const } : c
          ),
          currentContract:
            state.currentContract?.id === id
              ? { ...state.currentContract, analysis, status: 'analyzed' as const }
              : state.currentContract,
        })),

      setAIConfig: (config) =>
        set((state) => ({
          aiConfig: { ...state.aiConfig, ...config },
        })),

      setAnalyzing: (isAnalyzing) =>
        set({ isAnalyzing }),

      setProgress: (progress, stage) =>
        set({ analysisProgress: progress, analysisStage: stage }),

      clearAll: () =>
        set({
          contracts: [],
          currentContract: null,
          isAnalyzing: false,
          analysisProgress: 0,
          analysisStage: '',
        }),
    }),
    {
      name: 'clauseguard-storage',
      partialize: (state) => ({
        contracts: state.contracts,
        aiConfig: { ...state.aiConfig, apiKey: '' }, // Don't persist API key
      }),
    }
  )
);

