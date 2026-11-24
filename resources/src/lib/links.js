export function safeMapsEmbed(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.hostname === 'www.google.com' && u.pathname.startsWith('/maps/embed') ? u.href : null;
  } catch { return null; }
}
export function safeExternalUrl(value) {
  try {
    const u = new URL(value);
    return ['https:', 'http:'].includes(u.protocol) ? u.href : null;
  } catch { return null; }
}
