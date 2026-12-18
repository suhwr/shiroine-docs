import { Play, CheckCheck, FileText, Zap, Sparkles } from 'lucide-react';

interface SimulatedChatProps {
  cmdName: string;
  details: {
    description?: { en?: string; id?: string } | string;
    requireMedia?: string | string[] | boolean;
    category?: string;
    limitCost?: number;
    limitType?: string;
    examples?: string[];
    [key: string]: unknown;
  };
}

export function SimulatedChat({ cmdName, details }: SimulatedChatProps) {
  let desc = 'Memproses perintah...';
  if (typeof details.description === 'string') {
    desc = details.description;
  } else if (details.description && typeof details.description === 'object') {
    desc = details.description.id || details.description.en || 'Memproses perintah...';
  }
  const hasRequireMedia = Boolean(
    details.requireMedia &&
      (Array.isArray(details.requireMedia)
        ? details.requireMedia.length > 0
        : details.requireMedia),
  );
  const requireMediaLabel = Array.isArray(details.requireMedia)
    ? details.requireMedia.join(' / ')
    : typeof details.requireMedia === 'string'
      ? details.requireMedia
      : 'Media';
  const isDownloaderOrMedia =
    details.category === 'downloader' ||
    details.category === 'youtube' ||
    (Array.isArray(details.requireMedia)
      ? details.requireMedia.includes('image') || details.requireMedia.includes('video')
      : details.requireMedia === 'image' || details.requireMedia === 'video');
  const exampleArgs = details.examples?.[0]
    ? details.examples[0].replace(new RegExp(`^\\.?${cmdName}\\s*`, 'i'), '').trim()
    : '';
  const isAi = details.category === 'ai' || details.limitType === 'ai';
  const cost = details.limitCost || 0;

  return (
    <div className="overflow-hidden rounded-[var(--ds-radius-card)] border border-border bg-[#0B141A] font-sans text-slate-100">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#202C33] px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
            S
          </div>
          <div>
            <div className="text-xs font-semibold leading-tight text-white">Shiroine Bot</div>
            <div className="text-[10px] leading-tight text-emerald-400">online</div>
          </div>
        </div>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/70">
          Simulasi Obrolan
        </span>
      </div>

      <div className="flex min-h-[180px] flex-col justify-center gap-3 bg-[#0B141A] p-3 text-sm sm:p-4">
        <div className="max-w-[85%] space-y-1.5 self-end rounded-xl rounded-tr-sm bg-[#005C4B] p-2.5 text-slate-100 sm:max-w-[75%]">
          {hasRequireMedia ? (
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#111B21]/80 p-2 text-xs text-white/80">
              <FileText className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>[Lampiran Media: {requireMediaLabel}]</span>
            </div>
          ) : null}
          <div className="font-mono text-xs font-semibold">
            .{cmdName} {exampleArgs}
          </div>
          <div className="flex items-center justify-end gap-1 text-[10px] text-white/60">
            <span>12:00</span>
            <CheckCheck className="h-3 w-3 text-[#53bdeb]" />
          </div>
        </div>

        <div className="max-w-[88%] space-y-2 self-start rounded-xl rounded-tl-sm bg-[#202C33] p-3 text-slate-100 sm:max-w-[80%]">
          <div className="text-xs font-semibold text-primary">Shiroine Bot</div>
          {isDownloaderOrMedia ? (
            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#111B21]">
              <div className="flex h-20 items-center justify-center bg-white/5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </div>
              </div>
              <div className="p-2 text-xs">
                <div className="font-semibold text-white">Media Berhasil Diunduh</div>
                <div className="text-[11px] text-white/60">media_shiroine.mp4 • 4.8 MB</div>
              </div>
            </div>
          ) : null}
          <div className="text-xs leading-relaxed text-slate-200 sm:text-sm">{desc}</div>
          {isAi ? (
            <div className="flex items-center gap-1.5 border-t border-white/10 pt-2 text-[11px] text-primary">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>Limit AI terpakai: {cost > 0 ? cost : 1} limit</span>
            </div>
          ) : cost > 0 ? (
            <div className="flex items-center gap-1.5 border-t border-white/10 pt-2 text-[11px] text-warning">
              <Zap className="h-3 w-3 shrink-0" />
              <span>Limit harian terpakai: {cost} poin</span>
            </div>
          ) : null}
          <div className="flex justify-end text-[10px] text-white/50">
            <span>12:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
