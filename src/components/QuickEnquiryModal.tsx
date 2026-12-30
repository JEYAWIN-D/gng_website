import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { COMPANY } from '@/config/company';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const QuickEnquiryModal: React.FC = () => {
  const { quickEnquiryTarget, closeQuickEnquiry } = useEnquiryTray();
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [estimatedQuantity, setEstimatedQuantity] = useState('');
  const [requirementDetails, setRequirementDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refNo, setRefNo] = useState<string | null>(null);

  const handleClose = () => {
    setError(null);
    setRefNo(null);
    closeQuickEnquiry();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEnquiryTarget || submitting) return;
    setError(null);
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
          industry: quickEnquiryTarget.type === 'industry' ? quickEnquiryTarget.name : 'General',
          productCategory: quickEnquiryTarget.name,
          estimatedQuantity: estimatedQuantity.trim(),
          requirementDetails:
            requirementDetails.trim() ||
            `Quick enquiry regarding ${quickEnquiryTarget.name}. Please share options and quotation steps.`,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Submission failed.');
      setRefNo(data.referenceNo);
      setFullName('');
      setCompanyName('');
      setEmail('');
      setMobileNumber('');
      setEstimatedQuantity('');
      setRequirementDetails('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {quickEnquiryTarget && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-[#1C1613]/65 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Quick Enquiry"
            className="fixed left-1/2 top-1/2 z-[85] max-h-[90vh] w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD3] pb-4">
              <div>
                <p className="type-label text-[#A85D2B]">Contextual Quick Enquiry</p>
                <h3 className="mt-1 font-display text-[24px] font-semibold text-[#1C1613]">
                  {quickEnquiryTarget.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close quick enquiry"
                className="flex h-9 w-9 items-center justify-center border border-[#E5DDD3] bg-white text-[#1C1613]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {refNo ? (
              <div className="mt-6 space-y-4 border border-[#A85D2B]/30 bg-white p-6">
                <div className="flex items-center gap-3 text-[#1C1613]">
                  <CheckCircle2 className="h-6 w-6 text-[#A85D2B]" />
                  <p className="font-display text-[20px] font-semibold">Enquiry Logged</p>
                </div>
                <p className="text-[15px] text-[#5A534D]">
                  Reference ID:{' '}
                  <span className="font-tech font-semibold text-[#1C1613]">{refNo}</span>
                </p>
                <button type="button" onClick={handleClose} className="btn-dark w-full">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                {error && (
                  <div className="flex items-start gap-2 rounded-[3px] border border-red-300 bg-red-50 p-3 text-[13.5px] text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name *" className="form-input" />
                  <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company Name *" className="form-input" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address *" className="form-input" />
                  <input type="tel" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="Mobile Number *" className="form-input" />
                </div>
                <input type="text" value={estimatedQuantity} onChange={(e) => setEstimatedQuantity(e.target.value)} placeholder="Estimated Quantity (optional)" className="form-input" />
                <textarea rows={3} value={requirementDetails} onChange={(e) => setRequirementDetails(e.target.value)} placeholder="Dimensions (L×W×H), board requirement, or notes..." className="form-input" />

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <button type="submit" disabled={submitting} className="btn-copper flex-1 disabled:opacity-60">
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={COMPANY.buildWhatsAppUrl(
                      `Hello GNG Cartons, I'm enquiring about: ${quickEnquiryTarget.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
