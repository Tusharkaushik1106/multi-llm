import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AIModel {
  id: string;
  name: string;
  enabled: boolean;
  hasKey: boolean;
  key?: string;
}

interface AIStore {
  models: AIModel[];
  setModelEnabled: (id: string, enabled: boolean) => void;
  setModelKey: (id: string, key: string) => void;
  removeModelKey: (id: string) => void;
  getModelKey: (id: string) => string | undefined;
  isModelAvailable: (id: string) => boolean;
}

export const useAIStore = create<AIStore>()(
  persist(
    (set, get) => ({
      models: [
        { id: 'openai', name: 'GPT-4o', enabled: true, hasKey: false },
        { id: 'anthropic', name: 'Claude 3.5 Sonnet', enabled: true, hasKey: false },
        { id: 'google', name: 'Gemini 1.5 Flash (Free)', enabled: true, hasKey: false },
        // UI-only toggles (not wired to API in this starter)
        { id: 'mistral-large', name: 'Mistral Large', enabled: false, hasKey: false },
        { id: 'openrouter-claude', name: 'OpenRouter Claude', enabled: false, hasKey: false },
        { id: 'grok', name: 'Grok-2', enabled: false, hasKey: false },
        { id: 'command-r', name: 'Command R', enabled: false, hasKey: false },
      ],
      setModelEnabled: (id: string, enabled: boolean) =>
        set((state) => ({
          models: state.models.map((model) =>
            model.id === id ? { ...model, enabled } : model
          ),
        })),
      setModelKey: (id: string, key: string) =>
        set((state) => ({
          models: state.models.map((model) =>
            model.id === id ? { ...model, key, hasKey: true } : model
          ),
        })),
      removeModelKey: (id: string) =>
        set((state) => ({
          models: state.models.map((model) =>
            model.id === id ? { ...model, key: undefined, hasKey: false } : model
          ),
        })),
      getModelKey: (id: string) => {
        const model = get().models.find((m) => m.id === id);
        return model?.key;
      },
      isModelAvailable: (id: string) => {
        const model = get().models.find((m) => m.id === id);
        return Boolean(model?.enabled && model?.hasKey);
      },
    }),
    {
      name: 'ai-store',
      partialize: (state) => ({ models: state.models }),
    }
  )
);
