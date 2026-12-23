import { useMemo, useState } from 'react';
import type { ChemicalElement } from '../../types';

interface ElectronVisualizationProps {
  element: ChemicalElement;
}

const NOBLE_CORE_SHELLS: Record<string, number[]> = {
  '[He]': [2],
  '[Ne]': [2, 8],
  '[Ar]': [2, 8, 8],
  '[Kr]': [2, 8, 18, 8],
  '[Xe]': [2, 8, 18, 18, 8],
  '[Rn]': [2, 8, 18, 32, 18, 8],
};

function parseElectronShells(configuration: string): number[] {
  const shells: number[] = [];
  const tokens = configuration.trim().split(/\s+/);
  for (const token of tokens) {
    if (token.startsWith('[')) {
      const coreShells = NOBLE_CORE_SHELLS[token];
      if (coreShells) {
        coreShells.forEach((count, index) => {
          shells[index] = (shells[index] ?? 0) + count;
        });
      }
      continue;
    }
    const orbitalMatch = token.match(/^(\d)[spdf](\d+)$/);
    if (orbitalMatch) {
      const shellIndex = Number(orbitalMatch[1]) - 1;
      shells[shellIndex] = (shells[shellIndex] ?? 0) + Number(orbitalMatch[2]);
    }
  }
  let lastOccupiedShell = shells.length - 1;
  while (lastOccupiedShell >= 0 && !shells[lastOccupiedShell]) {
    lastOccupiedShell -= 1;
  }
  return shells.slice(0, lastOccupiedShell + 1).map((count) => count ?? 0);
}

const SHELL_COLORS = ['#4cc9f0', '#39ff88', '#b388ff', '#ff5c8a', '#ffd166', '#5e8bff', '#e879f9'];

function Atom2DView({ shells }: { shells: number[] }) {
  const center = 160;
  const nucleusRadius = 16;
  const firstOrbitRadius = 34;
  const orbitStep = shells.length > 5 ? 18 : 22;

  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-[320px] mx-auto block">
      <defs>
        <radialGradient id="nucleus-gradient" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#4cc9f0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#b388ff" stopOpacity="0.6" />
        </radialGradient>
        <filter id="electron-glow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {shells.map((electronCount, shellIndex) => {
        const orbitRadius = firstOrbitRadius + shellIndex * orbitStep;
        const color = SHELL_COLORS[shellIndex % SHELL_COLORS.length];
        const rotationDuration = 10 + shellIndex * 6;
        return (
          <g key={shellIndex}>
            <circle
              cx={center}
              cy={center}
              r={orbitRadius}
              fill="none"
              stroke={color}
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <g
              className="ev-orbit-spin"
              style={{
                transformOrigin: `${center}px ${center}px`,
                animationDuration: `${rotationDuration}s`,
                animationDirection: shellIndex % 2 === 0 ? 'normal' : 'reverse',
              }}
            >
              {Array.from({ length: electronCount }, (_, electronIndex) => {
                const angle = (electronIndex / electronCount) * Math.PI * 2;
                const electronX = center + orbitRadius * Math.cos(angle);
                const electronY = center + orbitRadius * Math.sin(angle);
                return (
                  <circle
                    key={electronIndex}
                    cx={electronX}
                    cy={electronY}
                    r="3.2"
                    fill={color}
                    filter="url(#electron-glow)"
                  />
                );
              })}
            </g>
          </g>
        );
      })}

      <circle cx={center} cy={center} r={nucleusRadius + 8} fill="#4cc9f0" opacity="0.12" />
      <circle cx={center} cy={center} r={nucleusRadius} fill="url(#nucleus-gradient)" />
    </svg>
  );
}

function ElectronCloud3DView({ shells }: { shells: number[] }) {
  return (
    <div className="ev-3d-stage mx-auto" style={{ perspective: '640px' }}>
      <div className="ev-3d-scene">
        {shells.map((electronCount, shellIndex) => {
          const color = SHELL_COLORS[shellIndex % SHELL_COLORS.length];
          const sphereSize = 70 + shellIndex * 42;
          const spinDuration = 9 + shellIndex * 5;
          const cloudOpacity = Math.min(0.5, 0.16 + electronCount * 0.012);
          return (
            <div
              key={shellIndex}
              className="ev-cloud-shell"
              style={{
                width: `${sphereSize}px`,
                height: `${sphereSize}px`,
                animationDuration: `${spinDuration}s`,
                animationDirection: shellIndex % 2 === 0 ? 'normal' : 'reverse',
                background: `radial-gradient(circle at 32% 30%, ${color}55 0%, ${color}22 38%, transparent 72%)`,
                boxShadow: `0 0 24px ${color}33, inset 0 0 28px ${color}22`,
                border: `1px solid ${color}30`,
                opacity: cloudOpacity + 0.35,
                filter: `blur(${shellIndex === 0 ? 1 : 2}px)`,
                transform: `rotate3d(1, ${0.4 + shellIndex * 0.25}, ${0.2 + shellIndex * 0.15}, ${shellIndex * 24}deg)`,
              }}
            />
          );
        })}
        <div className="ev-cloud-core" />
      </div>
    </div>
  );
}

export default function ElectronVisualization({ element }: ElectronVisualizationProps) {
  const [activeTab, setActiveTab] = useState<'2d' | '3d'>('2d');

  const shells = useMemo(
    () => parseElectronShells(element.electronConfiguration),
    [element.electronConfiguration]
  );

  if (shells.length === 0) {
    return null;
  }

  return (
    <div className="glass-card p-5">
      <style>{`
        @keyframes ev-orbit-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .ev-orbit-spin {
          animation-name: ev-orbit-rotate;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes ev-cloud-rotate {
          from { transform: rotate3d(1, 0.6, 0.3, 0deg); }
          to { transform: rotate3d(1, 0.6, 0.3, 360deg); }
        }
        .ev-3d-stage {
          width: 100%;
          max-width: 320px;
          height: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ev-3d-scene {
          position: relative;
          width: 240px;
          height: 240px;
          transform-style: preserve-3d;
        }
        .ev-cloud-shell {
          position: absolute;
          top: 50%;
          left: 50%;
          margin-top: -1px;
          margin-left: -1px;
          translate: -50% -50%;
          border-radius: 50%;
          animation-name: ev-cloud-rotate;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          transform-style: preserve-3d;
          pointer-events: none;
        }
        .ev-cloud-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 26px;
          height: 26px;
          translate: -50% -50%;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 32%, #ffffff 0%, #4cc9f0 45%, #b388ff 100%);
          box-shadow: 0 0 22px rgba(76, 201, 240, 0.7), 0 0 48px rgba(179, 136, 255, 0.35);
        }
      `}</style>

      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <i className="fa-solid fa-circle-radiation text-[var(--neon-cyan)]" />
          电子可视化
        </h2>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-black/25 border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('2d')}
            className={`px-3 py-1.5 rounded-md text-xs transition-all duration-200 ${
              activeTab === '2d'
                ? 'bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/40'
                : 'text-secondary-custom border border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            2D 原子结构
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`px-3 py-1.5 rounded-md text-xs transition-all duration-200 ${
              activeTab === '3d'
                ? 'bg-[var(--neon-purple)]/15 text-[var(--neon-purple)] border border-[var(--neon-purple)]/40'
                : 'text-secondary-custom border border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            3D 电子云
          </button>
        </div>
      </div>

      <div className="rounded-lg bg-black/20 border border-white/5 px-3 py-4">
        {activeTab === '2d' ? (
          <Atom2DView shells={shells} />
        ) : (
          <ElectronCloud3DView shells={shells} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-secondary-custom">
        {shells.map((electronCount, shellIndex) => (
          <span key={shellIndex} className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{
                backgroundColor: SHELL_COLORS[shellIndex % SHELL_COLORS.length],
                boxShadow: `0 0 6px ${SHELL_COLORS[shellIndex % SHELL_COLORS.length]}`,
              }}
            />
            第 {shellIndex + 1} 层 · {electronCount} 电子
          </span>
        ))}
      </div>
    </div>
  );
}
