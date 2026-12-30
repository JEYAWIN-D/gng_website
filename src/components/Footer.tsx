import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { COMPANY } from '@/config/company';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1613] text-[#F7F4EF]">
      <div className="border-b border-white/15">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end lg:py-20">
          <div className="max-w-3xl">
            <p className="type-label text-[#C59B6D]">Industrial Packaging Partner</p>
            <h2 className="type-section mt-4 text-white">
              Have a product to pack? Let&rsquo;s engineer the right structure.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link to="/contact" className="btn-copper">
              Start an Enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      <div className="editorial-container grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <BrandMark className="h-10 w-10" strokeColor="#F7F4EF" accentColor="#C59B6D" />
            <div>
              <p className="font-display text-[16px] font-bold tracking-[0.08em] text-white">
                GNG CARTONS
              </p>
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#C59B6D]">
                Private Limited
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
            {COMPANY.positioning} Corrugated cartons, printed duplex boxes, rigid packaging, and
            industrial protection engineered in Hosur, Tamil Nadu.
          </p>
          <p className="mt-4 font-display text-[18px] italic text-[#C59B6D]">
            &ldquo;{COMPANY.tagline}&rdquo;
          </p>
          <div className="mt-6 space-y-1 font-tech text-[12px] text-white/65">
            <p>CIN: {COMPANY.cin}</p>
            <p>GSTIN: {COMPANY.gstin}</p>
            <p>Incorporated: {COMPANY.incorporationDate} · ROC {COMPANY.roc}</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="type-label text-[#C59B6D]">Company</h3>
          <ul className="mt-5 space-y-2.5 text-[15px] text-white/80">
            <li><Link to="/about" className="hover:text-[#C59B6D]">About Us</Link></li>
            <li><Link to="/manufacturing" className="hover:text-[#C59B6D]">Manufacturing</Link></li>
            <li><Link to="/quality" className="hover:text-[#C59B6D]">Quality Assurance</Link></li>
            <li><Link to="/industries" className="hover:text-[#C59B6D]">Industries Served</Link></li>
            <li><Link to="/gallery" className="hover:text-[#C59B6D]">Gallery</Link></li>
            <li><Link to="/clients" className="hover:text-[#C59B6D]">Our Clients</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="type-label text-[#C59B6D]">Packaging</h3>
          <ul className="mt-5 space-y-2.5 text-[15px] text-white/80">
            <li><Link to="/products?category=corrugated" className="hover:text-[#C59B6D]">Corrugated Boxes</Link></li>
            <li><Link to="/products?category=printed" className="hover:text-[#C59B6D]">Printed Packaging</Link></li>
            <li><Link to="/products?category=premium" className="hover:text-[#C59B6D]">Rigid &amp; Premium</Link></li>
            <li><Link to="/products?category=specialised" className="hover:text-[#C59B6D]">Specialised &amp; Foam</Link></li>
            <li><Link to="/products#comparison" className="hover:text-[#C59B6D]">Compare Structures</Link></li>
            <li><Link to="/services" className="hover:text-[#C59B6D]">All 14 Services</Link></li>
          </ul>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <h3 className="type-label text-[#C59B6D]">Locations &amp; Direct Desk</h3>
          <div className="flex items-start gap-3 text-[14.5px] text-white/80">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B6D]" />
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.1em] text-white/55">
                Registered Office
              </p>
              <p className="mt-0.5">{COMPANY.registeredOffice.full}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-[14.5px] text-white/80">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B6D]" />
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.1em] text-white/55">
                Manufacturing Facility
              </p>
              <p className="mt-0.5">{COMPANY.manufacturingUnit.full}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[14.5px] text-white/90">
            <a href={`tel:+91${COMPANY.primaryPhone}`} className="inline-flex items-center gap-2 hover:text-[#C59B6D]">
              <Phone className="h-4 w-4 text-[#C59B6D]" />
              {COMPANY.primaryPhoneFormatted}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 hover:text-[#C59B6D]">
              <Mail className="h-4 w-4 text-[#C59B6D]" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="editorial-container flex flex-col items-start justify-between gap-2 py-5 text-[13.5px] text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
          <p>Hosur, Tamil Nadu · {COMPANY.websiteDisplay}</p>
        </div>
      </div>
    </footer>
  );
};
