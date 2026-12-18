import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
  ariaLabel?: string;
}

/** Tombol salin ringkas — menempel dekat teks target, bukan kolom terpisah. */
export function CopyButton({
  text,
  label,
  className = '',
  size = 'md',
  ariaLabel,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const isSmall = size === 'sm';

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!text) return;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.error('Gagal menyalin:', err);
    }
  };

  const iconSize = isSmall ? 13 : 14;
  const accessibleLabel = copied
    ? 'Tersalin!'
    : ariaLabel || (label ? `Salin ${label}` : 'Salin teks');

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className={`ds-btn ds-btn--outline ${
        label ? (isSmall ? 'ds-btn--sm' : '') : isSmall ? 'ds-btn--icon-sm' : 'ds-btn--icon'
      } ${copied ? '!border-success/50 !text-success' : ''} ${className}`}
    >
      {copied ? (
        <Check size={iconSize} className="shrink-0 text-success" />
      ) : (
        <Copy size={iconSize} className="shrink-0 text-muted-foreground" />
      )}
      {label ? <span>{copied ? 'Tersalin' : label}</span> : null}
    </button>
  );
}
