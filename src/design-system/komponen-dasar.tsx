import type { ButtonHTMLAttributes, ElementType, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { cn, KELAS } from "./token";

/** WadahDaftar — satu-satunya wadah daftar resmi. */
interface WadahDaftarProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  as?: ElementType;
  role?: string;
  label?: string;
  loading?: boolean;
  loadingSlot?: ReactNode;
  empty?: boolean;
  emptySlot?: ReactNode;
}

export function WadahDaftar({
  children,
  className = "",
  as: Tag = "div",
  role = "list",
  label,
  loading = false,
  loadingSlot = null,
  empty = false,
  emptySlot = null,
  ...rest
}: WadahDaftarProps) {
  const ariaLabel = label || rest["aria-label"];
  return (
    <Tag
      role={role}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      className={cn(KELAS.list, className)}
      {...rest}
    >
      {loading ? loadingSlot : empty ? emptySlot : children}
    </Tag>
  );
}

interface BarisDaftarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  leading?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  children?: ReactNode;
  className?: string;
  interactive?: boolean;
  selected?: boolean;
  as?: ElementType;
  href?: string;
  to?: string;
  role?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

/** BarisDaftar — baris daftar padat responsif untuk ponsel & desktop. */
export function BarisDaftar({
  leading,
  title,
  subtitle,
  meta,
  trailing,
  children,
  className = "",
  interactive = false,
  selected = false,
  as: Tag = "div",
  onClick,
  href,
  role = "listitem",
  ...rest
}: BarisDaftarProps) {
  const Component = href ? "a" : Tag;
  const isButtonLike = interactive || Boolean(onClick);
  return (
    <Component
      role={role}
      href={href}
      onClick={onClick}
      className={cn(
        KELAS.listRow,
        isButtonLike && KELAS.listRowInteractive,
        selected && "ds-list-row--selected",
        className,
      )}
      {...rest}
    >
      {leading ? <div className="ds-list-leading">{leading}</div> : null}
      {children ? (
        <div className="ds-list-body">{children}</div>
      ) : (
        <div className="ds-list-body">
          {title ? <p className="ds-list-title">{title}</p> : null}
          {subtitle ? <p className="ds-list-subtitle">{subtitle}</p> : null}
          {meta ? <div className="ds-list-meta">{meta}</div> : null}
        </div>
      )}
      {trailing ? <div className="ds-list-trailing">{trailing}</div> : null}
    </Component>
  );
}

/** Lencana kecil untuk metadata/badge di dalam daftar atau kartu. */
export function LencanaBaris({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "primary" | "warning" | "danger" | "success";
  className?: string;
}) {
  const toneClass =
    tone === "primary"
      ? "border-primary/25 bg-primary/10 text-primary"
      : tone === "warning"
        ? "border-warning/25 bg-warning/10 text-warning"
        : tone === "danger"
          ? "border-destructive/25 bg-destructive/10 text-destructive"
          : tone === "success"
            ? "border-success/25 bg-success/10 text-success"
            : "border-border bg-muted text-muted-foreground";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0 text-[11px] font-semibold leading-4",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Tombol ringkas terpusat untuk seluruh halaman. */
interface TombolProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "soft";
  size?: "sm" | "md" | "icon" | "icon-sm";
}

export function Tombol({
  variant = "outline",
  size = "md",
  className = "",
  type = "button",
  ...rest
}: TombolProps) {
  const sizeClass =
    size === "sm"
      ? "ds-btn--sm"
      : size === "icon"
        ? "ds-btn--icon"
        : size === "icon-sm"
          ? "ds-btn--icon-sm"
          : "";
  return (
    <button
      type={type}
      className={cn("ds-btn", `ds-btn--${variant}`, sizeClass, className)}
      {...rest}
    />
  );
}

export default WadahDaftar;
