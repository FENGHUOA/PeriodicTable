import type { ChemicalElement } from '../../types';
import { CATEGORY_META, STATE_LABELS, BLOCK_LABELS } from '../../constants/categories';

interface BasicInfoPanelProps {
  element: ChemicalElement;
}

function InfoRow({ label, value }: { label: string; value: string | number | null }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-b-0">
      <span className="text-sm text-secondary-custom">{label}</span>
      <span className="text-sm font-medium text-[var(--text-primary)]">
        {value === null || value === undefined ? '—' : value}
      </span>
    </div>
  );
}

export default function BasicInfoPanel({ element }: BasicInfoPanelProps) {
  const categoryMeta = CATEGORY_META[element.category];
  const detail = element.detail;

  return (
    <div className="glass-card p-5">
      <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
        <i className="fa-solid fa-atom text-[var(--neon-cyan)]" />
        基础信息
      </h2>
      <InfoRow label="原子序数" value={element.atomicNumber} />
      <InfoRow label="元素符号" value={element.symbol} />
      <InfoRow label="英文名" value={element.name} />
      <InfoRow label="中文读音" value={element.pinyin || '—'} />
      <InfoRow label="相对原子质量" value={element.atomicMass} />
      <InfoRow label="周期" value={`第 ${element.period} 周期`} />
      <InfoRow
        label="族"
        value={
          element.category === 'lanthanide' || element.category === 'actinide'
            ? '镧系 / 锕系（ⅢB）'
            : element.group > 0
              ? `第 ${element.group} 族`
              : '—'
        }
      />
      <InfoRow label="分区" value={BLOCK_LABELS[element.block]} />
      <div className="flex items-center justify-between py-2.5">
        <span className="text-sm text-secondary-custom">类别</span>
        <span
          className="px-2.5 py-0.5 rounded-full text-xs border"
          style={{
            color: categoryMeta.color,
            borderColor: `${categoryMeta.color}66`,
            background: `${categoryMeta.color}14`,
          }}
        >
          {categoryMeta.label}
        </span>
      </div>
      <InfoRow label="常温状态" value={STATE_LABELS[element.state]} />
      {detail?.isotopes && detail.isotopes.length > 0 && (
        <div className="mt-3 rounded-lg bg-black/25 border border-white/8 p-3">
          <p className="text-xs text-secondary-custom mb-2.5 flex items-center gap-1.5">
            <i className="fa-solid fa-circle-nodes text-[10px] text-[var(--neon-cyan)]" />
            同位素信息
          </p>
          <div className="grid grid-cols-3 gap-2">
            {detail.isotopes.map((isotope) => (
              <div
                key={isotope.symbol}
                className="flex flex-col items-center text-center rounded-md bg-white/5 border border-white/8 px-1.5 py-2.5"
              >
                <span className="text-xs text-secondary-custom">{isotope.name}</span>
                <span className="mt-1 text-base font-bold text-[var(--neon-cyan)]">
                  {isotope.symbol}
                </span>
                <span className="mt-1 text-[10px] leading-snug text-secondary-custom">
                  {isotope.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
