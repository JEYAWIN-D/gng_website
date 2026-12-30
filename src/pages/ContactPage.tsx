import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Factory,
  Mail,
  MessageCircle,
  Paperclip,
  Phone,
} from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ImageCurtain } from '@/components/MotionPrimitives';
import { COMPANY } from '@/data/siteData';
import { INDUSTRIES } from '@/data/capabilitiesData';
import { PRODUCT_CATEGORIES } from '@/data/productsData';
import { IMAGES } from '@/data/imageRegistry';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';
  const initialIndustry = searchParams.get('industry') || '';
  const initialService = searchParams.get('service') || '';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [industry, setIndustry] = useState(initialIndustry || 'Automobile');
  const [productCategory, setProductCategory] = useState(
    initialProduct || initialService || PRODUCT_CATEGORIES[0].name
  );
  const [estimatedQuantity, setEstimatedQuantity] = useState('');
  const [requirementDetails, setRequirementDetails] = useState(
    initialProduct
      ? `Enquiry regarding ${initialProduct}. Please share board options and quotation process.`
      : initialService
      ? `Enquiry regarding ${initialService}.`
      : ''
  );
  const [file, setFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessRef(null);

    if (!fullName.trim() || !companyName.trim() || !email.trim() || !mobileNumber.trim() || !requirementDetails.trim()) {
      setError('Please complete all required fields marked with an asterisk (*).');
      return;
    }

    setSubmitting(true);
    try {
      let attachmentBase64: string | undefined;
      let attachmentName: string | undefined;
      let attachmentType: string | undefined;

      if (file) {
        if (file.size > 5 * 1024 * 1024) throw new Error('Reference file must be under 5 MB.');
        attachmentName = file.name;
        attachmentType = file.type;
        attachmentBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Failed to read attachment file.'));
          reader.readAsDataURL(file);
        });
      }

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          email: email.trim(),
          mobileNumber: mobileNumber.trim(),
          industry,
          productCategory,
          estimatedQuantity: estimatedQuantity.trim(),
          requirementDetails: requirementDetails.trim(),
          attachmentName,
          attachmentType,
          attachmentBase64,
          website: honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Unable to submit enquiry right now.');
      }

      setSuccessRef(data.referenceNo);
      setFullName('');
      setCompanyName('');
      setEmail('');
      setMobileNumber('');
      setEstimatedQuantity('');
      setRequirementDetails('');
      setFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error. Please contact us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us | GNG Cartons Private Limited, Hosur"
        description="Contact GNG Cartons Private Limited in Hosur, Tamil Nadu for corrugated boxes, printed cartons, rigid boxes, and industrial packaging enquiries."
        canonicalPath="/contact"
      />

      <section className="bg-warm pb-14 pt-32 lg:pb-20 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                Enquiry Desk
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                Let&rsquo;s Discuss Your Next Packaging Requirement.
              </h1>
            </div>
            <p className="text-body-base text-graphite-light lg:col-span-4 lg:pb-2">
              Every submission receives server-side validation and a tracked enquiry reference
              number.
            </p>
          </div>
          <ImageCurtain
            src={IMAGES.about.hero}
            alt="Illustrative manufacturing facility exterior in Hosur"
            className="mt-12 aspect-[21/7] w-full"
          />
        </div>
      </section>

      <section className="border-t border-platinum bg-white py-20 lg:py-28">
        <div className="editorial-container grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div className="border-b border-platinum pb-7">
              <div className="flex items-center gap-2.5 text-mocha">
                <Building2 className="h-5 w-5" />
                <span className="font-mono text-[13px] uppercase tracking-[0.14em]">
                  Registered Office
                </span>
              </div>
              <p className="mt-3 text-[17px] leading-relaxed text-mocha-deep">
                {COMPANY.registeredOffice.full}
              </p>
              <a
                href={COMPANY.registeredOfficeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.1em] text-mocha hover:text-mocha-deep"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="border-b border-platinum pb-7">
              <div className="flex items-center gap-2.5 text-mocha">
                <Factory className="h-5 w-5" />
                <span className="font-mono text-[13px] uppercase tracking-[0.14em]">
                  Manufacturing Facility
                </span>
              </div>
              <p className="mt-3 text-[17px] leading-relaxed text-mocha-deep">
                {COMPANY.manufacturingUnit.full}
              </p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-graphite-muted">
                {COMPANY.manufacturingUnit.note}
              </p>
              <a
                href={COMPANY.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.1em] text-mocha hover:text-mocha-deep"
              >
                Open Factory Area Map
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {COMPANY.allPhonesFormatted.map((phone, i) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 border border-platinum bg-warm px-4 py-3.5 text-[15px] font-medium text-mocha-deep hover:border-mocha"
                >
                  <Phone className="h-4 w-4 text-mocha" />
                  <span>{phone}</span>
                  {i === 0 && (
                    <span className="ml-auto font-mono text-[11px] uppercase text-mocha">
                      Primary
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex flex-1 items-center justify-center gap-2.5 border border-mocha-deep px-5 py-4 text-[15px] font-medium text-mocha-deep hover:bg-mocha-deep hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {COMPANY.email}
              </a>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-mocha px-6 py-4 text-[15px] font-medium text-white hover:bg-mocha-deep"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="border border-platinum bg-warm p-8 sm:p-12 lg:col-span-7">
            <h2 className="font-serif text-[38px] leading-tight text-mocha-deep">
              Submit a Packaging Enquiry
            </h2>
            <p className="mt-2 text-[16px] text-graphite-light">
              Required fields are marked with *. Optional attachments accept PDF, PNG, JPG, or
              DOCX (max 5 MB).
            </p>

            {successRef && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 border border-mocha/40 bg-white p-5 text-mocha-deep"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-mocha" />
                <div className="text-[16px]">
                  <p className="font-semibold">Enquiry received successfully.</p>
                  <p className="mt-1 text-graphite-light">
                    Reference number:{' '}
                    <span className="font-mono font-semibold text-mocha-deep">{successRef}</span>
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-[15.5px] text-red-800"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-7" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="form-label">Full Name *</label>
                  <input id="fullName" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className="form-input" />
                </div>
                <div>
                  <label htmlFor="companyName" className="form-label">Company Name *</label>
                  <input id="companyName" type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Organisation name" className="form-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="form-input" />
                </div>
                <div>
                  <label htmlFor="mobileNumber" className="form-label">Mobile Number *</label>
                  <input id="mobileNumber" type="tel" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="+91 98XXX XXXXX" className="form-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="industry" className="form-label">Industry</label>
                  <select id="industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className="form-input bg-transparent">
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.slug} value={ind.name}>{ind.name}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="productCategory" className="form-label">Product / Service</label>
                  <input id="productCategory" type="text" value={productCategory} onChange={(e) => setProductCategory(e.target.value)} placeholder="e.g., 5-Ply Corrugated Boxes" className="form-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="estimatedQuantity" className="form-label">Estimated Quantity</label>
                  <input id="estimatedQuantity" type="text" value={estimatedQuantity} onChange={(e) => setEstimatedQuantity(e.target.value)} placeholder="e.g., 5,000 boxes / month" className="form-input" />
                </div>
                <div>
                  <label htmlFor="referenceFile" className="form-label">Reference File (Optional)</label>
                  <label htmlFor="referenceFile" className="mt-1 flex cursor-pointer items-center gap-3 border-b border-platinum py-4 text-[16px] text-graphite-light hover:border-mocha hover:text-mocha-deep">
                    <Paperclip className="h-4 w-4 text-mocha" />
                    <span className="truncate">{file ? file.name : 'Attach drawing or photo'}</span>
                    <input id="referenceFile" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx" onChange={(e) => setFile(e.target.files?.[0] || null)} className="sr-only" />
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="requirementDetails" className="form-label">Requirement Description *</label>
                <textarea id="requirementDetails" required rows={4} value={requirementDetails} onChange={(e) => setRequirementDetails(e.target.value)} placeholder="Share box dimensions (L x W x H), product weight, printing needs, and delivery location..." className="form-input resize-y" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[14px] text-graphite-muted">
                  Protected by server-side validation &amp; spam filtering.
                </p>
                <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
