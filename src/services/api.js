/**
 * Lightweight API client for the Neon Global Trade backend.
 * Falls back gracefully to a local confirmation reference when running
 * in frontend-only static preview mode (without the Node.js server).
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

function generateLocalReference(prefix) {
  const bytes = new Uint8Array(3);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    bytes[0] = Math.floor(Math.random() * 255);
    bytes[1] = Math.floor(Math.random() * 255);
    bytes[2] = Math.floor(Math.random() * 255);
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `NEO-${prefix}-${hex}`;
}

async function postJson(endpoint, payload, fallbackPrefix) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        error: data?.error || 'Unable to process your submission. Please check the fields and retry.',
      };
    }

    return {
      ok: true,
      mode: 'live',
      referenceId: data?.referenceId || generateLocalReference(fallbackPrefix),
      message: data?.message || 'Submission received.',
    };
  } catch {
    // Graceful frontend-only preview fallback when Node server is not running
    return {
      ok: true,
      mode: 'preview',
      referenceId: generateLocalReference(fallbackPrefix),
      message:
        'Enquiry recorded locally for demo preview. Start the Node.js API server (npm run dev:full) to persist submissions.',
    };
  }
}

export function submitTradeEnquiry(payload) {
  return postJson('/api/enquiries', payload, 'TRD');
}

export function submitPartnerApplication(payload) {
  return postJson('/api/partners', payload, payload.role === 'supplier' ? 'SUP' : 'BUY');
}

export function submitPartnerFeedback(payload) {
  return postJson('/api/feedback', payload, 'FBK');
}
