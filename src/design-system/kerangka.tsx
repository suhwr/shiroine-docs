import type { ReactNode, ElementType, HTMLAttributes } from "react";
import { cn, KELAS, awalanBagian, labelCakupan } from "./token";

/** SlotFooter — kaki halaman di alur dokumen (bukan fixed overlay). */
export function SlotFooter({
  children,
  className = "",
  ...rest
}: HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn(KELAS.footerSlot, className)} {...rest}>
      {children}
    </footer>
  );
}

interface KepalaAtasProps {
  meta?: string;
  scope?: string;
  entity?: string;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  size?: "default" | "hero";
  className?: string;
  children?: ReactNode;
}

/** KepalaAtas — kepala halaman/section kanonik dengan strip meta horizontal. */
export function KepalaAtas({
  meta,
  scope,
  entity,
  title,
  description,
  actions,
  size = "default",
  className = "",
  children,
}: KepalaAtasProps) {
  const isHero = size === "hero";
  const metaText = meta ? awalanBagian(meta) : "";
  const scopeText = labelCakupan(scope);
  return (
    <header className={cn(KELAS.header, className)}>
      <div className={KELAS.headerMain}>
        {metaText || scopeText || entity ? (
          <div className="ds-header-meta-row">
            {metaText ? <p className={KELAS.headerMeta}>{metaText}</p> : null}
            {scopeText ? (
              <span className={KELAS.scopeBadge} title="Peran / cakupan akses">
                {scopeText}
              </span>
            ) : null}
            {entity ? (
              <span className={KELAS.headerEntity} title={entity}>
                {entity}
              </span>
            ) : null}
          </div>
        ) : null}
        {title ? (
          <h1 className={cn(KELAS.headerTitle, isHero && "ds-header-title--hero")}>
            {title}
          </h1>
        ) : null}
        {description ? (
          <p className={KELAS.headerDescription}>{description}</p>
        ) : null}
        {children}
      </div>
      {actions ? <div className={KELAS.headerActions}>{actions}</div> : null}
    </header>
  );
}

interface KerangkaHalamanProps {
  children: ReactNode;
  className?: string;
  mainClassName?: string;
  containerClassName?: string;
  maxWidth?: "narrow" | "medium" | "wide" | "full";
  container?: boolean;
  as?: ElementType;
}

/** KerangkaHalaman — kerangka tunggal halaman: wrapper flex, main, container. */
export function KerangkaHalaman({
  children,
  className = "",
  mainClassName = "",
  containerClassName = "",
  maxWidth = "wide",
  container = true,
  as: MainTag = "main",
}: KerangkaHalamanProps) {
  const maxWidthClass =
    maxWidth === "narrow"
      ? "ds-container--narrow"
      : maxWidth === "medium"
        ? "ds-container--medium"
        : maxWidth === "full"
          ? "ds-container--full"
          : "";
  const body = container ? (
    <div className={cn(KELAS.container, maxWidthClass, containerClassName)}>
      {children}
    </div>
  ) : (
    children
  );
  return (
    <div className={cn(KELAS.page, className)}>
      <MainTag className={cn(KELAS.pageMain, mainClassName)}>{body}</MainTag>
    </div>
  );
}

interface KepalaBagianProps {
  label?: string;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Kepala bagian dengan strip horizontal untuk sub-bagian di dalam halaman. */
export function KepalaBagian({
  label,
  title,
  description,
  actions,
  className = "",
}: KepalaBagianProps) {
  return (
    <div className={cn("ds-list-section", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          {label ? (
            <p className="ds-header-meta mb-1">{awalanBagian(label)}</p>
          ) : null}
          {title ? <h2 className={KELAS.listSectionTitle}>{title}</h2> : null}
          {description ? (
            <p className="text-xs text-muted-foreground sm:text-sm">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="ds-header-actions">{actions}</div> : null}
      </div>
    </div>
  );
}
