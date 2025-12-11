'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Cpu,
  Sparkles,
  Zap,
  Key,
  Eye,
  EyeOff
} from 'lucide-react';
import { useContractStore } from '@/store/contractStore';
import { AIProvider, AIModel } from '@/types';
import { MODEL_DISPLAY_NAMES, MODELS_BY_PROVIDER, getProviderFromModel } from '@/lib/ai-service';

const PROVIDER_INFO: Record<AIProvider, { name: string; icon: React.ReactNode; color: string }> = {
  anthropic: { 
    name: 'Anthropic', 
    icon: <Sparkles className="w-4 h-4" />, 
    color: '#d97757'
  },
  openai: { 
    name: 'OpenAI', 
    icon: <Cpu className="w-4 h-4" />, 
    color: '#10a37f'
  },
  google: { 
    name: 'Google', 
    icon: <Zap className="w-4 h-4" />, 
    color: '#4285f4'
  },
  qwen: { 
    name: 'Qwen', 
    icon: <Cpu className="w-4 h-4" />, 
    color: '#6366f1'
  },
};

export default function ModelSelector() {
  const { aiConfig, setAIConfig } = useContractStore();
  const [isOpen, setIsOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  const currentProvider = PROVIDER_INFO[aiConfig.provider];

  const handleModelSelect = (model: AIModel) => {
    const provider = getProviderFromModel(model);
    setAIConfig({ model, provider });
    setIsOpen(false);
  };

  return (
    <div className="w-full max-w-md">
      {/* Model Dropdown */}
      <div className="relative mb-4">
        <label className="block text-sm text-gray-400 mb-2">AI Model</label>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-[var(--slate)] border border-[var(--slate-border)] hover:border-[var(--gold)]/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${currentProvider.color}20` }}
            >
              <span style={{ color: currentProvider.color }}>
                {currentProvider.icon}
              </span>
            </div>
            <div className="text-left">
              <p className="font-medium text-white">
                {MODEL_DISPLAY_NAMES[aiConfig.model] || aiConfig.model}
              </p>
              <p className="text-xs text-gray-500">{currentProvider.name}</p>
            </div>
          </div>
          <ChevronDown 
            className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 p-2 rounded-xl bg-[var(--slate)] border border-[var(--slate-border)] shadow-2xl z-50"
            >
              {Object.entries(MODELS_BY_PROVIDER).map(([provider, models]) => {
                const info = PROVIDER_INFO[provider as AIProvider];
                if (provider === 'qwen') return null; // Skip Qwen for now
                
                return (
                  <div key={provider} className="mb-2 last:mb-0">
                    <p className="text-xs text-gray-500 px-3 py-1 flex items-center gap-2">
                      <span style={{ color: info.color }}>{info.icon}</span>
                      {info.name}
                    </p>
                    {models.map((model) => (
                      <button
                        key={model}
                        onClick={() => handleModelSelect(model as AIModel)}
                        className={`
                          w-full text-left px-3 py-2 rounded-lg text-sm transition-colors
                          ${aiConfig.model === model 
                            ? 'bg-[var(--gold)]/10 text-[var(--gold)]' 
                            : 'text-gray-300 hover:bg-[var(--slate-light)]'
                          }
                        `}
                      >
                        {MODEL_DISPLAY_NAMES[model] || model}
                      </button>
                    ))}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* API Key Input */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">
          <span className="flex items-center gap-2">
            <Key className="w-4 h-4" />
            {currentProvider.name} API Key
          </span>
        </label>
        <div className="relative">
          <input
            type={showApiKey ? 'text' : 'password'}
            value={aiConfig.apiKey}
            onChange={(e) => setAIConfig({ apiKey: e.target.value })}
            placeholder={`Enter your ${currentProvider.name} API key`}
            className="w-full p-4 pr-12 rounded-xl bg-[var(--slate)] border border-[var(--slate-border)] text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gold)] transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowApiKey(!showApiKey)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Your API key is stored locally and never sent to our servers.
        </p>
      </div>
    </div>
  );
}

