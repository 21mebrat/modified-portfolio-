export const siteConfig = {
  name: "Mebrat Matebie",
  role: "Full-Stack Software Engineer",
  location: "Addis Ababa, Ethiopia",
  email: "maytotmat@gmail.com",
  github: "https://github.com/21mebrat",
  linkedin: "https://www.linkedin.com/in/mebratmatebie212121",
  telegram: "https://t.me/mmofwm2121",
  telegramHandle: "@mmofwm2121",
  cvPath: "/cv/Mebrat-Matebie-CV.pdf",
  /**
   * Production domain is not yet confirmed.
   * Set NEXT_PUBLIC_SITE_URL in deployment environment variables to enable
   * canonical URLs, sitemap hostnames, and OpenGraph absolute URLs.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || null,
} as const;

export function resolveMetadataBase(): URL | undefined {
  if (!siteConfig.siteUrl) return undefined;
  try {
    return new URL(siteConfig.siteUrl);
  } catch {
    return undefined;
  }
}
