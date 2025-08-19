'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useAIStore } from '@/lib/store';
import { getModelDisplayName } from '@/lib/ai';
import { Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AIResponse { model: string; response: string; error?: string; }

export function AIChat() {
  const { models, isModelAvailable, setModelEnabled } = useAIStore();
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState<AIResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => { setIsClient(true); }, []);

  const enabledModels = models.filter((m) => m.enabled);
  const availableModels = isClient ? models.filter(m => isModelAvailable(m.id)) : [];

  const doSubmit = useCallback(async () => {
    if (!prompt.trim() || enabledModels.length === 0 || isLoading) return;
    setIsLoading(true);
    setResponses([]);
    try {
      const apiKeys: Record<string, string> = {};
      enabledModels.forEach(m => { const k = useAIStore.getState().getModelKey(m.id); if (k) apiKeys[m.id] = k; });
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt.trim(), models: enabledModels.map(m => m.id), apiKeys, maxTokens: 300 }) });
      if (!r.ok) throw new Error('Failed to get AI responses');
      const data = await r.json();
      setResponses(data.responses);
    } catch { setResponses([{ model: 'error', response: '', error: 'Failed to get AI responses. Please try again.' }]); }
    finally { setIsLoading(false); }
  }, [prompt, enabledModels, isLoading]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void doSubmit(); }
  };

  if (!isClient) return null;

  return (
    <div className="px-6 py-8 space-y-6">
      {/* Prompt input */}
      <div className="max-w-5xl mx-auto w-full">
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Enter your prompt here..."
          className="w-full p-3 rounded-lg bg-gray-700 text-white focus:ring"
          rows={2}
        />
        <div className="mt-3">
          <Button
            onClick={() => void doSubmit()}
            disabled={!prompt.trim() || isLoading || enabledModels.length === 0}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl transition"
          >
            {isLoading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating</>) : (<><Send className="mr-2 h-4 w-4" />Generate</>)}
          </Button>
        </div>
      </div>

      {/* Model selector */}
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex flex-wrap gap-3 mt-6">
          {models.map((m) => (
            <button
              key={m.id}
              onClick={() => setModelEnabled(m.id, !m.enabled)}
              className={`px-3 py-1.5 rounded-full transition border ${m.enabled ? 'bg-gray-600 border-gray-500' : 'bg-gray-800 border-gray-700'} hover:bg-gray-700`}
            >
              <span className="text-sm">{m.name}</span>
              {!m.hasKey && (
                <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-red-700 text-white">No Key</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Responses grid */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {(responses.length > 0 ? responses : enabledModels.map((m) => ({ model: m.id, response: '' } as AIResponse))).map((resp, idx) => (
          <div key={idx} className="bg-gray-800 rounded-2xl shadow-lg p-4 min-h-[150px] transition">
            <div className="text-lg font-semibold mb-2">{getModelDisplayName(resp.model)}</div>
            <div className="text-sm text-gray-300">
              {resp.error ? (
                <div className="text-red-400">{resp.error}</div>
              ) : resp.response ? (
                <div className="prose prose-invert max-w-none"><ReactMarkdown remarkPlugins={[remarkGfm]}>{resp.response}</ReactMarkdown></div>
              ) : (
                <div className="text-gray-400">No response yet</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
