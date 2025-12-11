// ClauseGuard AI Service - Multi-Provider Support (Cline Compatible)
// Supports: Claude, GPT-4, Gemini, Qwen

import { AIConfig, AIProvider, ContractAnalysis, RiskyClause } from '@/types';
import { SYSTEM_PROMPT, ANALYSIS_PROMPT } from './prompts';

interface AnalysisResult {
  summary: string;
  overallRiskScore: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  contractType: string;
  parties: string[];
  expirationDate: string | null;
  renewalDate: string | null;
  clauses: RiskyClause[];
}

// Anthropic Claude API
async function analyzeWithClaude(
  contractText: string,
  apiKey: string,
  model: string
): Promise<AnalysisResult> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 8192,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: ANALYSIS_PROMPT(contractText),
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Claude API error');
  }

  const data = await response.json();
  const content = data.content[0].text;
  
  // Extract JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to parse Claude response');
  }
  
  return JSON.parse(jsonMatch[0]);
}

// OpenAI GPT-4 API
async function analyzeWithOpenAI(
  contractText: string,
  apiKey: string,
  model: string
): Promise<AnalysisResult> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: ANALYSIS_PROMPT(contractText) },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 8192,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'OpenAI API error');
  }

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
}

// Google Gemini API
async function analyzeWithGemini(
  contractText: string,
  apiKey: string,
  model: string
): Promise<AnalysisResult> {
  const modelName = model.includes('flash') ? 'gemini-2.0-flash' : 'gemini-1.5-pro';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: SYSTEM_PROMPT + '\n\n' + ANALYSIS_PROMPT(contractText) },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        maxOutputTokens: 8192,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Gemini API error');
  }

  const data = await response.json();
  const content = data.candidates[0].content.parts[0].text;
  
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to parse Gemini response');
  }
  
  return JSON.parse(jsonMatch[0]);
}

// Main analysis function - routes to appropriate provider
export async function analyzeContract(
  contractText: string,
  config: AIConfig
): Promise<AnalysisResult> {
  const { provider, model, apiKey } = config;

  if (!apiKey) {
    throw new Error('API key is required');
  }

  if (!contractText || contractText.trim().length < 100) {
    throw new Error('Contract text is too short to analyze');
  }

  switch (provider) {
    case 'anthropic':
      return analyzeWithClaude(contractText, apiKey, model);
    case 'openai':
      return analyzeWithOpenAI(contractText, apiKey, model);
    case 'google':
      return analyzeWithGemini(contractText, apiKey, model);
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}

// Get provider from model name
export function getProviderFromModel(model: string): AIProvider {
  if (model.startsWith('claude')) return 'anthropic';
  if (model.startsWith('gpt')) return 'openai';
  if (model.startsWith('gemini')) return 'google';
  if (model.startsWith('qwen')) return 'qwen';
  return 'anthropic'; // default
}

// Model display names
export const MODEL_DISPLAY_NAMES: Record<string, string> = {
  'claude-3-5-sonnet-20241022': 'Claude 3.5 Sonnet',
  'claude-3-opus-20240229': 'Claude 3 Opus',
  'gpt-4-turbo': 'GPT-4 Turbo',
  'gpt-4o': 'GPT-4o',
  'gemini-1.5-pro': 'Gemini 1.5 Pro',
  'gemini-2.0-flash': 'Gemini 2.0 Flash',
};

// Available models by provider
export const MODELS_BY_PROVIDER: Record<AIProvider, string[]> = {
  anthropic: ['claude-3-5-sonnet-20241022', 'claude-3-opus-20240229'],
  openai: ['gpt-4o', 'gpt-4-turbo'],
  google: ['gemini-2.0-flash', 'gemini-1.5-pro'],
  qwen: ['qwen-coder'],
};

