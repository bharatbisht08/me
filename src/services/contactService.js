/**
 * Contact form submission.
 *
 * PLACEHOLDER — there is no backend yet. This simulates a network request so
 * the form's loading and success states can be built and tested.
 *
 * To connect a real API, replace the body of `sendContactMessage` with a real
 * request. It must resolve on success and throw on failure, e.g.:
 *
 *   const res = await fetch(import.meta.env.VITE_CONTACT_ENDPOINT, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   if (!res.ok) throw new Error(`Contact request failed: ${res.status}`);
 *   return res.json();
 *
 * Works with any endpoint: your own API, Formspree, Web3Forms, EmailJS, a
 * serverless function, etc.
 */

const SIMULATED_DELAY_MS = 1500;

/**
 * @param {{
 *   name: string,
 *   email: string,
 *   phone: string,              // normalised, e.g. "+919876543210"
 *   company?: string,
 *   interest: string,
 *   service: string | null,     // pricing category id, "custom" or "other"
 *   serviceName: string | null,
 *   plan: string | null,        // plan id within the service, e.g. "standard"
 *   planName: string | null,
 *   planPrice: number | null,   // INR
 *   addons: { id: string, name: string, qty: number, unitPrice: number, total: number }[],
 *   estimatedTotal: number | null, // plan + add-ons, INR
 *   budget?: string,
 *   timeline: string,
 *   message: string,
 * }} payload
 * @returns {Promise<{ ok: true }>}
 */
export async function sendContactMessage(payload) {
  // eslint-disable-next-line no-unused-vars
  const _payload = payload; // will be sent to the API
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
  return { ok: true };
}
