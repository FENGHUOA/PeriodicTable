import type { ChemicalElement } from '../../types';

interface PropertyPanelProps {
  element: ChemicalElement;
}

function formatValue(value: number | null, unit: string): string {
  if (value === null || value === undefined) return '—';
  return `${value} ${unit}`;
}

export default function PropertyPanel({ element }: PropertyPanelProps) {
  const detail = element.detail;

  return (
    <div className="space-y-4">
      <div className="glass-card p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
          <i className="fa-solid fa-bolt text-[var(--neon-purple)]" />
          电子排布
        </h2>
        <p className="font-mono text-sm text-[var(--neon-cyan)] bg-black/25 rounded-lg px-4 py-3 border border-white/5 break-all">
          {element.electronConfiguration}
        </p>
        <p className="mt-3 text-sm text-secondary-custom">
          价电子数：{element.valenceElectrons === null ? '—' : element.valenceElectrons}
          ，最外层电子数：{element.valenceElectrons === null ? '—' : element.valenceElectrons}
        </p>
        <div className="mt-2 flex items-start justify-between gap-4 text-sm">
          <span className="text-secondary-custom shrink-0">常见化合价</span>
          <span className="font-medium text-right flex flex-wrap gap-1.5 justify-end">
            {detail && detail.commonOxidationStates.length > 0
              ? detail.commonOxidationStates.map((state, stateIndex) => (
                  <span
                    key={stateIndex}
                    className="px-2 py-0.5 rounded-md text-xs border border-[var(--neon-purple)]/40 bg-[var(--neon-purple)]/10 text-[var(--neon-purple)]"
                  >
                    {state}
                  </span>
                ))
              : '—'}
          </span>
        </div>
      </div>

      <div className="glass-card p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
          <i className="fa-solid fa-temperature-half text-[var(--neon-magenta)]" />
          物理性质
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg bg-white/5 border border-white/8 px-3 py-3 text-center">
            <p className="text-xs text-secondary-custom">熔点</p>
            <p className="mt-1 text-sm font-semibold">
              {formatValue(detail?.meltingPoint ?? null, '°C')}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/8 px-3 py-3 text-center">
            <p className="text-xs text-secondary-custom">沸点</p>
            <p className="mt-1 text-sm font-semibold">
              {formatValue(detail?.boilingPoint ?? null, '°C')}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/8 px-3 py-3 text-center">
            <p className="text-xs text-secondary-custom">密度</p>
            <p className="mt-1 text-sm font-semibold">
              {formatValue(detail?.density ?? null, 'g/cm³')}
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
          <i className="fa-solid fa-flask text-[var(--neon-green)]" />
          化学性质
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-white/5 border border-white/8 px-3 py-3 text-center">
            <p className="text-xs text-secondary-custom">电负性</p>
            <p className="mt-1 text-sm font-semibold">
              {detail?.electronegativity ?? '—'}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/8 px-3 py-3 text-center">
            <p className="text-xs text-secondary-custom">第一电离能</p>
            <p className="mt-1 text-sm font-semibold">
              {formatValue(detail?.firstIonizationEnergy ?? null, 'kJ/mol')}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-secondary-custom">
          {detail?.description ?? ''}
        </p>
        {detail && detail.keyReactions && detail.keyReactions.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-secondary-custom mb-2 flex items-center gap-1.5">
              <i className="fa-solid fa-code text-[10px] text-[var(--neon-green)]" />
              核心化学反应
            </p>
            <div className="space-y-2">
              {detail.keyReactions.map((reaction, reactionIndex) => (
                <div
                  key={reactionIndex}
                  className="flex items-center gap-3 rounded-md bg-black/35 border border-[var(--neon-green)]/20 px-3 py-2.5"
                >
                  <span className="text-[var(--neon-green)] text-xs shrink-0">
                    <i className="fa-solid fa-chevron-right" />
                  </span>
                  <code className="font-mono text-sm text-[var(--text-primary)] break-all">
                    {reaction}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
