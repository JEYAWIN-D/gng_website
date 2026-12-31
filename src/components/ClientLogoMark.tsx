import React from 'react';
import type { ClientProfile } from '@/data/clientsData';

interface ClientLogoMarkProps {
  client: ClientProfile;
  light?: boolean;
}

/**
 * Distinct typographic & architectural brand lockup for each client box.
 * Automatically renders official PNG/SVG/WebP asset whenever client.logoUrl
 * is supplied under public/assets/logos/.
 */
const ACCENT_STYLES: Record<
  ClientProfile['category'],
  { bg: string; fg: string; ring: string }
> = {
  'Automotive & Mobility': { bg: '#1C1613', fg: '#C59B6D', ring: '#A85D2B' },
  'Pharmaceuticals & Healthcare': { bg: '#2C423F', fg: '#E8F0EE', ring: '#6F938D' },
  'Food & Beverages': { bg: '#7A3E24', fg: '#FCEEE6', ring: '#C59B6D' },
  'Dairy & Agro': { bg: '#3E4F3D', fg: '#EFF4EE', ring: '#8CA48A' },
  'Consumer & Apparel': { bg: '#46352D', fg: '#F7F4EF', ring: '#C59B6D' },
  'Industrial & Plastics': { bg: '#343A40', fg: '#E9ECEF', ring: '#989FA7' },
};

function getInitials(name: string): string {
  const clean = name
    .replace(/Private Limited|Pvt\.? Ltd\.?|Company Ltd\.?|Ltd\.?|India|\(India\)/gi, '')
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({ client, light = false }) => {
  if (client.logoUrl) {
    return (
      <img
        src={client.logoUrl}
        alt={`${client.name} official logo`}
        className="h-9 max-w-[160px] object-contain"
      />
    );
  }

  const tone = ACCENT_STYLES[client.category];
  const shortTitle = client.name
    .replace(/ Private Limited| Pvt\.? Ltd\.?| Company Ltd\.?| Ltd\.?| Co\. \(India\) Ltd\.?/gi, '')
    .trim();

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        style={{ backgroundColor: tone.bg, borderColor: tone.ring }}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border font-display text-[13px] font-bold tracking-[0.06em] shadow-sm"
      >
        <span style={{ color: tone.fg }}>{getInitials(client.name)}</span>
      </div>
      <div className="min-w-0 leading-tight">
        <p
          className={`truncate font-display text-[14.5px] font-bold tracking-[0.01em] ${
            light ? 'text-white' : 'text-[#1C1613]'
          }`}
        >
          {shortTitle}
        </p>
        <p
          className={`mt-0.5 truncate font-tech text-[9.5px] uppercase tracking-[0.12em] ${
            light ? 'text-[#C59B6D]' : 'text-[#5A534D]'
          }`}
        >
          {client.brandNote || client.category}
        </p>
      </div>
    </div>
  );
};
