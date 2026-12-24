import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3001;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

const app = express();

// Security & request middleware
app.disable('x-powered-by');
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || ['http://localhost:5173', 'http://localhost:4173'],
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '100kb' }));

// Simple per-IP in-memory rate limiter for public form endpoints
const rateBuckets = new Map();
function rateLimit(maxRequests = 30, windowMs = 10 * 60 * 1000) {
  return (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const bucket = rateBuckets.get(key) || { count: 0, resetAt: now + windowMs };
    if (now > bucket.resetAt) {
      bucket.count = 0;
      bucket.resetAt = now + windowMs;
    }
    bucket.count += 1;
    rateBuckets.set(key, bucket);
    if (bucket.count > maxRequests) {
      return res.status(429).json({
        ok: false,
        error: 'Too many requests received. Please wait a few minutes before submitting again.',
      });
    }
    return next();
  };
}

// Local JSON file persistence helpers (safe fallback to memory on FS failure)
function readStore() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { enquiries: [], partners: [], feedback: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      partners: Array.isArray(parsed.partners) ? parsed.partners : [],
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
    };
  } catch {
    return { enquiries: [], partners: [], feedback: [] };
  }
}

function writeStore(store) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('[Neon API] Could not persist submission to disk:', err.message);
  }
}

function cleanText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function makeReference(prefix) {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NEO-${prefix}-${random}`;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Neon Global Trade API',
    status: 'operational',
    timestamp: new Date().toISOString(),
  });
});

// Public non-PII aggregate summary
app.get('/api/summary', (_req, res) => {
  const store = readStore();
  res.json({
    ok: true,
    counts: {
      enquiries: store.enquiries.length,
      partners: store.partners.length,
      pendingFeedback: store.feedback.length,
    },
  });
});

// Submit general trade, quote, hero shipment, or contact enquiry
app.post('/api/enquiries', rateLimit(30), (req, res) => {
  const body = req.body || {};

  // Silent honeypot check
  if (body.website) {
    return res.status(202).json({ ok: true, referenceId: makeReference('TRD') });
  }

  const fullName = cleanText(body.fullName, 120);
  const company = cleanText(body.company, 140);
  const email = cleanText(body.email, 160).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const tradeType = cleanText(body.tradeType || 'General Trade Enquiry', 80);
  const productCategory = cleanText(body.productCategory, 120);
  const origin = cleanText(body.origin, 120);
  const destination = cleanText(body.destination, 120);
  const incoterm = cleanText(body.incoterm, 40);
  const message = cleanText(body.message, 2000);

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid business email address.',
    });
  }

  if (!origin && !message && !fullName) {
    return res.status(400).json({
      ok: false,
      error: 'Please include your name, trade route, or enquiry details.',
    });
  }

  const record = {
    referenceId: makeReference('TRD'),
    fullName,
    company,
    email,
    phone,
    tradeType,
    productCategory,
    origin,
    destination,
    incoterm,
    message,
    status: 'received',
    receivedAt: new Date().toISOString(),
  };

  const store = readStore();
  store.enquiries.unshift(record);
  writeStore(store);

  return res.status(201).json({
    ok: true,
    referenceId: record.referenceId,
    message: 'Your trade enquiry has been logged with the Neon Trade Desk.',
    receivedAt: record.receivedAt,
  });
});

// Submit Buyer or Supplier network application
app.post('/api/partners', rateLimit(20), (req, res) => {
  const body = req.body || {};

  if (body.website) {
    return res.status(202).json({ ok: true, referenceId: makeReference('NET') });
  }

  const role = body.role === 'supplier' ? 'supplier' : 'buyer';
  const contactName = cleanText(body.contactName, 120);
  const company = cleanText(body.company, 140);
  const email = cleanText(body.email, 160).toLowerCase();
  const region = cleanText(body.region, 100);
  const categories = cleanText(body.categories, 200);
  const details = cleanText(body.details, 1500);

  if (!contactName || !company || !isValidEmail(email)) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter contact name, company name, and a valid business email address.',
    });
  }

  const record = {
    referenceId: makeReference(role === 'supplier' ? 'SUP' : 'BUY'),
    role,
    contactName,
    company,
    email,
    region,
    categories,
    details,
    status: 'pending_review',
    receivedAt: new Date().toISOString(),
  };

  const store = readStore();
  store.partners.unshift(record);
  writeStore(store);

  return res.status(201).json({
    ok: true,
    referenceId: record.referenceId,
    message: `Your ${role} network application has been submitted for verification.`,
    receivedAt: record.receivedAt,
  });
});

// Submit client feedback (strictly held for verification before public display)
app.post('/api/feedback', rateLimit(15), (req, res) => {
  const body = req.body || {};

  if (body.website) {
    return res.status(202).json({ ok: true, referenceId: makeReference('FBK') });
  }

  const contactName = cleanText(body.contactName, 120);
  const company = cleanText(body.company, 140);
  const email = cleanText(body.email, 160).toLowerCase();
  const category = cleanText(body.category, 100);
  const feedback = cleanText(body.feedback, 1500);
  const consentToPublish = Boolean(body.consentToPublish);

  if (!contactName || !company || !isValidEmail(email) || feedback.length < 15) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete your name, company, valid email, and feedback (minimum 15 characters).',
    });
  }

  const record = {
    referenceId: makeReference('FBK'),
    contactName,
    company,
    email,
    category,
    feedback,
    consentToPublish,
    status: 'pending_verification',
    receivedAt: new Date().toISOString(),
  };

  const store = readStore();
  store.feedback.unshift(record);
  writeStore(store);

  return res.status(201).json({
    ok: true,
    referenceId: record.referenceId,
    message: 'Thank you. Your feedback has been received and queued for partner verification.',
    receivedAt: record.receivedAt,
  });
});

// Fallback 404 for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'API endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`[Neon Global Trade API] Listening on http://localhost:${PORT}`);
});
