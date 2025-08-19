import { NextRequest, NextResponse } from 'next/server';
import { generateResponseFromModel } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const { prompt, models, apiKeys, maxTokens } = await request.json();

    if (!prompt || !models || !Array.isArray(models) || !apiKeys) {
      return NextResponse.json(
        { error: 'Invalid request. Prompt, models array, and apiKeys are required.' },
        { status: 400 }
      );
    }

    const responses = await Promise.all(
      models.map(async (modelId: string) => {
        const apiKey = apiKeys[modelId];
        
        if (!apiKey) {
          return {
            model: modelId,
            response: '',
            error: `API key not provided for ${modelId}`,
          };
        }

        return await generateResponseFromModel(modelId, prompt, apiKey, { maxTokens });
      })
    );

    return NextResponse.json({ responses });
  } catch (error) {
    console.error('AI API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const model = searchParams.get('model');
    const apiKey = searchParams.get('key');

    if (!model || !apiKey) {
      return NextResponse.json({ ok: false, error: 'model and key are required' }, { status: 400 });
    }

    const small = await generateResponseFromModel(model, 'ok', apiKey, { maxTokens: 5 });
    return NextResponse.json({ ok: !small.error, result: small });
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'test failed' }, { status: 500 });
  }
}
