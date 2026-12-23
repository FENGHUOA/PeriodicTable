interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="glass-card relative max-w-xl mx-auto">
      <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-sm text-secondary-custom" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="搜索元素：符号 / 中文名 / 英文名 / 原子序数"
        className="w-full bg-transparent pl-11 pr-10 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-secondary-custom/60 focus:outline-none rounded-[14px]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondary-custom hover:text-[var(--neon-magenta)] transition-colors"
        >
          <i className="fa-solid fa-circle-xmark" />
        </button>
      )}
    </div>
  );
}
