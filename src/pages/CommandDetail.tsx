import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  ChevronRight,
  AlertCircle,
  Play,
  Terminal,
  Info,
  Clock,
  Gauge,
  BadgeCheck,
  Cpu,
  AlertTriangle,
  ArrowLeft,
  Shield,
  Crown,
  Bot,
  Gamepad2,
} from '../components/ui/icons';
import { CopyButton } from '../components/ui/CopyButton';
import { ArgumentsBuilder } from '../components/command/ArgumentsBuilder';
import { SimulatedChat } from '../components/command/SimulatedChat';
import {
  BarisDaftar,
  KepalaAtas,
  KepalaBagian,
  LencanaBaris,
  Tombol,
  WadahDaftar,
} from '../design-system';

interface CommandDescription {
  id?: string;
  en?: string;
}

interface CommandDetails {
  name?: string;
  description?: string | CommandDescription;
  permissions?: Record<string, boolean | undefined>;
  premiumOnly?: string | boolean;
  limitCost?: number;
  limitType?: string;
  nsfwOnly?: boolean;
  delaySeconds?: number;
  minArgs?: number;
  requireMedia?: string[] | string | boolean;
  usage?: string;
  examples?: string[];
  videoUrl?: string;
  args?: Record<string, { id?: string; en?: string } | string>;
  chatTypes?: Record<string, boolean>;
  [key: string]: unknown;
}

interface RelatedCommand {
  name: string;
}

interface CommandDetailProps {
  favorites: Array<{ name: string; category: string }>;
  toggleFavorite: (n: string, c: string) => void;
  addRecent: (name: string, category: string) => void;
}

export function CommandDetail({ favorites, toggleFavorite, addRecent }: CommandDetailProps) {
  const { catId, cmdName } = useParams();
  const [details, setDetails] = useState<CommandDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState<RelatedCommand[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch(`./docs/${catId}/${cmdName}.json`)
      .then((res) => res.json())
      .then((data: CommandDetails) => {
        if (cancelled) return;
        setDetails(data);
        setLoading(false);
        if (cmdName && catId) addRecent(cmdName, catId);
        fetch(`./docs/${catId}/index.json`)
          .then((res) => res.json())
          .then((catIndex) => {
            if (cancelled) return;
            const list = ((catIndex.commands || []) as RelatedCommand[])
              .filter((c) => c.name !== cmdName)
              .slice(0, 5);
            setRelated(list);
          })
          .catch(() => {});
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [catId, cmdName, addRecent]);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-8 w-48 animate-pulse rounded-[var(--ds-radius-control)] bg-muted" />
        <div className="ds-card h-36 animate-pulse" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="ds-card h-80 animate-pulse lg:col-span-2" />
          <div className="ds-card h-80 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="ds-card ds-empty mx-auto max-w-lg py-10">
        <span className="flex h-11 w-11 items-center justify-center rounded-[var(--ds-radius-control)] bg-destructive/10 text-destructive">
          <AlertCircle className="h-5 w-5" />
        </span>
        <h2 className="text-base font-semibold text-foreground">Perintah Tidak Ditemukan</h2>
        <p className="max-w-sm">
          Tidak dapat memuat metadata untuk .{cmdName}. Pastikan nama perintah valid.
        </p>
        <Link to={`/category/${catId || ''}`} className="ds-btn ds-btn--primary ds-btn--sm mt-2">
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Kategori
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.some((f) => f.name === cmdName);
  const descText =
    typeof details.description === 'string'
      ? details.description
      : `${details.description?.id || ''} ${details.description?.en || ''}`;
  const descLower = descText.toLowerCase();
  const isOwner = Boolean(
    details.permissions?.owner ||
      catId === 'developer' ||
      catId === 'owner' ||
      descLower.includes('owner only'),
  );
  const isAdmin = Boolean(
    details.permissions?.admin ||
      catId === 'store_admin' ||
      catId === 'admin' ||
      descLower.includes('admin only'),
  );
  const isSubOwner = Boolean(details.permissions?.subowner);
  const isBot = Boolean(details.permissions?.bot || details.permissions?.hasbot);
  const isPrem = Boolean(
    details.premiumOnly ||
      descLower.includes('khusus premium') ||
      descLower.includes('premium only'),
  );
  const isAi =
    catId === 'ai' || descLower.includes('ai limit') || descLower.includes('heavy ai limit');
  const isGame = catId === 'game' || catId === 'minigame';
  const cost = details.limitCost || 0;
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
  const usage = details.usage || `.${cmdName}`;
  const examples = Array.from(new Set(details.examples || []));
  const scopeLabel = isOwner ? 'Owner' : isAdmin ? 'Admin' : 'Publik';

  return (
    <div className="space-y-5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          Beranda
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/category/${catId}`} className="capitalize transition-colors hover:text-primary">
          {catId}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-mono font-semibold text-primary">.{cmdName}</span>
      </nav>

      <KepalaAtas
        meta="Perintah"
        scope={scopeLabel}
        entity={`/${catId}/${cmdName}`}
        title={
          <span className="flex flex-wrap items-center gap-2 font-mono">
            .{cmdName}
            <CopyButton
              text={`.${cmdName}`}
              size="sm"
              ariaLabel={`Salin perintah .${cmdName}`}
              className="h-7 w-7"
            />
          </span>
        }
        description={
          typeof details.description === 'string'
            ? details.description
            : details.description?.id ||
              details.description?.en ||
              'Tidak ada deskripsi rinci untuk perintah ini.'
        }
        actions={
          <>
            <Tombol
              variant="outline"
              size="sm"
              onClick={() => toggleFavorite(cmdName || '', catId || '')}
              className={isFavorite ? '!border-primary/50 !text-primary' : ''}
              aria-label={isFavorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Favorit' : 'Favoritkan'}
            </Tombol>
            <Link to={`/category/${catId}`} className="ds-btn ds-btn--outline ds-btn--sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Kategori
            </Link>
          </>
        }
      >
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {isPrem ? (
            <LencanaBaris tone="warning">
              <BadgeCheck className="h-2.5 w-2.5" />
              {details.premiumOnly && details.premiumOnly !== true && details.premiumOnly !== 'all'
                ? `Prem ${details.premiumOnly}`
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
          {details.nsfwOnly ? (
            <LencanaBaris tone="danger">
              <AlertTriangle className="h-2.5 w-2.5" />
              NSFW
            </LencanaBaris>
          ) : null}
          {details.delaySeconds && details.delaySeconds > 0 ? (
            <LencanaBaris>
              <Clock className="h-2.5 w-2.5" />
              {details.delaySeconds}s jeda
            </LencanaBaris>
          ) : null}
          <LencanaBaris>{catId}</LencanaBaris>
        </div>
        {typeof details.description !== 'string' && details.description?.en && details.description?.id ? (
          <p className="mt-2 max-w-3xl text-xs italic text-muted-foreground">
            EN: {details.description.en}
          </p>
        ) : null}
      </KepalaAtas>

      {hasRequireMedia ? (
        <div className="flex items-start gap-2.5 rounded-[var(--ds-radius-card)] border border-warning/30 bg-warning/10 p-3 text-warning">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-0.5 text-xs">
            <p className="font-semibold">Memerlukan Lampiran Media ({requireMediaLabel})</p>
            <p className="text-warning/90">
              Kirim <strong>{requireMediaLabel}</strong> dengan caption{' '}
              <code className="ds-code">{`.${cmdName}`}</code> atau reply pesan media tersebut
              dengan perintah ini.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <section className="ds-card ds-panel-pad space-y-3">
            <div className="ds-section-label">
              <Terminal className="h-3.5 w-3.5 text-primary" />
              <span>Sintaks Penggunaan</span>
            </div>
            <div className="flex items-center gap-2 rounded-[var(--ds-radius-control)] border border-border bg-muted px-3 py-2 font-mono text-xs text-primary sm:text-sm">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap">{usage}</code>
              <CopyButton
                text={usage}
                size="sm"
                ariaLabel="Salin sintaks penggunaan"
                className="h-6 w-6 shrink-0"
              />
            </div>

            {examples.length > 0 ? (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Contoh Penggunaan
                </p>
                <div className="space-y-1.5">
                  {examples.map((ex) => (
                    <div
                      key={ex}
                      className="flex items-center justify-between gap-2 rounded-[var(--ds-radius-control)] border border-border bg-surface px-2.5 py-1.5 font-mono text-xs"
                    >
                      <span className="min-w-0 truncate text-foreground/90">.{ex}</span>
                      <CopyButton
                        text={`.${ex}`}
                        size="sm"
                        ariaLabel={`Salin contoh .${ex}`}
                        className="h-6 w-6 shrink-0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          {details.videoUrl ? (
            <section className="ds-card ds-panel-pad space-y-3">
              <div className="ds-section-label">
                <Play className="h-3.5 w-3.5 text-primary" />
                <span>Video Tutorial</span>
              </div>
              <div className="overflow-hidden rounded-[var(--ds-radius-control)] border border-border bg-black">
                {details.videoUrl.includes('youtube.com') || details.videoUrl.includes('youtu.be') ? (
                  <iframe
                    width="100%"
                    height="350"
                    src={details.videoUrl
                      .replace('watch?v=', 'embed/')
                      .replace('youtu.be/', 'www.youtube.com/embed/')}
                    title="Tutorial Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="aspect-video w-full"
                  />
                ) : details.videoUrl.match(/\.(jpeg|jpg|gif|png|webp)($|\?)/i) ? (
                  <img
                    src={details.videoUrl}
                    alt="Tutorial Perintah"
                    className="max-h-[400px] w-full object-cover"
                  />
                ) : (
                  <video src={details.videoUrl} controls className="max-h-[400px] w-full" />
                )}
              </div>
            </section>
          ) : null}

          <section className="space-y-2">
            <KepalaBagian label="Pratinjau" title="Simulasi Obrolan" />
            <SimulatedChat cmdName={cmdName || ''} details={details} />
          </section>
        </div>

        <div className="space-y-4">
          <section className="ds-card ds-panel-pad space-y-3">
            <div className="ds-section-label">
              <Info className="h-3.5 w-3.5 text-primary" />
              <span>Spesifikasi Eksekusi</span>
            </div>
            <div className="divide-y divide-border/60 text-xs">
              <div className="flex items-center justify-between gap-3 py-2 first:pt-0">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Jeda (Cooldown)
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {details.delaySeconds || 0} detik
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Gauge className="h-3.5 w-3.5 text-warning" />
                  Biaya / Kuota
                </span>
                {isAi ? (
                  <LencanaBaris tone="primary">{cost > 0 ? `${cost} Limit AI` : 'Limit AI'}</LencanaBaris>
                ) : cost > 0 ? (
                  <LencanaBaris tone="warning">{cost} Limit Harian</LencanaBaris>
                ) : (
                  <LencanaBaris tone="success">Gratis / Bebas</LencanaBaris>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Terminal className="h-3.5 w-3.5" />
                  Argumen Minimal
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {details.minArgs || 0} arg
                </span>
              </div>
            </div>
            <div className="border-t border-border/60 pt-3">
              <ArgumentsBuilder details={details} />
            </div>
          </section>

          {related.length > 0 ? (
            <section className="space-y-2">
              <KepalaBagian
                label="Lainnya"
                title="Perintah Terkait"
                actions={
                  <Link
                    to={`/category/${catId}`}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Lihat Semua
                  </Link>
                }
              />
              <WadahDaftar>
                {related.map((r) => (
                  <BarisDaftar
                    key={r.name}
                    as={Link}
                    to={`/command/${catId}/${r.name}`}
                    interactive
                    trailing={<ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
                  >
                    <span className="font-mono text-xs font-semibold text-foreground">
                      .{r.name}
                    </span>
                  </BarisDaftar>
                ))}
              </WadahDaftar>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
