import { CheckCircle2, XCircle, Terminal, Shield, MessageSquare, Sliders } from 'lucide-react';
import { LencanaBaris } from '../../design-system';

interface ArgumentsBuilderProps {
  details: {
    args?: Record<string, { id?: string; en?: string } | string>;
    chatTypes?: Record<string, boolean | undefined>;
    permissions?: Record<string, boolean | undefined>;
    [key: string]: unknown;
  };
}

export function ArgumentsBuilder({ details }: ArgumentsBuilderProps) {
  const booleanKeys = Object.keys(details).filter(
    (k) => typeof details[k] === 'boolean' && !['success', 'status'].includes(k),
  );
  const chatTypes = Object.keys(details.chatTypes || {}).filter((k) => details.chatTypes?.[k]);
  const permissions = Object.keys(details.permissions || {}).filter(
    (k) => details.permissions?.[k],
  );
  const args = details.args || {};
  const hasArgs = Object.keys(args).length > 0;

  return (
    <div className="space-y-4">
      {hasArgs ? (
        <div className="space-y-2">
          <div className="ds-section-label">
            <Terminal className="h-3.5 w-3.5 text-primary" />
            <span>Format Parameter</span>
          </div>
          <div className="space-y-2 rounded-[var(--ds-radius-control)] border border-border bg-muted/35 p-2.5">
            <p className="text-[11px] text-muted-foreground">
              Gunakan parameter berikut setelah nama perintah (contoh:{' '}
              <code className="ds-code">.command --param</code>):
            </p>
            <div className="divide-y divide-border/60">
              {Object.entries(args).map(([argName, argVal]) => {
                const descText =
                  typeof argVal === 'object' && argVal !== null
                    ? argVal.id || argVal.en || JSON.stringify(argVal)
                    : String(argVal);
                return (
                  <div
                    key={argName}
                    className="flex flex-col gap-1 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-2.5"
                  >
                    <code className="w-fit shrink-0 rounded border border-primary/20 bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {argName}
                    </code>
                    <span className="text-xs leading-relaxed text-foreground/90">{descText}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {permissions.length > 0 ? (
        <div className="space-y-2">
          <div className="ds-section-label">
            <Shield className="h-3.5 w-3.5 text-warning" />
            <span>Izin Diperlukan</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {permissions.map((p) => (
              <LencanaBaris key={p} tone="warning" className="font-mono uppercase">
                {p.replace(/_/g, ' ')}
              </LencanaBaris>
            ))}
          </div>
        </div>
      ) : null}

      {chatTypes.length > 0 ? (
        <div className="space-y-2">
          <div className="ds-section-label">
            <MessageSquare className="h-3.5 w-3.5 text-primary" />
            <span>Lingkup Obrolan</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {chatTypes.map((ct) => (
              <LencanaBaris key={ct} className="font-mono capitalize">
                {ct}
              </LencanaBaris>
            ))}
          </div>
        </div>
      ) : null}

      {booleanKeys.length > 0 ? (
        <div className="space-y-2">
          <div className="ds-section-label">
            <Sliders className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Status Konfigurasi</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {booleanKeys.map((k) => {
              const val = Boolean(details[k]);
              return (
                <LencanaBaris key={k} tone={val ? 'success' : 'default'}>
                  {val ? (
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                  ) : (
                    <XCircle className="h-3 w-3 shrink-0" />
                  )}
                  <span>{k.replace(/([A-Z])/g, ' $1').trim()}</span>
                </LencanaBaris>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
