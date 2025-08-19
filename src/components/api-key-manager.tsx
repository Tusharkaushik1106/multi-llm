'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useAIStore } from '@/lib/store';
import { Key, Eye, EyeOff, Trash2, CheckCircle2, XCircle } from 'lucide-react';

const providerAccent: Record<string, string> = {
  openai: 'from-emerald-400 to-emerald-600',
  anthropic: 'from-amber-400 to-amber-600',
  google: 'from-sky-400 to-sky-600',
};

export function APIKeyManager() {
  const { models, setModelEnabled, setModelKey, removeModelKey } = useAIStore();
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [isClient, setIsClient] = useState(false);
  const [testStatus, setTestStatus] = useState<Record<string, 'idle' | 'ok' | 'error' | 'loading'>>({});

  useEffect(() => { setIsClient(true); }, []);

  const toggleKeyVisibility = (modelId: string) => setShowKeys(prev => ({ ...prev, [modelId]: !prev[modelId] }));

  const handleKeyChange = (modelId: string, key: string) => {
    if (key.trim()) setModelKey(modelId, key.trim()); else removeModelKey(modelId);
  };

  const testKey = async (modelId: string) => {
    const key = useAIStore.getState().getModelKey(modelId);
    if (!key) return;
    setTestStatus((s) => ({ ...s, [modelId]: 'loading' }));
    try {
      const res = await fetch(`/api/ai?model=${modelId}&key=${encodeURIComponent(key)}`);
      const data = await res.json();
      setTestStatus((s) => ({ ...s, [modelId]: data.ok ? 'ok' : 'error' }));
    } catch { setTestStatus((s) => ({ ...s, [modelId]: 'error' })); }
  };

  if (!isClient) {
    return (
      <Card className="w-full max-w-3xl mx-auto bg-neutral-950 border-neutral-800 text-neutral-100">
        <CardContent className="py-12 text-center text-neutral-400">Loading...</CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-4xl mx-auto bg-neutral-950 border-neutral-800 text-neutral-100">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">API Key Manager</CardTitle>
        <CardDescription className="text-neutral-400">Your keys are stored locally in your browser and never sent to our servers.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        {models.map((model) => (
          <div key={model.id} className="rounded-xl border border-neutral-800 p-4 bg-neutral-900/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-r ${providerAccent[model.id] || 'from-white to-white/70'}`} />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{model.name}</span>
                  <span className="text-xs text-neutral-400">{model.enabled ? 'Enabled' : 'Disabled'}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {testStatus[model.id] === 'ok' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                {testStatus[model.id] === 'error' && <XCircle className="h-4 w-4 text-red-500" />}
                <Switch checked={model.enabled} onCheckedChange={(checked) => setModelEnabled(model.id, checked)} />
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor={`key-${model.id}`} className="text-xs text-neutral-400">API Key</Label>
              <div className="flex gap-2">
                <Input
                  id={`key-${model.id}`}
                  type={showKeys[model.id] ? 'text' : 'password'}
                  placeholder={`Enter your ${model.name} API key`}
                  value={model.key || ''}
                  onChange={(e) => handleKeyChange(model.id, e.target.value)}
                  className="flex-1"
                />
                <Button variant="secondary" size="sm" onClick={() => setShowKeys(p => ({ ...p, [model.id]: !p[model.id] }))}>
                  {showKeys[model.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => testKey(model.id)}>
                  Test
                </Button>
                <Button variant="outline" size="sm" onClick={() => removeModelKey(model.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
