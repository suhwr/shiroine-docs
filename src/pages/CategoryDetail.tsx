import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Search,
  BadgeCheck,
  Cpu,
  Shield,
  Crown,
  Layers,
  X,
  Gauge,
  Gamepad2,
  Bot,
  FileText,
  AlertTriangle,
} from '../components/ui/icons';
import { CopyButton } from '../components/ui/CopyButton';
import {
  BarisDaftar,
  KepalaAtas,
  LencanaBaris,
  Tombol,
  WadahDaftar,
} from '../design-system';

interface CommandSummary {
  name: string;
  description?: string;
  descriptionId?: string;
  descriptionEn?: string;
  aliases?: string[];
  category?: string;
  permissions?: {
    owner?: boolean;
    subowner?: boolean;
    admin?: boolean;
    bot?: boolean;
    hasbot?: boolean;
    [key: string]: boolean | undefined;
  };
  premiumOnly?: string;
  limitCost?: number;
  limitType?: 'ai' | 'game' | 'daily' | 'none';
  nsfwOnly?: boolean;
  delaySeconds?: number;
  minArgs?: number;
  requireMedia?: string[];
  tags?: string[];
}

type FilterId = 'all' | 'premium' | 'limit' | 'ai' | 'admin' | 'owner';

export function CategoryDetail() {
  const { catId } = useParams();
  const navigate = useNavigate();
  const [commands, setCommands] = useState<CommandSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [catName, setCatName] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  useEffect(() => {
    fetch('./docs/categories.json')
      .then((res) => res.json())
      .then((data) => {
        const found = (data.categories || []).find(
          (c: { id: string; name: string }) => c.id === catId,
        );
        if (found) setCatName(found.name);
      })
      .catch(() => {});
    fetch(`./docs/${catId}/index.json`)
      .then((res) => res.json())
      .then((data) => {
        setCommands(data.commands || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [catId]);

  const counts = useMemo(() => {
    let premium = 0;
    let limit = 0;
    let ai = 0;
    let admin = 0;
    let owner = 0;
    commands.forEach((c) => {
      const isOwner = Boolean(c.permissions?.owner || catId === 'developer' || catId === 'owner');
      const isAdmin = Boolean(c.permissions?.admin || catId === 'store_admin' || catId === 'admin');
      const isPrem = Boolean(c.premiumOnly);
      const isAi = c.limitType === 'ai' || catId === 'ai';
      const hasLimit = (c.limitCost || 0) > 0 || isAi || c.limitType === 'game';
      if (isPrem) premium++;
      if (hasLimit) limit++;
      if (isAi) ai++;
      if (isAdmin) admin++;
      if (isOwner) owner++;
    });
    return { all: commands.length, premium, limit, ai, admin, owner };
  }, [commands, catId]);

  const filteredCommands = useMemo(() => {
    return commands.filter((cmd) => {
      const isOwner = Boolean(cmd.permissions?.owner || catId === 'developer' || catId === 'owner');
      const isAdmin = Boolean(cmd.permissions?.admin || catId === 'store_admin' || catId === 'admin');
      const isPrem = Boolean(cmd.premiumOnly);
      const isAi = cmd.limitType === 'ai' || catId === 'ai';
      const hasLimit = (cmd.limitCost || 0) > 0 || isAi || cmd.limitType === 'game';
      if (activeFilter === 'premium' && !isPrem) return false;
      if (activeFilter === 'limit' && !hasLimit) return false;
      if (activeFilter === 'ai' && !isAi) return false;
      if (activeFilter === 'admin' && !isAdmin) return false;
      if (activeFilter === 'owner' && !isOwner) return false;
      if (filterQuery.trim()) {
        const q = filterQuery.toLowerCase().trim().replace(/^\./, '');
        const nameMatch = cmd.name?.toLowerCase().includes(q);
        const descMatch = `${cmd.description || ''} ${cmd.descriptionId || ''} ${cmd.descriptionEn || ''}`
          .toLowerCase()
          .includes(q);
        const aliasMatch = cmd.aliases?.some((a) => a.toLowerCase().includes(q));
        const tagMatch = cmd.tags?.some((t) => t.toLowerCase().includes(q));
        return Boolean(nameMatch || descMatch || aliasMatch || tagMatch);
      }
      return true;
    });
  }, [commands, filterQuery, activeFilter, catId]);

  const filterButtons: Array<{ id: FilterId; label: string; count: number; icon?: React.ReactNode }> = [
    { id: 'all', label: 'Semua', count: counts.all },
    { id: 'premium', label: 'Premium', count: counts.premium, icon: <BadgeCheck className="h-3 w-3" /> },
    { id: 'ai', label: 'Limit AI', count: counts.ai, icon: <Cpu className="h-3 w-3" /> },
    { id: 'limit', label: 'Pakai Limit', count: counts.limit, icon: <Gauge className="h-3 w-3" /> },
    { id: 'admin', label: 'Admin', count: counts.admin, icon: <Shield className="h-3 w-3" /> },
    { id: 'owner', label: 'Owner', count: counts.owner, icon: <Crown className="h-3 w-3" /> },
  ];

  return (
    <div className="space-y-5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          Beranda
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium capitalize text-foreground">{catName || catId}</span>
      </nav>

      <KepalaAtas
        meta="Kategori"
        scope={`${commands.length} Perintah`}
        entity={`/${catId || ''}`}
        title={<span className="capitalize">{catName || catId}</span>}
        description="Daftar perintah dalam kategori ini beserta izin, kuota, dan spesifikasi singkatnya."
        actions={
          <>
            <Link to="/" className="ds-btn ds-btn--outline ds-btn--sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </Link>
          </>
        }
      >
        <div className="relative mt-3 w-full max-w-sm">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Saring perintah kategori..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="h-9 w-full rounded-[var(--ds-radius-control)] border border-border bg-surface pl-8 pr-8 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
          />
          {filterQuery ? (
            <button
              type="button"
              onClick={() => setFilterQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Hapus filter"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </KepalaAtas>

      <div className="ds-chip-row">
        {filterButtons
          .filter((btn) => btn.id === 'all' || btn.count > 0)
          .map((btn) => (
            <Tombol
              key={btn.id}
              size="sm"
              variant={activeFilter === btn.id ? 'primary' : 'outline'}
              onClick={() => setActiveFilter(btn.id)}
            >
              {btn.icon}
              {btn.label} ({btn.count})
            </Tombol>
          ))}
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="ds-card h-16 animate-pulse" />
          ))}
        </div>
      ) : filteredCommands.length === 0 ? (
        <div className="ds-card ds-empty">
          <span className="flex h-10 w-10 items-center justify-center rounded-[var(--ds-radius-control)] bg-muted text-muted-foreground">
            <Layers className="h-5 w-5" />
          </span>
          <h3 className="text-sm font-semibold text-foreground">
            Tidak ada perintah yang ditemukan
          </h3>
          <p className="max-w-sm">
            {filterQuery
              ? `Tidak ada hasil yang cocok dengan kueri "${filterQuery}". Coba kata kunci lain.`
              : 'Belum ada perintah yang terdaftar dalam kriteria filter ini.'}
          </p>
        </div>
      ) : (
        <WadahDaftar>
          {filteredCommands.map((cmd) => {
            const isOwner = Boolean(
              cmd.permissions?.owner || catId === 'developer' || catId === 'owner',
            );
            const isAdmin = Boolean(
              cmd.permissions?.admin || catId === 'store_admin' || catId === 'admin',
            );
            const isSubOwner = Boolean(cmd.permissions?.subowner);
            const isBot = Boolean(cmd.permissions?.bot || cmd.permissions?.hasbot);
            const isPrem = Boolean(cmd.premiumOnly);
            const isAi = cmd.limitType === 'ai' || catId === 'ai';
            const isGame = cmd.limitType === 'game' || catId === 'game' || catId === 'minigame';
            const cost = cmd.limitCost || 0;
            const tags = (cmd.tags || [])
              .filter(
                (t) =>
                  ![
                    cmd.name.toLowerCase(),
                    catId?.toLowerCase(),
                    'limit-ai',
                    'limit ai',
                    'limit harian',
                  ].includes(t),
              )
              .slice(0, 3);

            return (
              <BarisDaftar
                key={cmd.name}
                interactive
                tabIndex={0}
                onClick={() => navigate(`/command/${catId}/${cmd.name}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/command/${catId}/${cmd.name}`);
                  }
                }}
                trailing={<ChevronRight className="h-4 w-4 text-muted-foreground" />}
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <Link
                    to={`/command/${catId}/${cmd.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="truncate font-mono text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    .{cmd.name}
                  </Link>
                  <CopyButton
                    text={`.${cmd.name}`}
                    size="sm"
                    ariaLabel={`Salin perintah .${cmd.name}`}
                    className="h-6 w-6"
                  />
                </div>

                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {cmd.description ||
                    cmd.descriptionId ||
                    cmd.descriptionEn ||
                    'Tidak ada deskripsi rinci untuk perintah ini.'}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-1">
                  {isPrem ? (
                    <LencanaBaris tone="warning">
                      <BadgeCheck className="h-2.5 w-2.5" />
                      {cmd.premiumOnly && cmd.premiumOnly !== 'all'
                        ? `Prem ${cmd.premiumOnly}`
                        : 'Premium'}
                    </LencanaBaris>
                  ) : null}
                  {isOwner ? (
                    <LencanaBaris tone="danger">
                      <Crown className="h-2.5 w-2.5" />
                      Owner
                    </LencanaBaris>
                  ) : null}
                  {isSubOwner ? <LencanaBaris>Sub-owner</LencanaBaris> : null}
                  {isAdmin ? (
                    <LencanaBaris tone="success">
                      <Shield className="h-2.5 w-2.5" />
                      Admin
                    </LencanaBaris>
                  ) : null}
                  {isBot ? (
                    <LencanaBaris tone="primary">
                      <Bot className="h-2.5 w-2.5" />
                      Bot
                    </LencanaBaris>
                  ) : null}
                  {isAi ? (
                    <LencanaBaris tone="primary">
                      <Cpu className="h-2.5 w-2.5" />
                      {cost > 0 ? `${cost} Limit AI` : 'Limit AI'}
                    </LencanaBaris>
                  ) : cost > 0 ? (
                    <LencanaBaris tone="warning">
                      <Gauge className="h-2.5 w-2.5" />
                      {cost} Limit
                    </LencanaBaris>
                  ) : null}
                  {isGame && cost === 0 ? (
                    <LencanaBaris>
                      <Gamepad2 className="h-2.5 w-2.5" />
                      Limit Game
                    </LencanaBaris>
                  ) : null}
                  {cmd.nsfwOnly ? (
                    <LencanaBaris tone="danger">
                      <AlertTriangle className="h-2.5 w-2.5" />
                      NSFW
                    </LencanaBaris>
                  ) : null}
                  {cmd.requireMedia && cmd.requireMedia.length > 0 ? (
                    <LencanaBaris>
                      <FileText className="h-2.5 w-2.5" />
                      Media
                    </LencanaBaris>
                  ) : null}
                  {tags.map((t) => (
                    <span key={t} className="font-mono text-[10px] text-muted-foreground">
                      #{t}
                    </span>
                  ))}
                </div>
              </BarisDaftar>
            );
          })}
        </WadahDaftar>
      )}
    </div>
  );
}
