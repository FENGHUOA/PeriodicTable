import type { ChemicalElement } from '../../types';
import { CATEGORY_META, STATE_LABELS } from '../../constants/categories';

interface OverviewCardProps {
  element: ChemicalElement;
}

export default function OverviewCard({ element }: OverviewCardProps) {
  const categoryMeta = CATEGORY_META[element.category];

  return (
    <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
      <div
        className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl flex flex-col items-center justify-center shrink-0 border"
        style={{
          borderColor: `${categoryMeta.color}55`,
          background: `linear-gradient(145deg, ${categoryMeta.color}1f, rgba(255,255,255,0.04))`,
          boxShadow: `0 0 32px ${categoryMeta.color}33, inset 0 1px 0 rgba(255,255,255,0.12)`,
        }}
      >
        <span className="absolute top-2 left-3 text-xs text-secondary-custom">
          {element.atomicNumber}
        </span>
        <span
          className="text-5xl md:text-6xl font-bold tracking-wide"
          style={{ color: categoryMeta.color, textShadow: `0 0 18px ${categoryMeta.color}66` }}
        >
          {element.symbol}
        </span>
        <span className="mt-1 text-sm text-[var(--text-primary)]">{element.nameCn}</span>
      </div>

      <div className="flex-1 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
            {element.nameCn}
          </h1>
          {element.pinyin && (
            <span
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm border border-[var(--neon-cyan)]/40 bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)]"
              title={`中文读音：${element.pinyin}`}
            >
              {element.pinyin}
            </span>
          )}
          <span className="text-lg text-secondary-custom">{element.name}</span>
          <span
            className="px-3 py-1 rounded-full text-xs font-medium border"
            style={{
              color: categoryMeta.color,
              borderColor: `${categoryMeta.color}66`,
              background: `${categoryMeta.color}14`,
            }}
          >
            {categoryMeta.label}
          </span>
        </div>
        <p className="mt-3 text-sm text-secondary-custom leading-relaxed max-w-2xl">
          {element.detail?.description ?? '暂无简介'}
        </p>
        <div className="mt-4 flex items-center justify-center md:justify-start gap-6 text-sm flex-wrap">
          <span>
            <span className="text-secondary-custom">相对原子质量 </span>
            <span className="font-semibold text-[var(--neon-cyan)]">{element.atomicMass}</span>
          </span>
          <span>
            <span className="text-secondary-custom">常温状态 </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {STATE_LABELS[element.state]}
            </span>
          </span>
          <span>
            <span className="text-secondary-custom">第 </span>
            <span className="font-semibold text-[var(--text-primary)]">{element.period}</span>
            <span className="text-secondary-custom"> 周期</span>
          </span>
        </div>
      </div>
    </div>
  );
}
