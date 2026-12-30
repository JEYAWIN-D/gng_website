import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3001);
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || '';
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(ENQUIRIES_FILE)) {
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
}

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.docx', '.xlsx']);
const MAX_BODY_BYTES = 8 * 1024 * 1024; // 8 MB JSON payload limit

function readEnquiries() {
  try {
    return JSON.parse(fs.readFileSync(ENQUIRIES_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveEnquiries(list) {
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Key',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  });
  res.end(payload);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateReferenceNo() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `GNG-${year}-${suffix}`;
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Key',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'gng-cartons-api' });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/enquiries') {
    try {
      const body = await parseBody(req);

      // Spam honeypot check
      if (body.website && String(body.website).trim() !== '') {
        sendJson(res, 200, { success: true, referenceNo: generateReferenceNo() });
        return;
      }

      const fullName = String(body.fullName || '').trim();
      const companyName = String(body.companyName || '').trim();
      const email = String(body.email || '').trim();
      const mobileNumber = String(body.mobileNumber || '').trim();
      const industry = String(body.industry || '').trim();
      const productCategory = String(body.productCategory || '').trim();
      const estimatedQuantity = String(body.estimatedQuantity || '').trim();
      const requirementDetails = String(body.requirementDetails || '').trim();

      if (!fullName || !companyName || !email || !mobileNumber || !requirementDetails) {
        sendJson(res, 400, {
          success: false,
          error: 'Full name, company name, email, mobile number, and requirement description are required.',
        });
        return;
      }

      if (!validateEmail(email)) {
        sendJson(res, 400, { success: false, error: 'Please enter a valid email address.' });
        return;
      }

      if (requirementDetails.length < 10 || requirementDetails.length > 5000) {
        sendJson(res, 400, {
          success: false,
          error: 'Requirement description must be between 10 and 5000 characters.',
        });
        return;
      }

      let storedFile = null;
      let originalFileName = null;

      if (body.attachmentBase64 && body.attachmentName) {
        originalFileName = path.basename(String(body.attachmentName));
        const ext = path.extname(originalFileName).toLowerCase();
        if (!ALLOWED_EXTENSIONS.has(ext)) {
          sendJson(res, 400, {
            success: false,
            error: `Unsupported file type "${ext}". Allowed: PDF, PNG, JPG, WEBP, DOCX, XLSX.`,
          });
          return;
        }
        const match = String(body.attachmentBase64).match(/^data:[^;]+;base64,(.+)$/);
        const rawBase64 = match ? match[1] : String(body.attachmentBase64);
        const fileBuffer = Buffer.from(rawBase64, 'base64');
        if (fileBuffer.length > 5 * 1024 * 1024) {
          sendJson(res, 400, { success: false, error: 'Attachment exceeds the 5 MB limit.' });
          return;
        }
        storedFile = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
        fs.writeFileSync(path.join(UPLOADS_DIR, storedFile), fileBuffer);
      }

      const referenceNo = generateReferenceNo();
      const record = {
        id: crypto.randomUUID(),
        referenceNo,
        fullName,
        companyName,
        email,
        mobileNumber,
        industry,
        productCategory,
        estimatedQuantity,
        requirementDetails,
        attachmentName: originalFileName,
        attachmentFile: storedFile,
        status: 'NEW',
        createdAt: new Date().toISOString(),
      };

      const enquiries = readEnquiries();
      enquiries.unshift(record);
      saveEnquiries(enquiries);

      sendJson(res, 201, {
        success: true,
        referenceNo,
        message: 'Enquiry recorded successfully.',
      });
    } catch (err) {
      if (err?.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { success: false, error: 'Request payload is too large.' });
        return;
      }
      if (err?.message === 'INVALID_JSON') {
        sendJson(res, 400, { success: false, error: 'Invalid JSON request body.' });
        return;
      }
      console.error('Enquiry error:', err);
      sendJson(res, 500, { success: false, error: 'Internal server error.' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/enquiries') {
    const key = req.headers['x-admin-key'] || '';
    if (!ADMIN_API_KEY || key !== ADMIN_API_KEY) {
      sendJson(res, 401, { success: false, error: 'Unauthorized.' });
      return;
    }
    sendJson(res, 200, { success: true, data: readEnquiries() });
    return;
  }

  sendJson(res, 404, { success: false, error: 'Not found.' });
});

server.listen(PORT, () => {
  console.log(`GNG Cartons API listening on http://localhost:${PORT}`);
});
