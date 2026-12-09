/**
 * Public, build-time configuration. Only NEXT_PUBLIC_* values belong here:
 * this site holds no secrets and no health data.
 */
export const env = {
  /**
   * Base URL of the CADIEUX platform app (sign-up, sign-in, the assessment).
   * Until the production app has its own address, CTAs open the clickable
   * platform demo, so no button leads nowhere.
   */
  platformUrl:
    process.env.NEXT_PUBLIC_PLATFORM_URL ??
    'https://cadieux-platform.vercel.app',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://cadieux-marketing-website.vercel.app',
  /** Where enquiries go. Shown on Contact and used by the contact form. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
} as const;

/** Build a link into the platform app. All CTAs must go through this. */
export function platformLink(path = '/') {
  return new URL(path, env.platformUrl).toString();
}

export const platform = {
  assessment: () => platformLink('/hsa'),
  signIn: () => platformLink('/auth/login'),
} as const;
