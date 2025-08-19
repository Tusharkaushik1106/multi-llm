"use client";

import { useAIStore } from "@/lib/store";
import { Switch } from "@/components/ui/switch";

export function ModelsToolbar() {
  const { models, setModelEnabled } = useAIStore();

  const primary = models.slice(0, 3);
  const secondary = models.slice(3);

  const Row = ({ ids }: { ids: string[] }) => (
    <div className="flex flex-wrap items-center gap-4">
      {ids.map((id) => {
        const m = models.find((x) => x.id === id)!;
        return (
          <div key={m.id} className="flex items-center gap-2">
            <Switch checked={m.enabled} onCheckedChange={(v) => setModelEnabled(m.id, v)} />
            <span className="text-sm text-neutral-200">{m.name}</span>
            {!m.hasKey ? (
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-amber-700/60 text-amber-400 bg-amber-900/10">No Key</span>
            ) : (
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-emerald-700/60 text-emerald-400 bg-emerald-900/10">Key</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 p-3 sm:p-4 space-y-3">
      <div className="text-xs text-neutral-400">Models:</div>
      <Row ids={primary.map((m) => m.id)} />
      {secondary.length > 0 && <Row ids={secondary.map((m) => m.id)} />}
    </div>
  );
}
