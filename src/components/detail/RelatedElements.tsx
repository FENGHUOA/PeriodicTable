import { Link } from 'react-router-dom';
import type { ChemicalElement } from '../../types';
import { CATEGORY_META } from '../../constants/categories';

interface RelatedElementsProps {
  title: string;
  icon: string;
  accentColor: string;
  elements: ChemicalElement[];
}

export function RelatedElementChips({ title, icon, accentColor, elements }: RelatedElementsProps) {
  return (
    <div className="glass-card p-5">
      <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
        <i className={`${icon}`} style={{ color: accentColor }} />
        {title}
      </h2>
      {elements.length === 0 ? (
        <p className="text-sm text-secondary-custom">暂无数据</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {elements.map((element) => {
            const categoryMeta = CATEGORY_META[element.category];
            return (
              <Link
                key={element.id}
                to={`/element/${element.id}`}
                className="group flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span
                  className="text-sm font-bold"
                  style={{ color: categoryMeta.color }}
                >
                  {element.symbol}
                </span>
                <span className="text-xs text-secondary-custom group-hover:text-[var(--text-primary)] transition-colors">
                  {element.nameCn}
                </span>
                <span className="text-[10px] text-secondary-custom opacity-60">
                  {element.atomicNumber}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface RelatedCompoundsProps {
  compounds: { name: string; formula: string; note: string }[];
}

export function RelatedCompounds({ compounds }: RelatedCompoundsProps) {
  return (
    <div className="glass-card p-5">
      <h2 className="flex items-center gap-2 text-base font-semibold mb-3">
        <i className="fa-solid fa-vial text-[var(--neon-magenta)]" />
        相关化合物
      </h2>
      {compounds.length === 0 ? (
        <p className="text-sm text-secondary-custom">暂无数据</p>
      ) : (
        <div className="space-y-2">
          {compounds.map((compound, compoundIndex) => (
            <div
              key={compoundIndex}
              className="flex items-start gap-3 rounded-lg bg-white/5 border border-white/8 px-3 py-2.5"
            >
              <span className="font-mono text-sm text-[var(--neon-cyan)] shrink-0 min-w-[72px]">
                {compound.formula}
              </span>
              <div>
                <p className="text-sm text-[var(--text-primary)]">{compound.name}</p>
                <p className="text-xs text-secondary-custom mt-0.5">{compound.note}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
