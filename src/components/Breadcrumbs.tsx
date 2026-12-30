import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, dark = false }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition-colors ${
                  dark
                    ? 'text-platinum/75 hover:text-white'
                    : 'text-graphite-muted hover:text-mocha-deep'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? 'text-white' : 'text-mocha-deep'}>{item.label}</span>
            )}
            {!isLast && (
              <ChevronRight
                className={`h-3 w-3 ${dark ? 'text-platinum/40' : 'text-platinum-dark'}`}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
