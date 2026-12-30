import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Maximize2, Minimize2 } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

type PlyType = '3-ply' | '5-ply' | '7-ply' | 'e-flute';

interface PlyLayer {
  kind: 'liner' | 'flute';
  label: string;
  color: string;
  freq?: number;
}

const PLY_DATA: Record<
  PlyType,
  { name: string; subtitle: string; layersCount: string; bestFor: string; layers: PlyLayer[] }
> = {
  '3-ply': {
    name: '3-Ply (Single Wall)',
    subtitle: '2 Kraft Liners + 1 Fluted Medium',
    layersCount: '3 Layers',
    bestFor: 'Lightweight retail, FMCG inner cartons, garments, and courier dispatch.',
    layers: [
      { kind: 'liner', label: 'Outer Kraft Liner', color: '#C59B6D' },
      { kind: 'flute', label: 'Fluted Medium', color: '#A85D2B', freq: 10 },
      { kind: 'liner', label: 'Inner Kraft Liner', color: '#B3895B' },
    ],
  },
  '5-ply': {
    name: '5-Ply (Double Wall)',
    subtitle: '3 Kraft Liners + 2 Fluted Mediums',
    layersCount: '5 Layers',
    bestFor: 'Industrial transit, automotive spares, lubricants, dairy bulk shippers.',
    layers: [
      { kind: 'liner', label: 'Outer Kraft Liner', color: '#C59B6D' },
      { kind: 'flute', label: 'Upper Fluted Medium', color: '#A85D2B', freq: 12 },
      { kind: 'liner', label: 'Center Divider Liner', color: '#B89166' },
      { kind: 'flute', label: 'Lower Fluted Medium', color: '#8F4D22', freq: 9 },
      { kind: 'liner', label: 'Inner Kraft Liner', color: '#A98155' },
    ],
  },
  '7-ply': {
    name: '7-Ply (Triple Wall)',
    subtitle: '4 Kraft Liners + 3 Fluted Mediums',
    layersCount: '7 Layers',
    bestFor: 'Heavy engineering assemblies, steel parts, export loads & palletised cargo.',
    layers: [
      { kind: 'liner', label: 'Outer Liner', color: '#C59B6D' },
      { kind: 'flute', label: 'Flute Layer 1', color: '#A85D2B', freq: 13 },
      { kind: 'liner', label: 'Mid Liner 1', color: '#B89166' },
      { kind: 'flute', label: 'Flute Layer 2', color: '#8F4D22', freq: 10 },
      { kind: 'liner', label: 'Mid Liner 2', color: '#AE865B' },
      { kind: 'flute', label: 'Flute Layer 3', color: '#753D19', freq: 8 },
      { kind: 'liner', label: 'Inner Liner', color: '#9D754B' },
    ],
  },
  'e-flute': {
    name: 'E-Flute (Fine Profile)',
    subtitle: 'Smooth Print Liner + Dense Fine Flute + Back Liner',
    layersCount: '3 Layers (Fine)',
    bestFor: 'Offset-printed retail cartons, D2C mailers, electronics & apparel boxes.',
    layers: [
      { kind: 'liner', label: 'Print-Grade Top Liner', color: '#E8E0D5' },
      { kind: 'flute', label: 'Fine Dense E-Flute', color: '#A85D2B', freq: 20 },
      { kind: 'liner', label: 'Back Kraft Liner', color: '#C59B6D' },
    ],
  },
};

function buildFlutePath(freq: number, width = 360, height = 22): string {
  const step = width / freq;
  let d = `M 0 ${height / 2}`;
  for (let i = 0; i < freq; i++) {
    const x1 = i * step + step * 0.25;
    const x2 = i * step + step * 0.5;
    const x3 = i * step + step * 0.75;
    const x4 = (i + 1) * step;
    d += ` Q ${x1} 2, ${x2} ${height / 2} Q ${x3} ${height - 2}, ${x4} ${height / 2}`;
  }
  return d;
}

export const PlyXRayInspector: React.FC = () => {
  const [selected, setSelected] = useState<PlyType>('5-ply');
  const [exploded, setExploded] = useState(true);
  const spec = PLY_DATA[selected];

  return (
    <div className="cad-grid-dark rounded-[4px] border border-[#C59B6D]/25 bg-[#1C1613] p-6 text-white sm:p-10">
      <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="type-label flex items-center gap-2 text-[#C59B6D]">
            <Layers className="h-4 w-4" />
            Interactive CAD Cross-Section · Ply X-Ray
          </p>
          <h3 className="type-product mt-2 text-white">{spec.name}</h3>
          <p className="mt-1 text-[15px] text-white/75">{spec.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(PLY_DATA) as PlyType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`rounded-[3px] px-3.5 py-2 font-tech text-[12px] uppercase tracking-[0.08em] transition-colors ${
                selected === key
                  ? 'bg-[#A85D2B] text-white'
                  : 'border border-white/20 text-white/75 hover:border-white/50 hover:text-white'
              }`}
            >
              {key}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className="ml-1 inline-flex items-center gap-1.5 rounded-[3px] border border-[#C59B6D]/50 px-3.5 py-2 font-tech text-[12px] uppercase tracking-[0.08em] text-[#C59B6D] hover:bg-[#C59B6D]/15"
          >
            {exploded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {exploded ? 'Compress' : 'Explode'}
          </button>
        </div>
      </div>

      {/* Interactive SVG Layer Stack */}
      <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="flex min-h-[290px] flex-col items-center justify-center rounded-[3px] bg-black/25 p-8 lg:col-span-7">
          <div className="flex w-full max-w-[420px] flex-col items-center">
            {spec.layers.map((layer, idx) => (
              <motion.div
                key={`${selected}-${idx}`}
                initial={{ opacity: 0.7, y: 0 }}
                animate={{
                  opacity: 1,
                  marginTop: idx === 0 ? 0 : exploded ? 16 : 0,
                  marginBottom: exploded ? 2 : 0,
                }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="relative flex w-full items-center gap-4"
              >
                <div className="flex-1">
                  {layer.kind === 'liner' ? (
                    <div
                      style={{ backgroundColor: layer.color }}
                      className="h-3 w-full rounded-[1px] shadow-sm"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 360 22"
                      preserveAspectRatio="none"
                      className="h-[22px] w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d={buildFlutePath(layer.freq || 10)}
                        fill="none"
                        stroke={layer.color}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </div>
                <span className="hidden w-36 shrink-0 font-tech text-[10.5px] uppercase tracking-[0.06em] text-white/75 sm:block">
                  {layer.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#C59B6D]">
              Structure Classification
            </p>
            <p className="mt-1 font-display text-[22px] font-semibold text-white">
              {spec.layersCount}
            </p>
          </div>
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#C59B6D]">
              Typical Industrial Role
            </p>
            <p className="mt-1 text-[15.5px] leading-relaxed text-white/85">{spec.bestFor}</p>
          </div>
          <p className="border-t border-white/15 pt-4 text-[12.5px] text-white/60">
            Schematic structural diagram illustrating liner-to-flute anatomy only. Exact board
            grades and GSM specs are finalized during engineering consultation.
          </p>
        </div>
      </div>
    </div>
  );
};
