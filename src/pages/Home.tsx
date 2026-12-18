import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Sparkles,
  ChevronRight,
  Heart,
  History,
  Layers,
  Film,
  Cpu,
  Terminal,
  Download,
  Smile,
  Gamepad2,
  Users,
  Image,
  Dices,
  Music,
  Crown,
  User,
  ShoppingBag,
  Store,
  Briefcase,
  Wrench,
  PlaySquare,
} from 'lucide-react';
import {
  BarisDaftar,
  KepalaAtas,
  KepalaBagian,
  LencanaBaris,
  WadahDaftar,
} from '../design-system';

interface CategoryItem {
  id: string;
  name: string;
  description: string;
}
interface HomeProps {
  favorites: Array<{ name: string; category: string }>;
  recents: Array<{ name: string; category: string }>;
}

function getCategoryIcon(catId: string) {
  const cls = 'h-4 w-4 text-primary';
  switch (catId) {
    case 'ai':
      return <Sparkles className={cls} />;
    case 'animanga':
      return <Film className={cls} />;
    case 'bot':
      return <Cpu className={cls} />;
    case 'developer':
      return <Terminal className={cls} />;
    case 'downloader':
      return <Download className={cls} />;
    case 'fun':
      return <Smile className={cls} />;
    case 'game':
      return <Gamepad2 className={cls} />;
    case 'general':
      return <Layers className={cls} />;
    case 'group':
      return <Users className={cls} />;
    case 'media':
      return <Image className={cls} />;
    case 'minigame':
      return <Dices className={cls} />;
    case 'music':
      return <Music className={cls} />;
    case 'owner':
      return <Crown className={cls} />;
    case 'profile':
      return <User className={cls} />;
    case 'search':
      return <Search className={cls} />;
    case 'store':
      return <ShoppingBag className={cls} />;
    case 'store_admin':
      return <Store className={cls} />;
    case 'store_owner':
      return <Briefcase className={cls} />;
    case 'tools':
      return <Wrench className={cls} />;
    case 'youtube':
      return <PlaySquare className={cls} />;
    default:
      return <Terminal className={cls} />;
  }
}

export function Home({ favorites, recents }: HomeProps) {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('./docs/categories.json')
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8 sm:space-y-10">
      <KepalaAtas
        size="hero"
        meta="Panduan Resmi"
        scope="Registri Perintah"
        entity="Shiroine Bot"
        title="Dokumentasi Lengkap Shiroine Bot"
        description="Temukan daftar perintah WhatsApp, dokumentasi parameter, hak akses izin, dan panduan penggunaan interaktif."
      >
        <div className="mt-4 max-w-xl">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-search'))}
            className="ds-card flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:border-primary/50"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-muted-foreground">
              <Search className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate text-sm">Cari perintah, alias, atau topik...</span>
            </span>
            <kbd className="hidden shrink-0 items-center rounded border border-border bg-muted px-2 py-1 font-mono text-[11px] font-semibold text-muted-foreground sm:inline-flex">
              Ctrl + K
            </kbd>
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-muted-foreground sm:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Perintah siap pakai
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              {categories.length || 20}+ kategori
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" />
              Simulasi obrolan nyata
            </span>
          </div>
        </div>
      </KepalaAtas>

      {(favorites.length > 0 || recents.length > 0) && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {favorites.length > 0 && (
            <div className="ds-card ds-panel-pad space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Heart className="h-4 w-4 text-primary" />
                <span>Perintah Favorit</span>
              </div>
              <WadahDaftar>
                {favorites.map((f) => (
                  <BarisDaftar
                    key={f.name}
                    as={Link}
                    to={`/command/${f.category}/${f.name}`}
                    interactive
                    trailing={
                      <LencanaBaris>{f.category}</LencanaBaris>
                    }
                  >
                    <span className="ds-list-title font-mono">.{f.name}</span>
                  </BarisDaftar>
                ))}
              </WadahDaftar>
            </div>
          )}
          {recents.length > 0 && (
            <div className="ds-card ds-panel-pad space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <History className="h-4 w-4 text-primary" />
                <span>Terakhir Dilihat</span>
              </div>
              <WadahDaftar>
                {recents.map((r) => (
                  <BarisDaftar
                    key={r.name}
                    as={Link}
                    to={`/command/${r.category}/${r.name}`}
                    interactive
                    trailing={<LencanaBaris>{r.category}</LencanaBaris>}
                  >
                    <span className="ds-list-title font-mono">.{r.name}</span>
                  </BarisDaftar>
                ))}
              </WadahDaftar>
            </div>
          )}
        </section>
      )}

      <section>
        <KepalaBagian
          label="Jelajahi"
          title="Kategori Perintah"
          description="Pilih kategori untuk melihat seluruh perintah beserta spesifikasinya."
          actions={<LencanaBaris tone="primary">{categories.length} Kategori</LencanaBaris>}
        />

        {loading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="ds-card h-28 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="ds-card group flex flex-col justify-between p-3.5 transition-colors hover:border-primary/45 sm:p-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[var(--ds-radius-control)] border border-border bg-muted">
                      {getCategoryIcon(cat.id)}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold capitalize text-foreground group-hover:text-primary">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[11px] text-muted-foreground">
                  <span>/{cat.id}</span>
                  <span className="font-semibold text-primary">Buka</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
