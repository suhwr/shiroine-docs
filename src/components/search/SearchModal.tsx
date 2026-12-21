import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Search, X, CornerDownLeft, BadgeCheck, Cpu, Shield, Crown, Gauge } from '../ui/icons';
import { LencanaBaris, WadahDaftar, BarisDaftar } from '../../design-system';

interface CommandSearchItem {
  name: string;
  category: string;
  description?: string;
  aliases?: string[];
  tags?: string[];
  permissions?: {
    owner?: boolean;
    subowner?: boolean;
    admin?: boolean;
    bot?: boolean;
    [key: string]: boolean | undefined;
  };
  premiumOnly?: string;
  limitCost?: number;
  limitType?: 'ai' | 'game' | 'daily' | 'none';
  nsfwOnly?: boolean;
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [allCommands, setAllCommands] = useState<CommandSearchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    fetch('./docs/search.json')
      .then((res) => res.json())
      .then((data) => {
        setAllCommands(data.commands || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Gagal memuat data pencarian:', err);
        setLoading(false);
      });
  }, []);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim().replace(/^\./, '');
    if (!q) return [];
    return allCommands
      .filter((cmd) => {
        const nameMatch = cmd.name?.toLowerCase().includes(q);
        const aliasMatch = cmd.aliases?.some((a) => a?.toLowerCase().includes(q));
        const tagMatch = cmd.tags?.some((t) => t?.toLowerCase().includes(q));
        const catMatch = cmd.category?.toLowerCase().includes(q);
        const descMatch = typeof cmd.description === 'string' && cmd.description.toLowerCase().includes(q);
        return Boolean(nameMatch || aliasMatch || tagMatch || catMatch || descMatch);
      })
      .slice(0, 15);
  }, [query, allCommands]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((p) => (p + 1) % Math.max(1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((p) => (p - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = results[selectedIndex];
      if (item) {
        navigate(`/command/${item.category}/${item.name}`);
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cari dokumentasi perintah"
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-3 pt-16 sm:px-4 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-2xl flex-col overflow-hidden rounded-[var(--ds-radius-card)] border border-border bg-popover text-popover-foreground shadow-layer-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-border bg-surface px-3 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari perintah, alias, tag (owner, admin, limit, ai, premium)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
              }}
              className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Bersihkan pencarian"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          <kbd className="hidden items-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {loading ? (
            <div className="ds-empty">Memuat indeks perintah...</div>
          ) : query.trim() === '' ? (
            <div className="ds-empty space-y-1">
              <p className="font-medium text-foreground">Ketik nama perintah atau kata kunci filter</p>
              <p>
                Coba cari:{' '}
                <span className="font-mono text-primary">ai</span>,{' '}
                <span className="font-mono text-primary">owner</span>,{' '}
                <span className="font-mono text-primary">admin</span>,{' '}
                <span className="font-mono text-primary">limit</span>,{' '}
                <span className="font-mono text-primary">premium</span>
              </p>
              <p className="pt-1 text-[11px] text-muted-foreground/80">
                Total {allCommands.length} perintah terindeks.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="ds-empty">Tidak ada perintah yang sesuai dengan kueri "{query}".</div>
          ) : (
            <WadahDaftar className="ds-list-flush">
              {results.map((r, i) => {
                const isSelected = i === selectedIndex;
                const isOwner = Boolean(
                  r.permissions?.owner || r.category === 'developer' || r.category === 'owner',
                );
                const isAdmin = Boolean(
                  r.permissions?.admin || r.category === 'store_admin' || r.category === 'admin',
                );
                const isPrem = Boolean(r.premiumOnly);
                const isAi = r.limitType === 'ai' || r.category === 'ai';
                const cost = r.limitCost || 0;
                return (
                  <BarisDaftar
                    key={`${r.category}-${r.name}`}
                    interactive
                    selected={isSelected}
                    onClick={() => {
                      navigate(`/command/${r.category}/${r.name}`);
                      onClose();
                    }}
                    onMouseEnter={() => setSelectedIndex(i)}
                    trailing={
                      <span className="flex items-center gap-1.5">
                        <LencanaBaris>{r.category}</LencanaBaris>
                        {isSelected ? <CornerDownLeft className="h-3.5 w-3.5 text-primary" /> : null}
                      </span>
                    }
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                        .{r.name}
                      </span>
                      {isPrem ? (
                        <LencanaBaris tone="warning">
                          <BadgeCheck className="h-2.5 w-2.5" /> Prem
                        </LencanaBaris>
                      ) : null}
                      {isOwner ? (
                        <LencanaBaris tone="danger">
                          <Crown className="h-2.5 w-2.5" /> Owner
                        </LencanaBaris>
                      ) : null}
                      {isAdmin ? (
                        <LencanaBaris tone="success">
                          <Shield className="h-2.5 w-2.5" /> Admin
                        </LencanaBaris>
                      ) : null}
                      {isAi ? (
                        <LencanaBaris tone="primary">
                          <Cpu className="h-2.5 w-2.5" /> {cost > 0 ? `${cost} AI` : 'AI'}
                        </LencanaBaris>
                      ) : cost > 0 ? (
                        <LencanaBaris tone="warning">
                          <Gauge className="h-2.5 w-2.5" /> {cost} Limit
                        </LencanaBaris>
                      ) : null}
                    </div>
                    {r.description ? (
                      <p className="truncate text-xs text-muted-foreground">{r.description}</p>
                    ) : null}
                  </BarisDaftar>
                );
              })}
            </WadahDaftar>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">↑</kbd>
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">↓</kbd>
              <span>Navigasi</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">↵</kbd>
              <span>Buka</span>
            </span>
          </div>
          <span className="font-mono text-[11px]">{results.length} hasil</span>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
