import { Link } from 'react-router-dom';
import type { ChemicalElement } from '../../types';
import { CATEGORY_META } from '../../constants/categories';

interface ElementCardProps {
  element: ChemicalElement;
  compact?: boolean;
}

export default function ElementCard({ element, compact = false }: ElementCardProps) {
  const categoryMeta = CATEGORY_META[element.category];

  const tooltip = `${element.nameCn} ${element.name} · 原子序数 ${element.atomicNumber} · ${categoryMeta.label} · 相对原子质量 ${element.atomicMass}`;

  if (compact) {
    return (
      <Link
        to={`/element/${element.id}`}
        title={tooltip}
        className="group relative flex flex-col items-center justify-center rounded-lg border transition-all duration-200 hover:-translate-y-1 aspect-square"
        style={{
          borderColor: `${categoryMeta.color}40`,
          background: `linear-gradient(150deg, ${categoryMeta.color}1a, rgba(255,255,255,0.04))`,
          boxShadow: `0 0 0 rgba(0,0,0,0)`,
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.boxShadow = `0 0 16px ${categoryMeta.color}55`;
          event.currentTarget.style.borderColor = `${categoryMeta.color}aa`;
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.boxShadow = '0 0 0 rgba(0,0,0,0)';
          event.currentTarget.style.borderColor = `${categoryMeta.color}40`;
        }}
      >
        <span className="absolute top-0.5 left-1 text-[9px] text-secondary-custom">
          {element.atomicNumber}
        </span>
        <span
          className="text-base font-bold leading-tight mt-1"
          style={{ color: categoryMeta.color }}
        >
          {element.symbol}
        </span>
        <span className="text-[9px] text-[var(--text-primary)] opacity-80">
          {element.nameCn}
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={`/element/${element.id}`}
      title={tooltip}
      className="glass-card group flex flex-col p-4 transition-all duration-200 hover:-translate-y-1"
      onMouseEnter={(event) => {
        event.currentTarget.style.boxShadow = `0 8px 28px ${categoryMeta.color}33`;
        event.currentTarget.style.borderColor = `${categoryMeta.color}88`;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.boxShadow = '';
        event.currentTarget.style.borderColor = '';
      }}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs text-secondary-custom">{element.atomicNumber}</span>
        <span
          className="px-2 py-0.5 rounded-full text-[10px] border"
          style={{
            color: categoryMeta.color,
            borderColor: `${categoryMeta.color}55`,
            background: `${categoryMeta.color}12`,
          }}
        >
          {categoryMeta.label}
        </span>
      </div>
      <span
        className="mt-2 text-3xl font-bold self-center"
        style={{ color: categoryMeta.color, textShadow: `0 0 14px ${categoryMeta.color}55` }}
      >
        {element.symbol}
      </span>
      <div className="mt-2 text-center">
        <p className="text-sm font-medium text-[var(--text-primary)]">{element.nameCn}</p>
        <p className="text-[11px] text-secondary-custom">{element.name}</p>
        <p className="text-[11px] text-secondary-custom mt-1">{element.atomicMass}</p>
      </div>
    </Link>
  );
}
