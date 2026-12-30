import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Info } from 'lucide-react';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';

const WEIGHT_OPTIONS = ['Light (Retail / Small)', 'Medium (Distribution)', 'Heavy (Industrial / Export)'] as const;
const STORAGE_OPTIONS = ['Standard Dry', 'Humid / Coastal', 'Cold Chain / Freezer'] as const;
const PRINT_OPTIONS = ['Plain / Flexo ID', 'High-Detail Retail Print', 'Luxury Presentation'] as const;

export const PackagingSelectionGuide: React.FC = () => {
  const { openQuickEnquiry } = useEnquiryTray();
  const [weight, setWeight] = useState<(typeof WEIGHT_OPTIONS)[number]>('Medium (Distribution)');
  const [storage, setStorage] = useState<(typeof STORAGE_OPTIONS)[number]>('Standard Dry');
  const [print, setPrint] = useState<(typeof PRINT_OPTIONS)[number]>('Plain / Flexo ID');

  const recommendations = useMemo(() => {
    const list: { name: string; slug: string; reason: string }[] = [];

    if (print === 'Luxury Presentation') {
      list.push({
        name: 'Rigid Board Boxes',
        slug: 'rigid-board-boxes',
        reason: 'Architectural set-up rigidity with foil, emboss, and wrapped presentation appeal.',
      });
      list.push({
        name: 'Watch Boxes / Gift Boxes',
        slug: 'watch-boxes',
        reason: 'Custom mitered corners and snug interior cavities for high-value items.',
      });
    } else if (print === 'High-Detail Retail Print') {
      list.push({
        name: weight === 'Light (Retail / Small)' ? 'Printed Duplex Boxes' : 'Laminated Corrugated Boxes',
        slug: weight === 'Light (Retail / Small)' ? 'printed-duplex-boxes' : 'laminated-corrugated-boxes',
        reason: 'Multi-colour offset print clarity suited directly for shelf-ready presentation.',
      });
      list.push({
        name: 'Printed E-Flute Boxes',
        slug: 'printed-e-flute-boxes',
        reason: 'Compact fine-flute structure resisting retail corner dents.',
      });
    } else if (weight === 'Heavy (Industrial / Export)') {
      list.push({
        name: '7-Ply Corrugated Boxes',
        slug: '7-ply-corrugated-boxes',
        reason: 'Triple-wall construction supporting heavy assemblies and long-haul stacks.',
      });
      list.push({
        name: 'Bulk Carton Boxes',
        slug: 'bulk-carton-boxes',
        reason: 'Pallet-matched industrial master packs for streamlined factory dispatch.',
      });
    } else if (weight === 'Medium (Distribution)') {
      list.push({
        name: '5-Ply Corrugated Boxes',
        slug: '5-ply-corrugated-boxes',
        reason: 'Double-wall stacking durability produced on automatic 5-ply board lines.',
      });
    } else {
      list.push({
        name: '3-Ply Corrugated Boxes',
        slug: '3-ply-corrugated-boxes',
        reason: 'Efficient single-wall corrugated protection for lightweight dispatch.',
      });
    }

    if (storage === 'Cold Chain / Freezer') {
      list.push({
        name: 'Ice Cream Boxes',
        slug: 'ice-cream-boxes',
        reason: 'Engineered for refrigerated dairy and frozen food distribution requirements.',
      });
    } else if (storage === 'Humid / Coastal') {
      list.push({
        name: 'Laminated Corrugated Boxes',
        slug: 'laminated-corrugated-boxes',
        reason: 'Protective exterior lamination adds surface resistance in humid transit.',
      });
    }

    if (weight !== 'Light (Retail / Small)') {
      list.push({
        name: 'EPE Foam / Partition Trays',
        slug: 'epe-foam-packaging',
        reason: 'Internal cushioning isolates delicate parts against shock and abrasion.',
      });
    }

    return list.slice(0, 3);
  }, [weight, storage, print]);

  return (
    <div className="rounded-[4px] border border-[#E5DDD3] bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD3] pb-6 md:flex-row md:items-end">
        <div>
          <p className="type-label flex items-center gap-2 text-[#A85D2B]">
            <Compass className="h-4 w-4" />
            Interactive Advisory Tool
          </p>
          <h3 className="type-section mt-2 text-[#1C1613]">Packaging Selection Guide</h3>
        </div>
        <p className="max-w-md text-[14.5px] text-[#5A534D]">
          Filter by handling load, storage environment, and print finish for initial direction.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <p className="form-label">1. Weight &amp; Handling</p>
          <div className="space-y-2">
            {WEIGHT_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setWeight(opt)}
                className={`w-full rounded-[3px] border px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  weight === opt
                    ? 'border-[#1C1613] bg-[#1C1613] text-white'
                    : 'border-[#E5DDD3] bg-[#F7F4EF] text-[#1C1613] hover:border-[#A85D2B]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="form-label">2. Storage Conditions</p>
          <div className="space-y-2">
            {STORAGE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setStorage(opt)}
                className={`w-full rounded-[3px] border px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  storage === opt
                    ? 'border-[#1C1613] bg-[#1C1613] text-white'
                    : 'border-[#E5DDD3] bg-[#F7F4EF] text-[#1C1613] hover:border-[#A85D2B]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="form-label">3. Print &amp; Presentation</p>
          <div className="space-y-2">
            {PRINT_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setPrint(opt)}
                className={`w-full rounded-[3px] border px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  print === opt
                    ? 'border-[#1C1613] bg-[#1C1613] text-white'
                    : 'border-[#E5DDD3] bg-[#F7F4EF] text-[#1C1613] hover:border-[#A85D2B]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output Recommendations */}
      <div className="mt-10 border-t border-[#E5DDD3] pt-8">
        <p className="type-label text-[#A85D2B]">Suggested Starting Configurations</p>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {recommendations.map((rec) => (
            <div key={rec.slug} className="flex flex-col justify-between border border-[#E5DDD3] bg-[#F7F4EF] p-5">
              <div>
                <h4 className="font-display text-[19px] font-semibold text-[#1C1613]">
                  {rec.name}
                </h4>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5A534D]">{rec.reason}</p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 pt-3">
                <Link
                  to={`/products/${rec.slug}`}
                  className="text-[13.5px] font-semibold text-[#1C1613] hover:text-[#A85D2B]"
                >
                  Inspect &rarr;
                </Link>
                <button
                  type="button"
                  onClick={() => openQuickEnquiry(rec.name, 'product')}
                  className="inline-flex items-center gap-1 rounded-[2px] bg-[#A85D2B] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#8F4D22]"
                >
                  Discuss
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2.5 text-[13px] text-[#5A534D]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A85D2B]" />
          <span>
            Recommendations are for initial guidance; final specifications are confirmed after
            technical evaluation by our engineering team.
          </span>
        </p>
      </div>
    </div>
  );
};
