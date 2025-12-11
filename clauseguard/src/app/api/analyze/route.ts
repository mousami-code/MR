import { NextRequest, NextResponse } from 'next/server';
import { analyzeContract } from '@/lib/ai-service';
import { AIConfig, AIModel, AIProvider } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { contractText, provider, model, apiKey } = body;

    if (!contractText) {
      return NextResponse.json(
        { error: 'Contract text is required' },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is required' },
        { status: 400 }
      );
    }

    const config: AIConfig = {
      provider: provider as AIProvider,
      model: model as AIModel,
      apiKey,
    };

    const result = await analyzeContract(contractText, config);

    return NextResponse.json({
      success: true,
      analysis: result,
    });

  } catch (error) {
    console.error('Analysis error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Analysis failed';
    
    // Handle specific API errors
    if (errorMessage.includes('API key')) {
      return NextResponse.json(
        { error: 'Invalid API key. Please check your credentials.' },
        { status: 401 }
      );
    }
    
    if (errorMessage.includes('rate limit')) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

