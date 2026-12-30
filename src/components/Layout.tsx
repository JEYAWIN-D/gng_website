import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, PackageCheck } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { EnquiryTrayDrawer } from './EnquiryTrayDrawer';
import { QuickEnquiryModal } from './QuickEnquiryModal';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { COMPANY } from '@/config/company';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const { items, openTray } = useEnquiryTray();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 120);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EF] text-[#1C1613]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#1C1613] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      {/* Unobtrusive Floating Quick Actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {items.length > 0 && (
          <button
            type="button"
            onClick={openTray}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1613] px-4 py-3 text-[13.5px] font-semibold text-white shadow-lg transition-transform hover:scale-105"
          >
            <PackageCheck className="h-4 w-4 text-[#C59B6D]" />
            <span>RFQ Tray ({items.length})</span>
          </button>
        )}
        <a
          href={COMPANY.buildWhatsAppUrl('Hello GNG Cartons, I have a packaging enquiry.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#A85D2B] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#8F4D22]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      <EnquiryTrayDrawer />
      <QuickEnquiryModal />
    </div>
  );
};
