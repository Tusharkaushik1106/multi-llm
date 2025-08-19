'use client';

import { useState, useEffect } from 'react';
import { APIKeyManager } from '@/components/api-key-manager';
import { AIChat } from '@/components/ai-chat';
import { BackgroundBeams } from '@/components/decor/BackgroundBeams';
import { GridPattern } from '@/components/decor/GridPattern';
import { Navbar } from '@/components/layout/Navbar';
import { Shell } from '@/components/layout/Shell';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'chat' | 'settings'>('chat');
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);
  if (!isClient) return (<div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center">Loading...</div>);

  return (
    <div className="relative min-h-screen">
      <BackgroundBeams />
      <GridPattern />
      <Navbar active={activeTab} onChange={setActiveTab} />
      <Shell>
        {activeTab === 'chat' ? <AIChat /> : (
          <div className="space-y-8">
            <div className="text-center space-y-2"><h2 className="text-2xl font-semibold">Configure Your AI Models</h2><p className="text-neutral-400">Your keys are stored locally. Toggle models on/off as you prefer.</p></div>
            <APIKeyManager />
          </div>
        )}
      </Shell>
    </div>
  );
}
