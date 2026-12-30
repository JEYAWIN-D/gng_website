import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { COMPANY } from '@/config/company';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const EnquiryTrayDrawer: React.FC = () => {
  const { items, isTrayOpen, closeTray, removeItem, updateNote, clearTray } = useEnquiryTray();
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refNo, setRefNo] = useState<string | null>(null);

  const summaryText = items
    .map((i) => `- ${i.name}${i.quantityNote ? ` (Qty: ${i.quantityNote})` : ''}`)
    .join('\n');

  const whatsappHref = COMPANY.buildWhatsAppUrl(
    `Hello GNG Cartons Team,\nI would like to request a quote for the following items:\n${summaryText}\n${
      companyName ? `Company: ${companyName}` : ''
    }`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setRefNo(null);

    if (!items.length) {
      setError('Add at least one product to the tray before submitting.');
      return;
    }
    if (!fullName.trim() || !companyName.trim() || !email.trim() || !mobileNumber.trim()) {
      setError('Please enter your name, company, email, and mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mobileNumber.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          email: email.trim(),
          mobileNumber: mobileNumber.trim(),
          industry: 'Multi-Product RFQ',
          productCategory: items.map((i) => i.name).join(', '),
          estimatedQuantity: 'See line items',
          requirementDetails: `Consolidated Enquiry Tray RFQ (${items.length} items):\n${summaryText}`,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Submission failed.');
      setRefNo(data.referenceNo);
      clearTray();
      setFullName('');
      setCompanyName('');
      setEmail('');
      setMobileNumber('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isTrayOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTray}
            className="fixed inset-0 z-[70] bg-[#1C1613]/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            aria-label="Enquiry Tray RFQ Builder"
            role="dialog"
            aria-modal="true"
            className="fixed bottom-0 right-0 top-0 z-[75] flex w-full max-w-lg flex-col bg-[#F7F4EF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD3] bg-[#1C1613] px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <PackageCheck className="h-5 w-5 text-[#C59B6D]" />
                <div>
                  <p className="font-display text-[18px] font-semibold">Enquiry Tray (RFQ)</p>
                  <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-white/70">
                    {items.length} {items.length === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeTray}
                aria-label="Close enquiry tray"
                className="flex h-9 w-9 items-center justify-center border border-white/25 text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {refNo && (
                <div className="mb-5 flex items-start gap-3 border border-[#A85D2B]/40 bg-white p-4 text-[#1C1613]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A85D2B]" />
                  <div>
                    <p className="font-semibold">RFQ submitted successfully.</p>
                    <p className="mt-1 text-[14px] text-[#5A534D]">
                      Reference ID: <span className="font-tech font-semibold text-[#1C1613]">{refNo}</span>
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-5 flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-[14px] text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {items.length === 0 ? (
                <div className="border border-dashed border-[#C59B6D]/60 bg-white p-10 text-center">
                  <p className="font-display text-[20px] font-semibold text-[#1C1613]">
                    Your Enquiry Tray is empty.
                  </p>
                  <p className="mt-2 text-[14.5px] text-[#5A534D]">
                    Add multiple products (e.g., 5-Ply Box + Partition Tray + EPE Foam) to submit
                    one consolidated quote request.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.slug}
                      className="flex gap-4 border border-[#E5DDD3] bg-white p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-[2px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#A85D2B]">
                              {item.categoryLabel}
                            </p>
                            <p className="font-display text-[16px] font-semibold text-[#1C1613]">
                              {item.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.slug)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#5A534D] hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={item.quantityNote}
                          onChange={(e) => updateNote(item.slug, e.target.value)}
                          placeholder="Optional qty / dimension note"
                          className="mt-2 w-full border-b border-[#E5DDD3] bg-transparent py-1 text-[13px] text-[#1C1613] focus:border-[#A85D2B] focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {items.length > 0 && (
                <form id="tray-rfq-form" onSubmit={handleSubmit} className="mt-7 space-y-4 border-t border-[#E5DDD3] pt-6">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <p className="type-label text-[#A85D2B]">Buyer Details</p>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name *" className="form-input" />
                  <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company Name *" className="form-input" />
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email *" className="form-input" />
                  <input type="tel" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="Mobile / WhatsApp Number *" className="form-input" />
                </form>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-2.5 border-t border-[#E5DDD3] bg-white p-5">
                <button
                  type="submit"
                  form="tray-rfq-form"
                  disabled={submitting}
                  className="btn-copper w-full disabled:opacity-60"
                >
                  {submitting ? 'Submitting RFQ...' : 'Submit Consolidated RFQ'}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Tray via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
