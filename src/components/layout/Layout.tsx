import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Moon, Sun, LayoutDashboard, Terminal, ExternalLink } from 'lucide-react';
import { SearchModal } from '../search/SearchModal';
import { KerangkaHalaman, SlotFooter, Tombol } from '../../design-system';
import { useKeyboardFooterGuard } from '../../hooks/use-keyboard-footer-guard';

export function Layout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      return (savedTheme as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  useKeyboardFooterGuard();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    const handleOpenSearch = () => setIsSearchOpen(true);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-search', handleOpenSearch);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-search', handleOpenSearch);
    };
  }, []);

  return (
    <div className="app-shell text-foreground selection:bg-primary/20 selection:text-primary">
      <header className="docs-header sticky top-0 z-50 w-full border-b border-border/70">
        <div className="ds-container flex h-14 items-center justify-between gap-2 sm:gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-[var(--ds-radius-control)] py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--ds-radius-control)] border border-border bg-surface text-primary">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Shiroine
              </span>
              <span className="rounded border border-primary/30 bg-primary/10 px-1.5 py-px font-mono text-[10px] font-semibold uppercase text-primary">
                Docs
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="hidden h-9 w-64 items-center justify-between gap-3 rounded-[var(--ds-radius-control)] border border-border bg-surface px-3 text-xs text-muted-foreground transition-colors hover:border-primary/45 md:flex lg:w-80"
            aria-label="Cari dokumentasi"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Cari perintah atau topik...</span>
            </span>
            <kbd className="inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Tombol
              variant="outline"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden"
              aria-label="Cari"
            >
              <Search className="h-4 w-4" />
            </Tombol>
            <a
              href="https://www.shiroine.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--outline"
            >
              <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="hidden sm:inline">Dashboard</span>
              <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
            </a>
            <Tombol
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label="Ganti tema tampilan"
              title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Tombol>
          </div>
        </div>
      </header>

      <div className="app-shell-content">
        <KerangkaHalaman maxWidth="wide">{children}</KerangkaHalaman>

        <SlotFooter>
          <div className="ds-container py-6 sm:py-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-semibold text-foreground">
                    Shiroine Bot
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · Dokumentasi & Registri Perintah
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Sistem dokumentasi otomasi dan panduan integrasi resmi untuk ekosistem Shiroine.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                <a
                  href="https://www.shiroine.com/"
                  className="transition-colors hover:text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Beranda
                </a>
                <a
                  href="https://www.shiroine.com/dashboard/tickets"
                  className="transition-colors hover:text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pusat Bantuan
                </a>
                <a
                  href="https://www.shiroine.com/terms-of-service"
                  className="transition-colors hover:text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ketentuan Layanan
                </a>
                <a
                  href="https://www.shiroine.com/privacy-policy"
                  className="transition-colors hover:text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kebijakan Privasi
                </a>
              </div>
            </div>
            <div className="mt-4 border-t border-border/60 pt-4 text-center text-[11px] text-muted-foreground">
              © 2026 Shiroine. Seluruh hak cipta dilindungi undang-undang.
            </div>
          </div>
        </SlotFooter>
      </div>

      {isSearchOpen ? <SearchModal onClose={() => setIsSearchOpen(false)} /> : null}
    </div>
  );
}
