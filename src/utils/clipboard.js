/** Copy text to the clipboard. Resolves true on success, false otherwise. */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy approach
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    el.remove();
    return ok;
  } catch {
    return false;
  }
}

/** WhatsApp click-to-chat link. */
export const whatsappLink = (number, message = '') =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
