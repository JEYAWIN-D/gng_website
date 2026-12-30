import React from 'react';
import { Link } from 'react-router-dom';

const ROWS = [
  {
    name: '3-Ply Corrugated',
    slug: '3-ply-corrugated-boxes',
    layers: 'Single-wall (2 liners + 1 flute)',
    printability: 'Flexo or laminated top sheet',
    finishes: 'Natural kraft, 2-colour flexo, die-cut slots',
    applications: 'Light FMCG, garments, inner cartons',
  },
  {
    name: '5-Ply Corrugated',
    slug: '5-ply-corrugated-boxes',
    layers: 'Double-wall (3 liners + 2 flutes)',
    printability: 'Flexo or litho-laminated wrap',
    finishes: 'Two-colour lead-edge print, barrier coating options',
    applications: 'Automotive parts, lubricants, dairy & industrial freight',
  },
  {
    name: '7-Ply Corrugated',
    slug: '7-ply-corrugated-boxes',
    layers: 'Triple-wall (4 liners + 3 flutes)',
    printability: 'Industrial flexo & handling stencils',
    finishes: 'Heavy wire stitching, strapping guides',
    applications: 'Heavy engineering, steel hardware, export cargo',
  },
  {
    name: 'E-Flute Board',
    slug: 'e-flute-corrugated-boxes',
    layers: 'Fine single-wall flute profile',
    printability: 'High-clarity offset laminated surface',
    finishes: 'Matte/gloss lamination, UV drip-off, foiling',
    applications: 'Retail mailers, electronics kits, apparel boxes',
  },
  {
    name: 'Duplex Board',
    slug: 'printed-duplex-boxes',
    layers: 'Solid folding box board',
    printability: 'Multi-colour offset graphics',
    finishes: 'Lamination, spot UV, embossing, foil stamping',
    applications: 'FMCG, pharma outer cartons, dry foods',
  },
  {
    name: 'Rigid Board',
    slug: 'rigid-board-boxes',
    layers: 'High-density greyboard + wrap',
    printability: 'Specialty & offset wrapped sheets',
    finishes: 'Soft-touch matte, metallic foil, blind emboss',
    applications: 'Watches, luxury gifting, flagship electronics',
  },
];

export const ComparisonMatrix: React.FC = () => (
  <div id="comparison" className="scroll-mt-28 rounded-[4px] border border-[#E5DDD3] bg-white p-6 sm:p-10">
    <div className="mb-6">
      <p className="type-label text-[#A85D2B]">Qualitative Reference</p>
      <h3 className="type-section mt-2 text-[#1C1613]">Side-by-Side Structure Comparison</h3>
      <p className="mt-2 max-w-2xl text-[15px] text-[#5A534D]">
        Compare construction anatomy, print compatibility, and typical roles across core GNG
        Cartons formats. No fabricated numeric strength ratings are shown.
      </p>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-[#1C1613] font-tech text-[12px] uppercase tracking-[0.1em] text-[#1C1613]">
            <th className="py-4 pr-4">Structure</th>
            <th className="py-4 pr-4">Wall / Layer Makeup</th>
            <th className="py-4 pr-4">Printability</th>
            <th className="py-4 pr-4">Finish Compatibility</th>
            <th className="py-4">Typical Applications</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5DDD3] text-[14.5px]">
          {ROWS.map((row) => (
            <tr key={row.slug} className="transition-colors hover:bg-[#F7F4EF]">
              <td className="py-4 pr-4 font-display font-semibold text-[#1C1613]">
                <Link to={`/products/${row.slug}`} className="hover:text-[#A85D2B]">
                  {row.name}
                </Link>
              </td>
              <td className="py-4 pr-4 text-[#5A534D]">{row.layers}</td>
              <td className="py-4 pr-4 text-[#5A534D]">{row.printability}</td>
              <td className="py-4 pr-4 text-[#5A534D]">{row.finishes}</td>
              <td className="py-4 text-[#1C1613]">{row.applications}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
