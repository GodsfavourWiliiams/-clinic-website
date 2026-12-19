const url = new URL(import.meta.env.VITE_SITE_URL || 'https://example.com');
if (!['http:', 'https:'].includes(url.protocol) || url.href !== url.origin + '/') {
  throw new Error('VITE_SITE_URL must be an HTTP(S) origin without a path or credentials.');
}

export const origin = url.origin;
export const siteName: string = import.meta.env.VITE_SITE_NAME?.trim() || 'Medicare+';
export const placeholder = /(^|\.)example\.com$|^localhost$|^127\.0\.0\.1$/.test(url.hostname);
export const contactEmail: string =
  import.meta.env.VITE_CONTACT_EMAIL || `hello@${url.hostname.replace(/^www\./, '')}`;
const handle: string =
  import.meta.env.VITE_X_HANDLE?.trim().replace(/^@/, '') || (placeholder ? 'example' : '');
export const xHandle = handle && (placeholder || handle !== 'example') ? `@${handle}` : undefined;

function profile(value: string | undefined) {
  if (!value) return undefined;
  const profileUrl = new URL(value);
  if (profileUrl.protocol !== 'https:') throw new Error('Social profile URLs must use HTTPS.');
  return profileUrl.href;
}

export const profiles = {
  facebook: profile(import.meta.env.VITE_FACEBOOK_URL),
  instagram: profile(import.meta.env.VITE_INSTAGRAM_URL),
  linkedin: profile(import.meta.env.VITE_LINKEDIN_URL),
  x: xHandle && handle !== 'example' ? `https://x.com/${handle}` : undefined,
};
