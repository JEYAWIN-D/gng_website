import crypto from 'node:crypto';

function generateReferenceNo() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `GNG-${year}-${suffix}`;
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    // Honeypot anti-spam check
    if (body.website && String(body.website).trim() !== '') {
      return res.status(200).json({ success: true, referenceNo: generateReferenceNo() });
    }

    const fullName = String(body.fullName || '').trim();
    const companyName = String(body.companyName || '').trim();
    const email = String(body.email || '').trim();
    const mobileNumber = String(body.mobileNumber || '').trim();
    const requirementDetails = String(body.requirementDetails || '').trim();

    if (!fullName || !companyName || !email || !mobileNumber || !requirementDetails) {
      return res.status(400).json({
        success: false,
        error: 'Full name, company name, email, mobile number, and requirement description are required.',
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }

    if (mobileNumber.replace(/\D/g, '').length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid 10-digit mobile number.',
      });
    }

    const referenceNo = generateReferenceNo();

    // Production note: connect DATABASE_URL (Prisma/PostgreSQL) or SMTP/Resend
    // via Vercel Environment Variables to persist records and send instant emails.
    return res.status(201).json({
      success: true,
      referenceNo,
      message: 'Enquiry received successfully.',
    });
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid request payload.' });
  }
}
