import { useState, type ReactNode } from 'react';

interface AccordionSectionProps {
  title: string;
  icon?: string;
  accentColor?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export default function AccordionSection({
  title,
  icon,
  accentColor = 'var(--neon-cyan)',
  defaultOpen = true,
  children,
}: AccordionSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="glass-card overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/5 transition-colors duration-200"
      >
        <span className="flex items-center gap-3">
          {icon && <i className={`${icon} text-sm`} style={{ color: accentColor }} />}
          <span className="font-semibold text-base text-[var(--text-primary)]">{title}</span>
        </span>
        <i
          className={`fa-solid fa-chevron-down text-xs text-secondary-custom transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-sm leading-relaxed text-secondary-custom">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
