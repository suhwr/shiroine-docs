/**
 * Shiroine Design System — Single Source of Truth untuk token visual & tata letak.
 * Semua halaman wajib mengambil nilai dari sini (atau kelas CSS `ds-*` yang
 * dibangkitkan dari token ini), bukan mendefinisikan ulang angka lokal.
 */
export const TOKEN = Object.freeze({
  spacing: Object.freeze({
    xs: "0.25rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    "2xl": "2rem",
  }),
  radius: Object.freeze({
    control: "0.4375rem",
    card: "0.625rem",
    shell: "0.625rem",
    pill: "9999px",
  }),
  zIndex: Object.freeze({
    base: 0,
    sticky: 20,
    sidebar: 30,
    footer: 40,
    header: 50,
    overlay: 50,
    modal: 60,
    toast: 100,
  }),
  breakpoints: Object.freeze({
    mobileMax: 639,
    tablet: 768,
    desktop: 1024,
    fixedSidebar: 1120,
  }),
  mobile: Object.freeze({
    maxWidth: "100%",
    containerPaddingX: "0.75rem",
    headerTitleSize: "1.25rem",
    headerTitleLineHeight: "1.15",
    headerDescriptionSize: "0.8125rem",
    listRowPaddingY: "0.625rem",
    listRowPaddingX: "0.75rem",
    listGap: "0.5rem",
    listFontSize: "0.875rem",
    listLineHeight: "1.45",
    listIconSize: "2rem",
    listTitleSize: "0.9375rem",
    listMetaSize: "0.75rem",
    toolbarControlHeight: "2.5rem",
    pageTopPadding: "1rem",
  }),
  desktop: Object.freeze({
    maxWidth: "1280px",
    containerPaddingX: "2rem",
    headerTitleSize: "1.75rem",
    listRowPaddingY: "0.75rem",
    listRowPaddingX: "1rem",
    listFontSize: "0.875rem",
  }),
  typography: Object.freeze({
    xs: "0.75rem",
    sm: "0.8125rem",
    base: "0.875rem",
    md: "1rem",
    lg: "1.25rem",
    xl: "1.5rem",
    "2xl": "1.875rem",
  }),
  footer: Object.freeze({
    cssVar: "--slot-footer-height",
    safeArea: "env(safe-area-inset-bottom, 0px)",
  }),
});

export const KELAS = Object.freeze({
  shell: "app-shell",
  shellContent: "app-shell-content",
  shellWithSidebar: "app-shell--with-sidebar",
  page: "ds-page",
  pageMain: "ds-page-main",
  container: "ds-container",
  header: "ds-header",
  headerTop: "ds-header-top",
  headerMetaWrap: "ds-header-meta-wrap",
  headerMeta: "ds-header-meta",
  headerMain: "ds-header-main",
  headerActions: "ds-header-actions",
  headerTitle: "ds-header-title",
  headerDescription: "ds-header-description",
  headerEntity: "ds-header-entity",
  scopeBadge: "ds-scope-badge",
  list: "ds-list",
  listRow: "ds-list-row",
  listRowInteractive: "ds-list-row--interactive",
  listSection: "ds-list-section",
  listSectionTitle: "ds-list-section-title",
  toolbar: "ds-toolbar",
  footerSlot: "ds-slot-footer",
});

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function awalanBagian(label?: string) {
  return String(label ?? "")
    .trim()
    .replace(/^-+\s*/, "")
    .trim();
}

export function labelCakupan(scope?: string) {
  const bersih = String(scope ?? "").trim();
  if (!bersih) return "";
  return bersih.charAt(0).toUpperCase() + bersih.slice(1);
}

export default TOKEN;
